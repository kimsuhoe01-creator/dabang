import assert from "node:assert/strict";
import test from "node:test";
import { fetchCukCukTableOrder, submitCukCukSelfOrder } from "../src/self-order.js";

const env = {
  CUKCUK_DOMAIN: "dabang",
  CUKCUK_BRANCH_ID: "430a00af-29db-4f30-b8f8-e87bdb793ab0",
};

test("reads the current CUKCUK/POS order for one table without changing it", async () => {
  const calls = [];
  const tableId = "a7c94545-534d-400e-a21e-3e4ac824323c";
  const fetcher = async (input, init = {}) => {
    const url = String(input);
    calls.push({ url, init });
    if (url.endsWith("/order-online/Config/GetConfig")) {
      return response({ Success: true, Data: { Token: "public-session-token", CompanyCode: "dabang" } });
    }
    assert.match(url, /GetOrderByTableID/);
    assert.equal(init.method, "POST");
    assert.equal(init.body, undefined);
    assert.equal(init.headers.AuthorizationKey, "public-session-token");
    return response({ Success: true, Data: {
      TableName: "D-3",
      TotalAmount: 165000,
      ListInventoryItem: [{
        InventoryItemID: "e9e75a8d-cb9d-442b-8f57-08c06421f56f",
        InventoryItemName: "Sapporo draft",
        BuyQuantity: 2,
        UnitPriceDelivery: 77000,
        UnitPriceAddtion: 82500,
        InventoryItemAdditionsCategory: [{
          InventoryItemCategoryAdditionName: "Size",
          InventoryItemAdditions: [
            { InventoryItemAdditionID: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa", Description: "330cc", Selected: false, BuyQuantity: 0, UnitPrice: 0 },
            { InventoryItemAdditionID: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb", Description: "640cc", Selected: true, BuyQuantity: 1, UnitPrice: 5500 },
          ],
        }],
      }],
      ListInventoryItemTemp: [{ InventoryItemName: "must not be returned" }],
    } });
  };

  const result = await fetchCukCukTableOrder(env, tableId, fetcher);

  assert.equal(calls.length, 2);
  assert.equal(result.table.id, tableId);
  assert.equal(result.table.name, "D-3");
  assert.equal(result.hasOrder, true);
  assert.equal(result.total, 165000);
  assert.equal(result.items.length, 1);
  assert.deepEqual(result.items[0], {
    menuId: "e9e75a8d-cb9d-442b-8f57-08c06421f56f",
    name: "Sapporo draft",
    quantity: 2,
    unitPrice: 82500,
    lineTotal: 165000,
    options: [{
      additionId: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
      name: "640cc",
      groupName: "Size",
      quantity: 1,
      additionalPrice: 5500,
    }],
  });
});

test("submits a table cart through the native CUKCUK self-order sequence", async () => {
  const calls = [];
  let updateBody = null;
  const fetcher = async (input, init = {}) => {
    const url = String(input);
    calls.push({ url, init });
    if (url.endsWith("/order-online/Config/GetConfig")) {
      assert.match(init.headers.Authorization, /^[0-9a-f-]{36}$/i);
      return response({ Success: true, Data: { Token: "public-session-token", CompanyCode: "dabang", ApiUrl: "/cukapiv2/orderonline" } });
    }
    assert.equal(init.headers.AuthorizationKey, "public-session-token");
    assert.match(url, /CompanyCode=dabang/);
    if (url.includes("GetOrderByTableID")) {
      return response({ Success: true, Data: {
        OrderId: "11111111-1111-4111-8111-111111111111",
        BranchID: env.CUKCUK_BRANCH_ID,
        TableName: "A-1",
        BookingType: 1,
        DeliveryType: 3,
        Amount: 0,
        TotalAmount: 0,
        TableRef: JSON.stringify([{ AreaID: "99f7a22b-b478-4f06-b1b4-3694d87840ba" }]),
        ListInventoryItem: [],
        ListInventoryItemTemp: [],
      } });
    }
    if (url.includes("GetInventoryItemDetailByID")) {
      return response({ Success: true, Data: {
        InventoryItemID: "e9e75a8d-cb9d-442b-8f57-08c06421f56f",
        InventoryItemName: "Pepsi Zero",
        InventoryItemType: 5,
        UnitPrice: 33000,
        UnitPriceDelivery: 33000,
        UnitPriceAddtion: 0,
        BuyQuantity: 0,
        CartItemID: "00000000-0000-0000-0000-000000000000",
        OrderOnlineDetailID: "00000000-0000-0000-0000-000000000000",
      } });
    }
    if (url.includes("/update-cart")) {
      updateBody = JSON.parse(init.body);
      return response({ Success: true, Data: { OrderId: updateBody.OrderId } });
    }
    if (url.includes("/confirm-order")) {
      assert.equal(init.body, undefined);
      return response({ Success: true, Data: { OrderId: "22222222-2222-4222-8222-222222222222", ConfirmStatus: 0 } });
    }
    assert.fail(`Unexpected URL: ${url}`);
  };

  const result = await submitCukCukSelfOrder(env, {
    Id: "33333333-3333-4333-8333-333333333333",
    ListTableID: ["a7c94545-534d-400e-a21e-3e4ac824323c"],
    OrderDetails: [{
      Id: "44444444-4444-4444-8444-444444444444",
      ItemId: "e9e75a8d-cb9d-442b-8f57-08c06421f56f",
      Quantity: 2,
      Price: 33000,
    }],
  }, "A-1", null, fetcher);

  assert.equal(calls.length, 5);
  assert.equal(updateBody.Amount, 66000);
  assert.equal(updateBody.TotalAmount, 66000);
  assert.equal(updateBody.ListInventoryItemTemp.length, 1);
  assert.equal(updateBody.ListInventoryItemTemp[0].ListInventoryItem[0].BuyQuantity, 2);
  assert.equal(result.Id, "22222222-2222-4222-8222-222222222222");
  assert.equal(result.action, "self-order-confirmed");
});

test("sends the current half-portion name and kitchen note when CUKCUK returns an old cumin wings name", async () => {
  const itemId = "9108cbc8-8db9-4412-b17f-061f0f0f2ab8";
  const currentName = "쯔란윙봉 반마리 | Nửa phần cánh gà vị cumin | 半份孜然鸡翅 | Half Portion Cumin Wings";
  let sentItem = null;
  const fetcher = async (input, init = {}) => {
    const url = String(input);
    if (url.endsWith("/order-online/Config/GetConfig")) {
      return response({ Success: true, Data: { Token: "public-session-token", CompanyCode: "dabang" } });
    }
    if (url.includes("GetOrderByTableID")) {
      return response({ Success: true, Data: {
        OrderId: "11111111-1111-4111-8111-111111111111",
        TableRef: JSON.stringify([{ AreaID: "99f7a22b-b478-4f06-b1b4-3694d87840ba" }]),
        ListInventoryItemTemp: [],
      } });
    }
    if (url.includes("GetInventoryItemDetailByID")) {
      return response({ Success: true, Data: {
        InventoryItemID: itemId,
        InventoryItemName: "쯔란윙봉 | Cánh gà vị cumin | 孜然鸡翅 | Cumin Wings",
        UnitPriceDelivery: 216000,
      } });
    }
    if (url.includes("/update-cart")) {
      sentItem = JSON.parse(init.body).ListInventoryItemTemp[0].ListInventoryItem[0];
      return response({ Success: true, Data: { OrderId: "11111111-1111-4111-8111-111111111111" } });
    }
    if (url.includes("/confirm-order")) {
      return response({ Success: true, Data: { OrderId: "11111111-1111-4111-8111-111111111111" } });
    }
    assert.fail(`Unexpected URL: ${url}`);
  };

  await submitCukCukSelfOrder(env, {
    ListTableID: ["a7c94545-534d-400e-a21e-3e4ac824323c"],
    OrderDetails: [{
      Id: "44444444-4444-4444-8444-444444444444",
      ItemId: itemId,
      ItemName: currentName,
      Quantity: 1,
      Price: 216000,
    }],
  }, "A-1", null, fetcher);

  assert.equal(sentItem.InventoryItemName, currentName);
  assert.equal(sentItem.Note, "NỬA PHẦN 10 MIẾNG / 반마리 10조각");
  assert.equal(sentItem.UnitPriceAddtion, 216000);
});

test("maps selected CUKCUK additions into the native cart item", async () => {
  let updateBody = null;
  const fetcher = async (input, init = {}) => {
    const url = String(input);
    if (url.endsWith("/order-online/Config/GetConfig")) return response({ Success: true, Data: { Token: "token", CompanyCode: "dabang" } });
    if (url.includes("GetOrderByTableID")) return response({ Success: true, Data: {
      OrderId: "11111111-1111-4111-8111-111111111111",
      TableRef: JSON.stringify({ AreaID: "99f7a22b-b478-4f06-b1b4-3694d87840ba" }),
      ListInventoryItemTemp: [],
    } });
    if (url.includes("GetInventoryItemDetailByID")) return response({ Success: true, Data: {
      InventoryItemID: "d301f64f-16fa-4c8f-86bb-62318205039a",
      UnitPriceDelivery: 100000,
      InventoryItemAdditionsCategory: [{ InventoryItemAdditions: [
        { InventoryItemAdditionID: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa", UnitPrice: 0, BuyQuantity: 0 },
        { InventoryItemAdditionID: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb", UnitPrice: 10000, BuyQuantity: 0 },
      ] }],
    } });
    if (url.includes("/update-cart")) {
      updateBody = JSON.parse(init.body);
      return response({ Success: true, Data: {} });
    }
    if (url.includes("/confirm-order")) return response({ Success: true, Data: {} });
    assert.fail(`Unexpected URL: ${url}`);
  };

  const result = await submitCukCukSelfOrder(env, {
    Id: "33333333-3333-4333-8333-333333333333",
    ListTableID: ["a7c94545-534d-400e-a21e-3e4ac824323c"],
    OrderDetails: [
      { Id: "44444444-4444-4444-8444-444444444444", ItemId: "d301f64f-16fa-4c8f-86bb-62318205039a", Quantity: 1, Price: 100000 },
      { Id: "55555555-5555-4555-8555-555555555555", ParentId: "44444444-4444-4444-8444-444444444444", AdditionId: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb", Quantity: 1, Price: 10000 },
    ],
  }, "A-1", null, fetcher);

  const item = updateBody.ListInventoryItemTemp[0].ListInventoryItem[0];
  assert.equal(item.InventoryItemAdditionsCategory[0].InventoryItemAdditions[0].BuyQuantity, 0);
  assert.equal(item.InventoryItemAdditionsCategory[0].InventoryItemAdditions[1].BuyQuantity, 1);
  assert.equal(item.InventoryItemAdditionsCategory[0].InventoryItemAdditions[1].Selected, true);
  assert.equal(item.UnitPriceAddtion, 110000);
  assert.equal(result.Id, "11111111-1111-4111-8111-111111111111");
});

test("rejects a CUKCUK success response when QR menu detail data is missing", async () => {
  let updateCalled = false;
  const fetcher = async (input) => {
    const url = String(input);
    if (url.endsWith("/order-online/Config/GetConfig")) return response({ Success: true, Data: { Token: "token", CompanyCode: "dabang" } });
    if (url.includes("GetOrderByTableID")) return response({ Success: true, Data: {
      OrderId: "11111111-1111-4111-8111-111111111111",
      TableRef: JSON.stringify({ AreaID: "99f7a22b-b478-4f06-b1b4-3694d87840ba" }),
      ListInventoryItemTemp: [],
    } });
    if (url.includes("GetInventoryItemDetailByID")) return response({ Success: true });
    if (url.includes("/update-cart")) updateCalled = true;
    assert.fail(`Unexpected URL: ${url}`);
  };

  await assert.rejects(
    submitCukCukSelfOrder(env, sampleOrder(), "A-1", null, fetcher),
    error => error?.code === "SELF_ORDER_ITEM_NOT_FOUND" && error?.status === 409,
  );
  assert.equal(updateCalled, false);
});

test("rejects QR menu detail for a different inventory item", async () => {
  let updateCalled = false;
  const fetcher = async (input) => {
    const url = String(input);
    if (url.endsWith("/order-online/Config/GetConfig")) return response({ Success: true, Data: { Token: "token", CompanyCode: "dabang" } });
    if (url.includes("GetOrderByTableID")) return response({ Success: true, Data: {
      OrderId: "11111111-1111-4111-8111-111111111111",
      TableRef: JSON.stringify({ AreaID: "99f7a22b-b478-4f06-b1b4-3694d87840ba" }),
      ListInventoryItemTemp: [],
    } });
    if (url.includes("GetInventoryItemDetailByID")) return response({ Success: true, Data: {
      InventoryItemID: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      UnitPriceDelivery: 33000,
    } });
    if (url.includes("/update-cart")) updateCalled = true;
    assert.fail(`Unexpected URL: ${url}`);
  };

  await assert.rejects(
    submitCukCukSelfOrder(env, sampleOrder(), "A-1", null, fetcher),
    error => error?.code === "SELF_ORDER_ITEM_NOT_FOUND" && error?.status === 409,
  );
  assert.equal(updateCalled, false);
});

test("does not report success without any server-issued CUKCUK order id", async () => {
  const fetcher = async (input) => {
    const url = String(input);
    if (url.endsWith("/order-online/Config/GetConfig")) return response({ Success: true, Data: { Token: "token", CompanyCode: "dabang" } });
    if (url.includes("GetOrderByTableID")) return response({ Success: true, Data: {
      TableRef: JSON.stringify({ AreaID: "99f7a22b-b478-4f06-b1b4-3694d87840ba" }),
      ListInventoryItemTemp: [],
    } });
    if (url.includes("GetInventoryItemDetailByID")) return response({ Success: true, Data: {
      InventoryItemID: "e9e75a8d-cb9d-442b-8f57-08c06421f56f",
      UnitPriceDelivery: 33000,
    } });
    if (url.includes("/update-cart")) return response({ Success: true });
    if (url.includes("/confirm-order")) return response({ Success: true });
    assert.fail(`Unexpected URL: ${url}`);
  };

  await assert.rejects(
    submitCukCukSelfOrder(env, sampleOrder(), "A-1", null, fetcher),
    error => error?.code === "SELF_ORDER_CONFIRMATION_MISSING" && error?.status === 502,
  );
});

test("treats a confirm failure after cart update as an unknown outcome", async () => {
  const fetcher = async (input) => {
    const url = String(input);
    if (url.endsWith("/order-online/Config/GetConfig")) return response({ Success: true, Data: { Token: "token", CompanyCode: "dabang" } });
    if (url.includes("GetOrderByTableID")) return response({ Success: true, Data: {
      OrderId: "11111111-1111-4111-8111-111111111111",
      TableRef: JSON.stringify({ AreaID: "99f7a22b-b478-4f06-b1b4-3694d87840ba" }),
      ListInventoryItemTemp: [],
    } });
    if (url.includes("GetInventoryItemDetailByID")) return response({ Success: true, Data: {
      InventoryItemID: "e9e75a8d-cb9d-442b-8f57-08c06421f56f",
      UnitPriceDelivery: 33000,
    } });
    if (url.includes("/update-cart")) return response({ Success: true, Data: { OrderId: "11111111-1111-4111-8111-111111111111" } });
    if (url.includes("/confirm-order")) return response({ Success: false, ErrorType: 21, ErrorMessage: "conflict" });
    assert.fail(`Unexpected URL: ${url}`);
  };

  await assert.rejects(
    submitCukCukSelfOrder(env, sampleOrder(), "A-1", null, fetcher),
    error => error?.code === "SELF_ORDER_CONFIRMATION_FAILED" && error?.status === 502,
  );
});

function sampleOrder() {
  return {
    Id: "33333333-3333-4333-8333-333333333333",
    ListTableID: ["a7c94545-534d-400e-a21e-3e4ac824323c"],
    OrderDetails: [{
      Id: "44444444-4444-4444-8444-444444444444",
      ItemId: "e9e75a8d-cb9d-442b-8f57-08c06421f56f",
      Quantity: 1,
      Price: 33000,
    }],
  };
}

function response(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}

test("QR price drift stops before either cart update or confirmation", async () => {
  const order=sampleOrder();
  const parent=order.OrderDetails[0];
  const id="aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
  order.OrderDetails.push({ParentId:parent.Id,AdditionId:id,Price:10000,Quantity:1});
  for (const [base,fee] of [[34000,10000],[33000,11000]]) {
    const fetcher=async input=>{
      const url=String(input);
      if(url.endsWith("GetConfig"))return response({Success:true,Data:{Token:"token",CompanyCode:"dabang"}});
      if(url.includes("GetOrderByTableID"))return response({Success:true,Data:{
        OrderId:"11111111-1111-4111-8111-111111111111",TableRef:JSON.stringify({AreaID:"99f7a22b-b478-4f06-b1b4-3694d87840ba"}),ListInventoryItemTemp:[]}});
      if(url.includes("GetInventoryItemDetailByID"))return response({Success:true,Data:{
        InventoryItemID:parent.ItemId,UnitPriceDelivery:base,
        InventoryItemAdditionsCategory:[{InventoryItemAdditions:[{InventoryItemAdditionID:id,UnitPrice:fee}]}]}});
      assert.fail("Unexpected write");
    };
    await assert.rejects(submitCukCukSelfOrder(env,order,"A-1",null,fetcher),{code:"STORE_PRICE_CHANGED",status:409});
  }
});
