import assert from "node:assert/strict";
import test from "node:test";
import { submitTableOrder, TableOrderCoordinator } from "../src/index.js";
import { readAvailabilityStorage, writeAvailabilityStorage } from "../src/availability.js";

function memoryStorage() {
  const values = new Map();
  return {
    async get(key) { return values.get(key); },
    async put(keyOrEntries, value) {
      if (typeof keyOrEntries === "string") values.set(keyOrEntries, value);
      else for (const [key, entry] of Object.entries(keyOrEntries)) values.set(key, entry);
    },
    async delete(key) { values.delete(key); },
    values,
  };
}

function order(id = "client-order-1") {
  return { Id: id, ListTableID: ["table-1"], OrderDetails: [{ ItemId: "menu-1", Quantity: 1 }] };
}

test("reuses a completed result for the same client order id without a second CUKCUK call", async () => {
  const storage = memoryStorage();
  let calls = 0;
  const submitter = async () => {
    calls += 1;
    return { Id: "cukcuk-order-1", No: "1.50", Status: 1, action: "created" };
  };

  const first = await submitTableOrder(storage, {}, order(), "A-01", "same-cart", submitter);
  const retry = await submitTableOrder(storage, {}, order(), "A-01", "same-cart", submitter);

  assert.equal(calls, 1);
  assert.equal(first.Id, "cukcuk-order-1");
  assert.equal(retry.Id, "cukcuk-order-1");
  assert.equal(retry.deduplicated, true);
});

test("rejects reuse of a client order id for different cart contents", async () => {
  const storage = memoryStorage();
  await submitTableOrder(storage, {}, order(), "A-01", "cart-a", async () => ({ Id: "cukcuk-order-1", Status: 1 }));

  await assert.rejects(
    submitTableOrder(storage, {}, order(), "A-01", "cart-b", async () => assert.fail("must not call CUKCUK")),
    (error) => error.code === "ORDER_ID_CONFLICT" && error.status === 409,
  );
});

test("does not resubmit an order whose external result is unknown", async () => {
  const storage = memoryStorage();
  let calls = 0;
  const ambiguousFailure = Object.assign(new Error("response lost"), { status: 502, code: "CUKCUK_HTTP_ERROR" });

  await assert.rejects(
    submitTableOrder(storage, {}, order(), "A-01", "same-cart", async () => { calls += 1; throw ambiguousFailure; }),
    /response lost/,
  );
  await assert.rejects(
    submitTableOrder(storage, {}, order(), "A-01", "same-cart", async () => { calls += 1; }),
    (error) => error.code === "ORDER_OUTCOME_UNKNOWN" && error.status === 409,
  );
  assert.equal(calls, 1);
});

test("clears a definitely rejected submission so the same request may be retried", async () => {
  const storage = memoryStorage();
  const rejected = Object.assign(new Error("payment requested"), { status: 409, code: "PAYMENT_REQUESTED" });
  await assert.rejects(
    submitTableOrder(storage, {}, order(), "A-01", "same-cart", async () => { throw rejected; }),
    /payment requested/,
  );

  const retry = await submitTableOrder(storage, {}, order(), "A-01", "same-cart", async () => ({ Id: "cukcuk-order-2", Status: 1 }));
  assert.equal(retry.Id, "cukcuk-order-2");
});

test("reports a completed submission so a timed-out tablet can recover without resending", async () => {
  const storage = memoryStorage();
  const clientOrderId = "9d606b0b-1f44-4b69-9d55-7a7d7e365489";
  await storage.put(`submission:${clientOrderId}`, {
    status: "completed",
    startedAt: "2026-09-16T09:20:00.000Z",
    completedAt: "2026-09-16T09:21:02.000Z",
    result: { Id: "cukcuk-order-1", No: "1.1", Status: 1, action: "self-order-confirmed" },
  });
  const coordinator = new TableOrderCoordinator({ storage }, {});
  const response = await coordinator.fetch(new Request("https://table-order.internal/submission-status", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ clientOrderId }),
  }));
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.equal(result.status, "completed");
  assert.equal(result.result.No, "1.1");
});

test("reports a missing submission without creating or resending an order", async () => {
  const storage = memoryStorage();
  const coordinator = new TableOrderCoordinator({ storage }, {});
  const response = await coordinator.fetch(new Request("https://table-order.internal/submission-status", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ clientOrderId: "8fd9bdfa-02f4-4ea4-8a42-9899776815cd" }),
  }));

  assert.deepEqual(await response.json(), { ok: true, status: "not_found" });
  assert.equal(storage.values.size, 0);
});

test("serializes concurrent availability writes so neither menu hold is lost", async () => {
  const storage = memoryStorage();
  const originalGet = storage.get;
  storage.get = async key => {
    await new Promise(resolve => setTimeout(resolve, 5));
    return originalGet.call(storage, key);
  };
  const coordinator = new TableOrderCoordinator({ storage }, {});
  const request = menuId => new Request("https://availability.internal/state", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ menuId, available: false, actor: "test" }),
  });
  const ids = ["c0f16b37-ff76-4d8e-a5a8-3ead5fd7b0a5", "d902dc7b-b6b7-402d-aa90-4edb1e5cfbc2"];
  const responses = await Promise.all(ids.map(id => coordinator.fetch(request(id))));
  assert.deepEqual(responses.map(response => response.status), [200, 200]);
  const state = await readAvailabilityStorage(storage);
  assert.deepEqual(state.manualUnavailableMenuIds.sort(), [...ids, "5e6c1f83-2f15-432a-b497-6d4747393196"].sort());
  assert.deepEqual(state.manualHiddenCategoryNames, []);
  assert.deepEqual(state.manualHiddenMenuIds, []);
});

test("releases all previous roast holds once and preserves a later manager hold", async () => {
  const storage = memoryStorage();
  const coordinator = new TableOrderCoordinator({ storage }, {});
  const url = "https://availability.internal/state";
  const ids = [
    "7724d42e-f568-4346-909a-848a1a1599e9",
    "c92bb30f-12ac-4c63-84cd-5040166c3833",
    "b7a6075c-130d-42ea-a474-386dc480ae3a",
  ];
  for (const id of ids) await writeAvailabilityStorage(storage, id, false);
  await storage.put("storeRoastMenuHolds20261213", true);
  const restored = await (await coordinator.fetch(new Request(url))).json();
  assert.ok(ids.every(id => !restored.manualUnavailableMenuIds.includes(id)));
  const held = await coordinator.fetch(new Request(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ menuId: ids[0], available: false, actor: "store-gpt" }),
  }));
  assert.equal(held.status, 200);
  assert.ok((await (await coordinator.fetch(new Request(url))).json()).manualUnavailableMenuIds.includes(ids[0]));
});

test("resumes nachos and quesadilla once and preserves a later hold and unrelated sold-out item", async () => {
  const storage = memoryStorage();
  const ids = ["0d312c45-2769-4afa-8510-c3c941aab57d", "df258d2e-d7f9-4752-a4a0-f43578ecb965"];
  const mango = "4283f6a7-e57f-42d5-b377-5ab73413146e";
  for (const id of [...ids, mango]) await writeAvailabilityStorage(storage, id, false);
  const coordinator = new TableOrderCoordinator({ storage }, {});
  const url = "https://availability.internal/state";
  const restored = await (await coordinator.fetch(new Request(url))).json();
  assert.ok(ids.every(id => !restored.manualUnavailableMenuIds.includes(id)));
  assert.ok(restored.manualUnavailableMenuIds.includes(mango));
  const held = await coordinator.fetch(new Request(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ menuId: ids[0], available: false, actor: "store-gpt" }),
  }));
  assert.equal(held.status, 200);
  assert.ok((await (await coordinator.fetch(new Request(url))).json()).manualUnavailableMenuIds.includes(ids[0]));
});
