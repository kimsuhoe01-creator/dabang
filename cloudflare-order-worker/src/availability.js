const SAPPORO_ONE_PLUS_ONE_IDS = [
  "db070dd6-bb0e-4e00-bfe4-5e99cd796884",
  "52c29562-ac31-42c7-9f24-956d348de02a",
];
const SAPPORO_EVENT_ENDED_NOTICE = {
  title: {
    ko: "오늘의 1+1 행사 종료",
    vi: "Ưu đãi 1 tặng 1 hôm nay đã kết thúc",
    zh: "今日买一送一活动已结束",
    en: "Today’s Buy 1, Get 1 offer has ended",
  },
  message: {
    ko: "매일 19:00까지 이용하실 수 있어요. 내일 다시 만나요!",
    vi: "Ưu đãi áp dụng hằng ngày đến 19:00. Hẹn gặp lại bạn vào ngày mai!",
    zh: "本活动每天19:00前可享。明天再见！",
    en: "Available daily until 19:00. See you again tomorrow!",
  },
};
const STORE_TIME_ZONE = "Asia/Ho_Chi_Minh";
const DAILY_CUTOFF_MINUTES = 19 * 60;
const SPACE_PIZZA_DAY_OFF_DATES = new Set([
  "2026-09-03",
  "2026-10-19",
]);
const SPACE_PIZZA_CATEGORY = "스페이스 피자";
const SPACE_PIZZA_MENU_IDS = [
  "c0f16b37-ff76-4d8e-a5a8-3ead5fd7b0a5",
  "d902dc7b-b6b7-402d-aa90-4edb1e5cfbc2",
  "433a6207-b8cf-4333-aa33-f344d6bfeb31",
  "a84fa28e-bac3-45c2-9e00-5138b660ecd7",
  "646d2461-e692-4275-97a0-0ba277913e92",
  "5e53f8d3-3b1e-4c08-82d0-136726552c5b",
  "89116940-5e7e-4e1e-b808-a0a2fdb5798e",
  "18c2eb1b-5a99-459e-98b2-8c630036442a",
];
const CHICKEN_PIZZA_SET_IDS = [
  "e1cf1187-b643-4b90-9f6f-9a7458eaf037",
  "1ffd639e-dd8f-4185-9ab9-4b187835b21c",
];
const LEGACY_SUNYANG_OAK_ID = "5e6c1f83-2f15-432a-b497-6d4747393196";
const LEGACY_SOLD_OUT_MIGRATION_KEY = "legacySoldOutMigratedV1";
const PIZZA_MENU_RESTORE_MIGRATION_KEY = "pizzaMenuShownV1";
const KITCHEN_STAFF_SHORTAGE_MENU_IDS = [
  "1644c776-3499-42d0-a911-ab8152608195", // 수박
  "df258d2e-d7f9-4752-a4a0-f43578ecb965", // 폴드 치킨 퀘사디아
  "407d574c-2027-45eb-8a73-12677fae78ee", // 마라 감자 웨지
  "b482b42a-a6bc-4b48-bfd0-c1acaa9089b2", // 주먹밥
  "d2dfd961-40ae-401b-8b3a-530963b32741", // 유린기
  "19fcb4e2-19d3-42ec-aac8-13f6cdbb9c87", // 무뼈닭발 세트
];
const KITCHEN_STAFF_SHORTAGE_START = Date.parse("2026-10-15T00:00:00+07:00");
const KITCHEN_STAFF_SHORTAGE_END = Date.parse("2026-10-16T09:00:00+07:00");
// Holds that already existed when this one-off request was recorded must not
// keep any of the five menus unavailable after the promised reopen time.
// A later manager hold remains authoritative because its changedAt is newer.
const KITCHEN_STAFF_SHORTAGE_EXISTING_HOLD_CUTOFF = Date.parse("2026-10-15T10:24:00.000Z");
const MANUAL_HOLD_RESUME_CUTOFFS = new Map([
  // Explicitly reopened by the manager on 2026-10-16. A newer hold remains authoritative.
  ["9af79e36-a7aa-4c21-8349-1e61555866e4", Date.parse("2026-10-16T12:46:56.046Z")],
]);
const KITCHEN_STAFF_SHORTAGE_NOTICE = {
  title: {
    ko: "주방에 직원이 없어서 오늘 하루만 품절입니다",
    vi: "Hôm nay tạm ngưng bán do bếp thiếu nhân viên",
    zh: "因厨房人手不足，今日暂停售卖",
    en: "Unavailable today due to limited kitchen staff",
  },
  message: {
    ko: "내일 아침 다시 판매합니다.",
    vi: "Món sẽ được bán lại vào sáng mai.",
    zh: "明天早上恢复供应。",
    en: "Available again tomorrow morning.",
  },
};
const AVAILABILITY_OBJECT_NAME = "__dabang_menu_availability__";
const INTERNAL_URL = "https://availability.internal/state";
const MAX_AUDIT_EVENTS = 100;
const MAX_MANUAL_HOLD_MS = 14 * 24 * 60 * 60 * 1000;
const MAX_MANUAL_ENTRIES = 200;
const MAX_HIDDEN_CATEGORIES = 30;

export async function handleAvailabilityApi(request, env, allowedOrigins) {
  const url = new URL(request.url);
  if (url.pathname === "/api/tablet/availability" && request.method === "GET") {
    if (!allowedOrigins.has(request.headers.get("Origin") || "")) {
      return json({ ok: false, code: "ORIGIN_NOT_ALLOWED", message: "허용되지 않은 판매상태 조회 요청입니다." }, 403);
    }
    return json({ ok: true, ...(await getAvailabilitySnapshot(env)) });
  }
  if (url.pathname !== "/api/admin/menu-availability" || request.method !== "POST") return null;
  if (!allowedOrigins.has(request.headers.get("Origin") || "")) {
    return json({ ok: false, code: "ORIGIN_NOT_ALLOWED", message: "허용되지 않은 관리자 요청입니다." }, 403);
  }
  if (!(await verifyAdminToken(request, env.MENU_ADMIN_TOKEN))) {
    return json({ ok: false, code: "UNAUTHORIZED", message: "관리자 인증키가 올바르지 않습니다." }, 401);
  }
  try {
    const payload = await request.json();
    const menuId = cleanGuid(payload?.menuId);
    if (!menuId || typeof payload?.available !== "boolean") {
      return json({ ok: false, code: "INVALID_AVAILABILITY", message: "메뉴와 판매상태를 확인해 주세요." }, 400);
    }
    const state = await setManualAvailability(env, menuId, payload.available, {
      actor: "tablet-admin",
      reason: payload?.reason,
      menuName: payload?.menuName,
      expiresAt: payload?.expiresAt,
      requestId: payload?.requestId,
    });
    return json({ ok: true, ...buildAvailabilitySnapshot(state) });
  } catch (error) {
    return json({ ok: false, code: "AVAILABILITY_UPDATE_FAILED", message: "판매상태를 저장하지 못했습니다." }, 502);
  }
}

export async function getAvailabilitySnapshot(env, now = new Date()) {
  const state = await readManualAvailability(env, now);
  return buildAvailabilitySnapshot(state, now);
}

export async function getManualAvailabilityState(env, now = new Date()) {
  return readManualAvailability(env, now);
}

// Move the last code-only sold-out menu into the same persistent state used by
// tablet admins and store GPT. The marker prevents a later resume from being
// silently reversed on the next request.
export async function migrateLegacySoldOutMenuAvailability(storage, now = new Date()) {
  if (await storage.get(LEGACY_SOLD_OUT_MIGRATION_KEY)) return;
  const raw = await storage.get("menuAvailability");
  const state = normalizeState(raw, now);
  const existing = state.manualEntries.find(entry => entry.menuId === LEGACY_SUNYANG_OAK_ID);
  const latestAvailabilityChange = state.auditLog.filter(event => event.menuId === LEGACY_SUNYANG_OAK_ID && event.operationType === "availability").at(-1);
  if (existing?.held !== true && latestAvailabilityChange?.available !== true) {
    const changedAt = now.toISOString();
    const operation = {
      operationType: "availability", requestId: null, menuId: LEGACY_SUNYANG_OAK_ID,
      menuName: "선양 오크", available: false, visible: null, expiresAt: null,
      reason: "기존 태블릿 품절 상태 이관", actor: "migration", changedAt,
    };
    await storage.put("menuAvailability", {
      manualHiddenCategoryNames: state.manualHiddenCategoryNames,
      manualEntries: existing
        ? state.manualEntries.map(entry => entry.menuId === LEGACY_SUNYANG_OAK_ID
          ? { ...entry, held: true, expiresAt: null, reason: operation.reason, actor: operation.actor, changedAt }
          : entry)
        : [...state.manualEntries, {
          menuId: LEGACY_SUNYANG_OAK_ID, menuName: operation.menuName,
          held: true, hidden: false, expiresAt: null, reason: operation.reason,
          actor: operation.actor, changedAt,
        }],
      auditLog: [...state.auditLog, operation].slice(-MAX_AUDIT_EVENTS),
      updatedAt: changedAt,
    });
  }
  await storage.put(LEGACY_SOLD_OUT_MIGRATION_KEY, true);
}

// Restore both visibility settings once, leaving later manager changes in effect.
export async function migrateRestorePizzaMenuVisibility(storage, now = new Date()) {
  if (await storage.get(PIZZA_MENU_RESTORE_MIGRATION_KEY)) return;
  const options = { actor: "migration", reason: "매장 요청으로 피자 메뉴 다시 표시" };
  const state = await readAvailabilityStorage(storage, now);
  if (state.manualHiddenCategoryNames.includes(SPACE_PIZZA_CATEGORY)) {
    await writeCategoryVisibilityStorage(storage, SPACE_PIZZA_CATEGORY, true, options, now);
  }
  const names = ["치피 세트 (M)", "치피 세트 (L)"];
  for (const [index, menuId] of CHICKEN_PIZZA_SET_IDS.entries()) {
    if (!state.manualHiddenMenuIds.includes(menuId)) continue;
    await writeVisibilityStorage(storage, menuId, true, { ...options, menuName: names[index] }, now);
  }
  await storage.put(PIZZA_MENU_RESTORE_MIGRATION_KEY, true);
}

// Clear the previous roast holds once so later manager changes stay in effect.
export async function migrateStoreRoastMenuResumes(storage, now = new Date()) {
  const marker = "storeRoastMenuResumes20261215";
  if (await storage.get(marker)) return;
  const targets = [
    ["7724d42e-f568-4346-909a-848a1a1599e9", "화덕통닭"],
    ["c92bb30f-12ac-4c63-84cd-5040166c3833", "오리지널 로스트 반 마리"],
    ["b7a6075c-130d-42ea-a474-386dc480ae3a", "고추바사삭 로스트 반 마리"],
  ];
  const state = await readAvailabilityStorage(storage, now);
  for (const [menuId, menuName] of targets) {
    if (!state.manualUnavailableMenuIds.includes(menuId)) continue;
    await writeAvailabilityStorage(storage, menuId, true, {
      actor: "migration", reason: "매장 요청으로 로스트 메뉴 판매 재개", menuName,
    }, now);
  }
  await storage.put(marker, true);
}

// Apply the latest owner request once; subsequent manual holds remain effective.
export async function migrateStoreSnackMenuResumes(storage, now = new Date()) {
  const marker = "storeSnackMenuResumes20261221";
  if (await storage.get(marker)) return;
  const targets = [
    ["0d312c45-2769-4afa-8510-c3c941aab57d", "치킨 나초"],
    ["df258d2e-d7f9-4752-a4a0-f43578ecb965", "폴드 치킨 퀘사디아"],
  ];
  const state = await readAvailabilityStorage(storage, now);
  for (const [menuId, menuName] of targets) {
    const entry = state.manualEntries.find(item => item.menuId === menuId);
    if (!entry?.held) continue;
    await writeAvailabilityStorage(storage, menuId, true, {
      actor: "migration", reason: "매장 요청으로 나초 및 퀘사디아 판매 재개", menuName,
    }, now);
  }
  await storage.put(marker, true);
}

// Apply this hold only once. Later manager actions must always take precedence.
export async function applyT17Hold(storage, now = new Date()) {
  const marker = "t17Hold20261229";
  const menuId = "25b29a68-2bb3-496d-b4bd-8ef24777920b";
  if (await storage.get(marker)) return;
  const state = await readAvailabilityStorage(storage, now);
  const newer = state.auditLog.some(e => e.menuId === menuId && e.operationType === "availability"
    && Date.parse(e.changedAt) >= Date.parse("2026-12-29T20:17:00+07:00"));
  if (!newer && now < new Date("2026-12-30T00:00:00+07:00")) {
    await writeAvailabilityStorage(storage, menuId, false, {
      menuName: "통통 치즈스틱 (3개)", actor: "migration", reason: "매장 요청 품절",
      requestId: marker,
    }, now);
  }
  await storage.put(marker, true);
}

export async function setManualAvailability(env, menuId, available, options = {}) {
  if (!env.TABLE_ORDERS?.getByName) throw new Error("availability storage unavailable");
  const coordinator = env.TABLE_ORDERS.getByName(AVAILABILITY_OBJECT_NAME);
  const response = await coordinator.fetch(INTERNAL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ menuId, available, ...options }),
  });
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    const error = new Error(result?.message || "availability storage update failed");
    error.status = response.status;
    error.code = result?.code || "AVAILABILITY_UPDATE_FAILED";
    throw error;
  }
  return response.json();
}

export async function setManualVisibility(env, menuId, visible, options = {}) {
  if (!env.TABLE_ORDERS?.getByName) throw new Error("availability storage unavailable");
  const coordinator = env.TABLE_ORDERS.getByName(AVAILABILITY_OBJECT_NAME);
  const response = await coordinator.fetch(INTERNAL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ menuId, visible, ...options }),
  });
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    const error = new Error(result?.message || "visibility storage update failed");
    error.status = response.status;
    error.code = result?.code || "VISIBILITY_UPDATE_FAILED";
    throw error;
  }
  return response.json();
}

export async function setCategoryVisibility(env, categoryName, visible, options = {}) {
  if (!env.TABLE_ORDERS?.getByName) throw new Error("availability storage unavailable");
  const coordinator = env.TABLE_ORDERS.getByName(AVAILABILITY_OBJECT_NAME);
  const response = await coordinator.fetch(INTERNAL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ categoryName, categoryVisible: visible, ...options }),
  });
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    const error = new Error(result?.message || "category visibility update failed");
    error.status = response.status;
    error.code = result?.code || "CATEGORY_VISIBILITY_UPDATE_FAILED";
    throw error;
  }
  return response.json();
}

export function buildAvailabilitySnapshot(manualStateOrIds = [], now = new Date()) {
  const state = normalizeState(manualStateOrIds, now);
  const manual = state.manualUnavailableMenuIds;
  const manualHidden = state.manualHiddenMenuIds;
  const schedule = scheduleAt(now);
  const kitchenStaffShortage = kitchenStaffShortageAt(now);
  const scheduled = [
    ...(schedule.closed ? SAPPORO_ONE_PLUS_ONE_IDS : []),
    ...(kitchenStaffShortage.active ? KITCHEN_STAFF_SHORTAGE_MENU_IDS : []),
  ];
  const storeDate = storeDateAt(now);
  const transition = storeDate >= "2026-12-28";
  const categoryClosures = transition ? [{
    key: "space-pizza-transition",
    categoryName: SPACE_PIZZA_CATEGORY,
    menuIds: [...SPACE_PIZZA_MENU_IDS, ...CHICKEN_PIZZA_SET_IDS],
    hiddenMenuIds: [...SPACE_PIZZA_MENU_IDS, ...CHICKEN_PIZZA_SET_IDS],
    title: {"ko": "곧 다방피자로 찾아뵙겠습니다", "vi": "Hẹn gặp lại quý khách với Dabang Pizza!", "en": "Dabang Pizza is coming soon", "zh": "Dabang Pizza 即将上线"},
    message: {"ko": "스페이스피자와의 제휴가 종료되어 피자 판매를 잠시 쉬어갑니다.\n새로운 피자 메뉴로 곧 돌아오겠습니다.\n기다려 주셔서 감사합니다.", "vi": "Chúng tôi tạm ngừng bán pizza do đã kết thúc hợp tác với Space Pizza.\nDabang Pizza sẽ sớm ra mắt thực đơn mới.\nCảm ơn quý khách đã thông cảm và chờ đợi!", "en": "Our partnership with Space Pizza has ended, so pizza orders are on hold.\nWe’ll be back soon with a new menu from Dabang Pizza.\nThank you for your patience.", "zh": "我们与 Space Pizza 的合作已结束，披萨暂停售卖。\nDabang Pizza 将很快推出全新菜单。\n感谢您的理解与耐心等候！"},
  }] : SPACE_PIZZA_DAY_OFF_DATES.has(storeDate) ? [{
    key: `space-pizza-day-off-${storeDate}`,
    categoryName: SPACE_PIZZA_CATEGORY,
    menuIds: [...SPACE_PIZZA_MENU_IDS, ...CHICKEN_PIZZA_SET_IDS],
    hiddenMenuIds: [...SPACE_PIZZA_MENU_IDS, ...CHICKEN_PIZZA_SET_IDS],
    title: {
      ko: "스페이스피자 금일 휴무",
      vi: "Space Pizza hôm nay nghỉ",
      zh: "Space Pizza 今日休息",
      en: "Space Pizza is closed today",
    },
    message: {
      ko: "오늘은 스페이스피자 휴무로 피자 메뉴를 주문하실 수 없습니다.",
      vi: "Hôm nay Space Pizza nghỉ nên không thể gọi các món pizza.",
      zh: "因 Space Pizza 今日休息，暂时无法订购披萨类菜单。",
      en: "Space Pizza is closed today, so pizza items are unavailable to order.",
    },
  }] : [];
  const closureUnavailable = categoryClosures.flatMap(closure => closure.menuIds);
  const closureHidden = categoryClosures.flatMap(closure => closure.hiddenMenuIds || []);
  const manualExpiryChangeInMs = state.manualEntries.reduce((soonest, entry) => {
    if (!entry.expiresAt) return soonest;
    return Math.min(soonest, Math.max(1000, Date.parse(entry.expiresAt) - now.getTime()));
  }, Number.POSITIVE_INFINITY);
  return {
    timeZone: STORE_TIME_ZONE,
    generatedAt: now.toISOString(),
    manualUnavailableMenuIds: manual,
    manualHiddenMenuIds: manualHidden,
    hiddenCategoryNames: state.manualHiddenCategoryNames,
    scheduledUnavailableMenuIds: scheduled,
    closureUnavailableMenuIds: closureUnavailable,
    unavailableMenuIds: [...new Set([...manual, ...scheduled, ...closureUnavailable])],
    hiddenMenuIds: [...new Set([...manualHidden, ...closureHidden])],
    unavailableNotices: {
      ...(schedule.closed
        ? Object.fromEntries(SAPPORO_ONE_PLUS_ONE_IDS.map(id => [id, SAPPORO_EVENT_ENDED_NOTICE]))
        : {}),
      ...(kitchenStaffShortage.active
        ? Object.fromEntries(KITCHEN_STAFF_SHORTAGE_MENU_IDS.map(id => [id, KITCHEN_STAFF_SHORTAGE_NOTICE]))
        : {}),
    },
    categoryClosures,
    nextScheduleChangeInMs: Math.min(
      schedule.nextChangeInMs,
      millisecondsUntilNextStoreDay(now),
      manualExpiryChangeInMs,
      kitchenStaffShortage.nextChangeInMs,
    ),
  };
}

export function applyAvailabilityToMenuData(menuData, snapshot) {
  const unavailable = new Set(snapshot?.unavailableMenuIds || []);
  const hiddenCategories = new Set(snapshot?.hiddenCategoryNames || []);
  return {
    ...menuData,
    menus: (menuData?.menus || []).map(menu => ({
      ...menu,
      available: menu.available !== false && !unavailable.has(String(menu.id)) && !hiddenCategories.has(String(menu.categoryName || "")),
    })),
  };
}

export async function readAvailabilityStorage(storage, now = new Date()) {
  const state = await storage.get("menuAvailability");
  return normalizeState(state, now);
}

export async function writeAvailabilityStorage(storage, menuIdValue, available, options = {}, now = new Date()) {
  const menuId = cleanGuid(menuIdValue);
  if (!menuId || typeof available !== "boolean") throw new Error("invalid availability state");
  const state = await readAvailabilityStorage(storage, now);
  const requestId = cleanLimitedText(options?.requestId, 100);
  if (requestId && !/^[A-Za-z0-9_-]{8,100}$/.test(requestId)) throw new Error("invalid request id");
  const replay = requestId ? state.auditLog.find(event => event.requestId === requestId) : null;
  if (replay) {
    if (replay.menuId !== menuId || replay.operationType !== "availability" || replay.available !== available) {
      throw new Error("request id was already used for another availability operation");
    }
    return { ...state, replayed: true, operation: replay };
  }

  const entries = new Map(state.manualEntries.map(entry => [entry.menuId, entry]));
  if (!available && !entries.has(menuId) && entries.size >= MAX_MANUAL_ENTRIES) throw new Error("too many active availability entries");
  const changedAt = now.toISOString();
  const expiresAt = available ? null : normalizeFutureExpiry(options?.expiresAt, now);
  const reason = cleanLimitedText(options?.reason, 200);
  const menuName = cleanLimitedText(options?.menuName, 160);
  const actor = cleanLimitedText(options?.actor, 80) || "unknown";
  const previous = entries.get(menuId) || null;
  const hidden = previous?.hidden === true;
  if (available && !hidden) entries.delete(menuId);
  else entries.set(menuId, {
    menuId,
    menuName: menuName || previous?.menuName || "",
    held: !available,
    hidden,
    expiresAt,
    reason,
    actor,
    changedAt,
  });

  const operation = { operationType: "availability", requestId: requestId || null, menuId, menuName, available, visible: null, expiresAt, reason, actor, changedAt };
  const next = {
    manualEntries: [...entries.values()],
    manualHiddenCategoryNames: state.manualHiddenCategoryNames,
    auditLog: [...state.auditLog, operation].slice(-MAX_AUDIT_EVENTS),
    updatedAt: changedAt,
  };
  await storage.put("menuAvailability", next);
  return { ...normalizeState(next, now), replayed: false, operation };
}

export async function writeVisibilityStorage(storage, menuIdValue, visible, options = {}, now = new Date()) {
  const menuId = cleanGuid(menuIdValue);
  if (!menuId || typeof visible !== "boolean") throw new Error("invalid visibility state");
  const state = await readAvailabilityStorage(storage, now);
  const requestId = cleanLimitedText(options?.requestId, 100);
  if (requestId && !/^[A-Za-z0-9_-]{8,100}$/.test(requestId)) throw new Error("invalid request id");
  const replay = requestId ? state.auditLog.find(event => event.requestId === requestId) : null;
  if (replay) {
    if (replay.menuId !== menuId || replay.operationType !== "visibility" || replay.visible !== visible) {
      throw new Error("request id was already used for another menu control operation");
    }
    return { ...state, replayed: true, operation: replay };
  }

  const entries = new Map(state.manualEntries.map(entry => [entry.menuId, entry]));
  if (!visible && !entries.has(menuId) && entries.size >= MAX_MANUAL_ENTRIES) throw new Error("too many active menu control entries");
  const previous = entries.get(menuId) || null;
  const changedAt = now.toISOString();
  const reason = cleanLimitedText(options?.reason, 200);
  const menuName = cleanLimitedText(options?.menuName, 160);
  const actor = cleanLimitedText(options?.actor, 80) || "unknown";
  const held = previous?.held === true;
  if (visible && !held) entries.delete(menuId);
  else entries.set(menuId, {
    menuId,
    menuName: menuName || previous?.menuName || "",
    held,
    hidden: !visible,
    expiresAt: held ? previous?.expiresAt || null : null,
    reason,
    actor,
    changedAt,
  });

  const operation = { operationType: "visibility", requestId: requestId || null, menuId, menuName, available: null, visible, expiresAt: null, reason, actor, changedAt };
  const next = {
    manualEntries: [...entries.values()],
    manualHiddenCategoryNames: state.manualHiddenCategoryNames,
    auditLog: [...state.auditLog, operation].slice(-MAX_AUDIT_EVENTS),
    updatedAt: changedAt,
  };
  await storage.put("menuAvailability", next);
  return { ...normalizeState(next, now), replayed: false, operation };
}

export async function writeCategoryVisibilityStorage(storage, categoryNameValue, visible, options = {}, now = new Date()) {
  const categoryName = cleanLimitedText(categoryNameValue, 160);
  if (!categoryName || typeof visible !== "boolean") throw new Error("invalid category visibility state");
  const state = await readAvailabilityStorage(storage, now);
  const requestId = cleanLimitedText(options?.requestId, 100);
  if (requestId && !/^[A-Za-z0-9_-]{8,100}$/.test(requestId)) throw new Error("invalid request id");
  const replay = requestId ? state.auditLog.find(event => event.requestId === requestId) : null;
  if (replay) {
    if (replay.operationType !== "category_visibility" || replay.categoryName !== categoryName || replay.visible !== visible) {
      throw new Error("request id was already used for another menu control operation");
    }
    return { ...state, replayed: true, operation: replay };
  }

  const hiddenCategories = new Set(state.manualHiddenCategoryNames);
  if (!visible && !hiddenCategories.has(categoryName) && hiddenCategories.size >= MAX_HIDDEN_CATEGORIES) {
    throw new Error("too many hidden categories");
  }
  if (visible) hiddenCategories.delete(categoryName);
  else hiddenCategories.add(categoryName);
  const changedAt = now.toISOString();
  const operation = {
    operationType: "category_visibility", requestId: requestId || null,
    menuId: null, categoryName, menuName: "", available: null, visible,
    expiresAt: null, reason: cleanLimitedText(options?.reason, 200),
    actor: cleanLimitedText(options?.actor, 80) || "unknown", changedAt,
  };
  const next = {
    manualEntries: state.manualEntries,
    manualHiddenCategoryNames: [...hiddenCategories],
    auditLog: [...state.auditLog, operation].slice(-MAX_AUDIT_EVENTS),
    updatedAt: changedAt,
  };
  await storage.put("menuAvailability", next);
  return { ...normalizeState(next, now), replayed: false, operation };
}

async function readManualAvailability(env, now = new Date()) {
  if (!env.TABLE_ORDERS?.getByName) return normalizeState(null);
  const coordinator = env.TABLE_ORDERS.getByName(AVAILABILITY_OBJECT_NAME);
  const response = await coordinator.fetch(INTERNAL_URL, { method: "GET" });
  if (!response.ok) throw new Error("availability storage unavailable");
  return normalizeState(await response.json(), now);
}

function scheduleAt(now) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: STORE_TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now).reduce((result, part) => ({ ...result, [part.type]: Number(part.value) }), {});
  const milliseconds = ((parts.hour || 0) * 60 * 60 + (parts.minute || 0) * 60 + (parts.second || 0)) * 1000 + now.getMilliseconds();
  const cutoff = DAILY_CUTOFF_MINUTES * 60 * 1000;
  const day = 24 * 60 * 60 * 1000;
  return milliseconds >= cutoff
    ? { closed: true, nextChangeInMs: Math.max(1000, day - milliseconds) }
    : { closed: false, nextChangeInMs: Math.max(1000, cutoff - milliseconds) };
}

function kitchenStaffShortageAt(now) {
  const time = now.getTime();
  if (time < KITCHEN_STAFF_SHORTAGE_START) {
    return { active: false, nextChangeInMs: Math.max(1000, KITCHEN_STAFF_SHORTAGE_START - time) };
  }
  if (time < KITCHEN_STAFF_SHORTAGE_END) {
    return { active: true, nextChangeInMs: Math.max(1000, KITCHEN_STAFF_SHORTAGE_END - time) };
  }
  return { active: false, nextChangeInMs: Number.POSITIVE_INFINITY };
}

function storeDateAt(now) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: STORE_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now).reduce((result, part) => ({ ...result, [part.type]: part.value }), {});
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function millisecondsUntilNextStoreDay(now) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: STORE_TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now).reduce((result, part) => ({ ...result, [part.type]: Number(part.value) }), {});
  const elapsed = ((parts.hour || 0) * 60 * 60 + (parts.minute || 0) * 60 + (parts.second || 0)) * 1000 + now.getMilliseconds();
  return Math.max(1000, 24 * 60 * 60 * 1000 - elapsed);
}

async function verifyAdminToken(request, expected) {
  const header = request.headers.get("Authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token || !expected) return false;
  const [left, right] = await Promise.all([digest(token), digest(expected)]);
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) difference |= left[index] ^ right[index];
  return difference === 0;
}

async function digest(value) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)));
}

function normalizeState(value, now = new Date()) {
  const legacyIds = Array.isArray(value)
    ? value
    : (Array.isArray(value?.manualUnavailableMenuIds) ? value.manualUnavailableMenuIds : []);
  const rawEntries = Array.isArray(value?.manualEntries)
    ? value.manualEntries
    : legacyIds.map(menuId => ({ menuId, expiresAt: null, reason: "", actor: "legacy", changedAt: value?.updatedAt || null }));
  const entries = new Map();
  for (const raw of rawEntries) {
    const menuId = cleanGuid(raw?.menuId);
    if (!menuId) continue;
    const expiryText = typeof raw?.expiresAt === "string" ? raw.expiresAt.trim() : "";
    const expiryMs = expiryText ? Date.parse(expiryText) : Number.NaN;
    const legacyHeld = raw?.held === undefined ? true : raw.held === true;
    const changedAt = normalizeIso(raw?.changedAt);
    const changedAtMs = changedAt ? Date.parse(changedAt) : Number.NaN;
    const manualResumeCutoff = MANUAL_HOLD_RESUME_CUTOFFS.get(menuId);
    const explicitlyResumedHold = legacyHeld
      && Number.isFinite(manualResumeCutoff)
      && (!Number.isFinite(changedAtMs) || changedAtMs <= manualResumeCutoff);
    const restoreExistingKitchenHold = now.getTime() >= KITCHEN_STAFF_SHORTAGE_END
      && KITCHEN_STAFF_SHORTAGE_MENU_IDS.includes(menuId)
      && legacyHeld
      && (!Number.isFinite(changedAtMs) || changedAtMs <= KITCHEN_STAFF_SHORTAGE_EXISTING_HOLD_CUTOFF);
    const held = legacyHeld
      && !explicitlyResumedHold
      && !restoreExistingKitchenHold
      && !(Number.isFinite(expiryMs) && expiryMs <= now.getTime());
    const hidden = raw?.hidden === true;
    if (!held && !hidden) continue;
    entries.set(menuId, {
      menuId,
      menuName: cleanLimitedText(raw?.menuName, 160),
      held,
      hidden,
      expiresAt: held && expiryText && Number.isFinite(expiryMs) ? new Date(expiryMs).toISOString() : null,
      reason: cleanLimitedText(raw?.reason, 200),
      actor: cleanLimitedText(raw?.actor, 80) || "unknown",
      changedAt,
    });
  }
  const auditLog = (Array.isArray(value?.auditLog) ? value.auditLog : []).slice(-MAX_AUDIT_EVENTS).map(event => ({
    operationType: event?.operationType === "category_visibility" ? "category_visibility" : event?.operationType === "visibility" ? "visibility" : "availability",
    requestId: cleanLimitedText(event?.requestId, 100) || null,
    menuId: cleanGuid(event?.menuId),
    categoryName: cleanLimitedText(event?.categoryName, 160),
    menuName: cleanLimitedText(event?.menuName, 160),
    available: typeof event?.available === "boolean" ? event.available : null,
    visible: typeof event?.visible === "boolean" ? event.visible : null,
    expiresAt: normalizeIso(event?.expiresAt),
    reason: cleanLimitedText(event?.reason, 200),
    actor: cleanLimitedText(event?.actor, 80) || "unknown",
    changedAt: normalizeIso(event?.changedAt),
  })).filter(event => event.menuId || event.categoryName);
  const manualHiddenCategoryNames = [...new Set((Array.isArray(value?.manualHiddenCategoryNames) ? value.manualHiddenCategoryNames : [])
    .map(name => cleanLimitedText(name, 160)).filter(Boolean))].slice(0, MAX_HIDDEN_CATEGORIES);
  return {
    manualUnavailableMenuIds: [...entries.values()].filter(entry => entry.held || entry.hidden).map(entry => entry.menuId),
    manualHiddenMenuIds: [...entries.values()].filter(entry => entry.hidden).map(entry => entry.menuId),
    manualEntries: [...entries.values()],
    manualHiddenCategoryNames,
    auditLog,
    updatedAt: typeof value?.updatedAt === "string" ? value.updatedAt : null,
  };
}

function normalizeFutureExpiry(value, now) {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value !== "string" || !/(?:Z|[+-]\d{2}:\d{2})$/i.test(value.trim())) throw new Error("expiresAt must include a timezone");
  const time = Date.parse(value);
  if (!Number.isFinite(time) || time <= now.getTime()) throw new Error("expiresAt must be in the future");
  if (time - now.getTime() > MAX_MANUAL_HOLD_MS) throw new Error("expiresAt is too far in the future");
  return new Date(time).toISOString();
}

function normalizeIso(value) {
  const time = typeof value === "string" ? Date.parse(value) : Number.NaN;
  return Number.isFinite(time) ? new Date(time).toISOString() : null;
}

function cleanLimitedText(value, maxLength) {
  return typeof value === "string" ? value.trim().replace(/[\u0000-\u001f\u007f]/g, " ").slice(0, maxLength) : "";
}

function cleanGuid(value) {
  const text = typeof value === "string" ? value.trim() : "";
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(text) ? text : "";
}

function json(value, status = 200) {
  return new Response(JSON.stringify(value), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}
