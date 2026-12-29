import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import layout from '../../assets/table-layout.js';
import optionOrder from '../../assets/option-order.js';
import { buildTableQrConfig } from '../../scripts/build-table-qr-layout.mjs';
import { applyTableQrLayout } from '../../scripts/apply-table-qr-layout.mjs';

test('option values show free choices first while preserving source order within each tier', () => {
  const values = [
    { id: 'paid-high', additionalPrice: 30000, sortOrder: 0 },
    { id: 'free-second', additionalPrice: 0, sortOrder: 1 },
    { id: 'paid-low-later', additionalPrice: 10000, sortOrder: 2 },
    { id: 'free-first-source', additionalPrice: 0, sortOrder: 0 },
    { id: 'paid-low-earlier', additionalPrice: 10000, sortOrder: 1 }
  ];

  const ordered = optionOrder.normalizeValues(values);

  assert.deepEqual(ordered.map(value => value.id), ['free-first-source', 'free-second', 'paid-high', 'paid-low-earlier', 'paid-low-later']);
  assert.deepEqual(ordered.map(value => value.sortOrder), [0, 1, 2, 3, 4]);
  assert.equal(optionOrder.isFreeFirst(ordered), true);
  assert.deepEqual(values.map(value => value.id), ['paid-high', 'free-second', 'paid-low-later', 'free-first-source', 'paid-low-earlier']);
});

test('rebuilding a table QR capture preserves the separately verified CUKCUK option order', () => {
  const snapshot = {
    extractedAt: '2026-08-29T00:00:00.000Z',
    categories: [{ code: 'New Menu', displayName: 'New Menu', active: true, hidden: false, effectiveOrder: 0 }],
    menus: [{ code: 'ONE', displayName: '첫번째', category: 'New Menu', customerVisible: true, displayOrder: 0, price: 100, outOfStock: false }]
  };
  const optionOrdering = {
    policy: 'free-first-stable',
    menus: [{ code: 'ONE', templateIds: ['choice'] }],
    templates: [{ templateId: 'choice', valueIds: ['free', 'paid'] }]
  };
  const menuNameOverrides = { ONE: { ko: '첫 번째 메뉴' } };
  const menuSubtitleOverrides = { ONE: { names: { ko: '부제목', vi: 'Phụ đề' }, tone: 'warning' } };
  const menuOptionOverrides = { ONE: { templateIds: ['choice'], rules: { choice: { required: true, minSelections: 2, maxSelections: 2 } } } };
  const detailOptionSources = { ONE: { expectedCategoryCount: 1, expectedValueCount: 2, templateNames: { ko: '선택' } } };

  const result = buildTableQrConfig(snapshot, { optionOrdering, menuNameOverrides, menuSubtitleOverrides, menuOptionOverrides, detailOptionSources });
  const changed = buildTableQrConfig(snapshot, { optionOrdering: { ...optionOrdering, templates: [{ templateId: 'choice', valueIds: ['paid', 'free'] }] }, menuNameOverrides, menuSubtitleOverrides, menuOptionOverrides, detailOptionSources });
  const renamedSnapshot = {
    ...snapshot,
    categories: [{ ...snapshot.categories[0], displayName: 'New Menu | Món mới' }],
    menus: [{ ...snapshot.menus[0], category: 'New Menu | Món mới' }]
  };
  const renamed = buildTableQrConfig(renamedSnapshot, { optionOrdering, menuNameOverrides, menuSubtitleOverrides, menuOptionOverrides, detailOptionSources });

  assert.deepEqual(result.optionOrdering, optionOrdering);
  assert.deepEqual(result.menuNameOverrides, menuNameOverrides);
  assert.deepEqual(result.menuSubtitleOverrides, menuSubtitleOverrides);
  assert.deepEqual(result.menuOptionOverrides, menuOptionOverrides);
  assert.deepEqual(result.detailOptionSources, detailOptionSources);
  assert.notEqual(result.optionOrdering, optionOrdering);
  assert.notEqual(result.menuNameOverrides, menuNameOverrides);
  assert.notEqual(result.menuSubtitleOverrides, menuSubtitleOverrides);
  assert.notEqual(result.menuOptionOverrides, menuOptionOverrides);
  assert.notEqual(result.detailOptionSources, detailOptionSources);
  assert.notEqual(result.revision, changed.revision);
  assert.notEqual(result.revision, renamed.revision);
});

test('menu overrides attach a real option template and publish per-menu rules and localized subtitles', () => {
  const published = {
    categories: [],
    menus: [{ id: 'one', cukcukCode: 'ONE', names: { ko: '하나' }, price: 100, optionTemplateIds: [] }],
    optionTemplates: [{ id: 'choice', menuIds: [], minSelections: 0, maxSelections: 1, values: [{ id: 'a', visible: true }, { id: 'b', visible: true }] }]
  };
  const config = {
    revision: 'menu-overrides-v1',
    includeUnlisted: false,
    categoryCount: 1,
    menuCount: 1,
    categories: [{ id: 'cat', sortOrder: 0, menus: [{ code: 'ONE', sortOrder: 0 }] }],
    menuSubtitleOverrides: { ONE: { names: { ko: '두 개를 골라 주세요', vi: 'Chọn hai vị' }, tone: 'danger' } },
    menuOptionOverrides: { ONE: { templateIds: ['choice'], rules: { choice: { required: true, minSelections: 2, maxSelections: 2 } } } }
  };

  const result = applyTableQrLayout(published, config);

  assert.deepEqual(result.menus[0].optionTemplateIds, ['choice']);
  assert.deepEqual(result.menus[0].optionRules.choice, { required: true, minSelections: 2, maxSelections: 2 });
  assert.deepEqual(result.menus[0].subtitle, { names: { ko: '두 개를 골라 주세요', vi: 'Chọn hai vị', zh: '', en: '' }, tone: 'danger' });
  assert.deepEqual(result.optionTemplates[0].menuIds, ['one']);
});

test('menu option rules cannot require more selections than the template exposes', () => {
  const published = {
    categories: [],
    menus: [{ id: 'one', cukcukCode: 'ONE', names: { ko: '하나' }, price: 100, optionTemplateIds: [] }],
    optionTemplates: [{ id: 'choice', menuIds: [], values: [{ id: 'a', visible: true }, { id: 'b', visible: true }] }]
  };
  const config = {
    revision: 'menu-overrides-invalid-count',
    includeUnlisted: false,
    categoryCount: 1,
    menuCount: 1,
    categories: [{ id: 'cat', sortOrder: 0, menus: [{ code: 'ONE', sortOrder: 0 }] }],
    menuOptionOverrides: { ONE: { templateIds: ['choice'], rules: { choice: { required: true, minSelections: 1, maxSelections: 3 } } } }
  };

  assert.throws(() => applyTableQrLayout(published, config), /only 2 visible values exist/i);
});

test('default table groups use table-name prefixes and A, B, C priority', () => {
  const tables = [
    { id: 'b2', name: 'B-02', sourceArea: 'B-' },
    { id: 'take1', name: 'take01', sourceArea: '배달' },
    { id: 'take2', name: 'take02', sourceArea: '배달' },
    { id: 'ship2', name: 'ship02', sourceArea: '배달' },
    { id: 'ship1', name: 'ship01', sourceArea: '배달' },
    { id: 'a5', name: 'A-5', sourceArea: 'A-' },
    { id: 'c3', name: 'C-3', sourceArea: 'A-' },
    { id: 'a1', name: 'A-1', sourceArea: 'A-' },
    { id: 'd2', name: 'D-2', sourceArea: 'C-' },
    { id: 'pc1', name: 'PC1', sourceArea: 'Z' },
    { id: 'b1', name: 'B-01', sourceArea: 'B-' },
    { id: 'c1', name: 'C-1', sourceArea: 'A-' }
  ];

  const groups = layout.buildDefaultGroups(tables);

  assert.deepEqual(groups.map(group => group.name), ['A', 'B', 'C', 'D', 'Z', '포장', '배달']);
  assert.deepEqual(groups[0].tables.map(table => table.name), ['A-1', 'A-5']);
  assert.deepEqual(groups[1].tables.map(table => table.name), ['B-01', 'B-02']);
  assert.deepEqual(groups[2].tables.map(table => table.name), ['C-1', 'C-3']);
  assert.deepEqual(groups[5].tables.map(table => table.name), ['take01', 'take02']);
  assert.deepEqual(groups[6].tables.map(table => table.name), ['ship01', 'ship02']);
});

test('source area is used only when a table name has no recognized prefix', () => {
  assert.equal(layout.inferArea({ name: 'C-3', sourceArea: 'A-' }), 'C');
  assert.equal(layout.inferArea({ name: 'PC4', sourceArea: 'Z' }), 'Z');
  assert.equal(layout.inferArea({ name: 'take02', sourceArea: '배달' }), '포장');
  assert.equal(layout.inferArea({ name: 'ship02', sourceArea: '배달' }), '배달');
  assert.equal(layout.isTakeawayTable({ name: 'take05' }), true);
  assert.equal(layout.isTakeawayTable({ name: 'ship05' }), false);
  assert.equal(layout.inferArea({ name: '테라스', sourceArea: 'A-' }), 'A');
});

test('the published store tables start with A, B, C, D and each group starts at 1', () => {
  const payload = JSON.parse(fs.readFileSync(new URL('../../data/cukcuk-tables.json', import.meta.url), 'utf8'));
  const tables = payload.Data.ListTable.map((row, index) => ({
    id: String(row.MapObjectID ?? index),
    name: String(row.MapObjectName ?? ''),
    sourceArea: String(row.AreaName ?? '')
  }));
  const groups = layout.buildDefaultGroups(tables);

  assert.deepEqual(groups.slice(0, 4).map(group => group.name), ['A', 'B', 'C', 'D']);
  assert.deepEqual(groups.slice(0, 4).map(group => group.tables[0].name), ['A-1', 'B-01', 'C-1', 'D-1']);
});

test('table QR layout is a strict allowlist and preserves its category and menu order', () => {
  const published = {
    categories: [{ id: 'old', names: { ko: '기존' } }],
    menus: [
      { id: 'burger', cukcukCode: 'SPACE6', names: { ko: '버거 세트' }, price: 200, available: true },
      { id: 'second', cukcukCode: 'SECOND', names: { ko: '두번째' }, price: 120, available: true, optionTemplateIds: ['keep'] },
      { id: 'first', cukcukCode: 'FIRST', names: { ko: '첫번째' }, price: 100, available: true, optionTemplateIds: ['keep', 'drop'] }
    ],
    optionTemplates: [
      { id: 'keep', menuIds: ['first', 'second', 'burger'], values: [
        { id: 'paid', additionalPrice: 200, sortOrder: 0 },
        { id: 'free', additionalPrice: 0, sortOrder: 1 },
        { id: 'cheaper', additionalPrice: 100, sortOrder: 2 }
      ] },
      { id: 'drop', menuIds: ['first'] },
      { id: 'unused', menuIds: ['burger'] }
    ],
    lastSync: {}
  };
  const config = {
    revision: 'qr-test-1',
    includeUnlisted: false,
    featuredVisible: false,
    categoryCount: 1,
    menuCount: 2,
    categories: [{
      id: 'qr-category',
      code: 'QR category',
      sortOrder: 0,
      sourceName: 'QR 카테고리',
      names: { ko: 'QR 카테고리', vi: 'QR', zh: 'QR', en: 'QR' },
      visible: true,
      menus: [
        { code: 'FIRST', displayName: '첫번째', price: 100, outOfStock: true, sortOrder: 0 },
        { code: 'SECOND', displayName: '두번째', price: 120, outOfStock: false, sortOrder: 1 }
      ]
    }]
  };

  const result = applyTableQrLayout(published, config);

  assert.deepEqual(result.categories.map(category => category.id), ['qr-category']);
  assert.deepEqual(result.menus.map(menu => menu.id), ['first', 'second']);
  assert.equal(result.menus[0].available, false);
  assert.equal(result.menus[0].categorySortOrder, 0);
  assert.equal(result.menus[1].categorySortOrder, 1);
  assert.equal(result.tableQrLayout.featuredVisible, false);
  assert.equal(result.tableQrLayout.excludedCandidateCount, 1);
  assert.deepEqual(result.optionTemplates.map(template => template.id), ['keep', 'drop']);
  assert.deepEqual(result.optionTemplates[0].menuIds, ['first', 'second']);
  assert.deepEqual(result.optionTemplates[0].values.map(value => value.id), ['free', 'paid', 'cheaper']);
  assert.equal(result.lastSync.published_menu_count, 2);
});

test('the checked-in menu data has no option group with free choices after paid choices', () => {
  const menu = JSON.parse(fs.readFileSync(new URL('../../data/cukcuk-menu.json', import.meta.url), 'utf8'));
  const violations = menu.optionTemplates
    .filter(template => !optionOrder.isFreeFirst(template.values))
    .map(template => template.names?.ko || template.id);

  assert.deepEqual(violations, []);
});

test('the checked-in menu data preserves the option order saved in CUKCUK admin', () => {
  const menu = JSON.parse(fs.readFileSync(new URL('../../data/cukcuk-menu.json', import.meta.url), 'utf8'));
  const layout = JSON.parse(fs.readFileSync(new URL('../../data/cukcuk-table-qr-layout.json', import.meta.url), 'utf8'));
  const menusByCode = new Map(menu.menus.map(item => [String(item.cukcukCode), item]));
  const templatesById = new Map(menu.optionTemplates.map(item => [String(item.id), item]));

  for (const rule of layout.optionOrdering.menus) {
    if (layout.detailOptionSources?.[rule.code]) continue;
    const actualIds = menusByCode.get(rule.code)?.optionTemplateIds || [];
    const actualGroups = actualIds.map(id => templatesById.get(id));
    const retained = actualGroups.map(group => rule.templateIds.includes(group.id) ? group.id : group.sourceGroupId).filter(id => rule.templateIds.includes(id));
    assert.deepEqual(retained, rule.templateIds.filter(id => retained.includes(id)), `retained option groups for ${rule.name}`);
  }
  for (const rule of layout.optionOrdering.templates) {
    if (!templatesById.has(rule.templateId)) continue;
    const actual = templatesById.get(rule.templateId).values.map(value => value.id);
    assert.deepEqual(actual.filter(id => rule.valueIds.includes(id)), rule.valueIds.filter(id => actual.includes(id)), `retained options for ${rule.name}`);
  }
});

test('wing half and combo options read the table QR detail with separate selection rules', () => {
  const layout = JSON.parse(fs.readFileSync(new URL('../../data/cukcuk-table-qr-layout.json', import.meta.url), 'utf8'));
  const cases = [
    ['(W06) Nửa con gà', 1, 8],
    ['(S05) Cánh gà + Tok', 4, 20],
    ['(W07) Cánh gà cumin', 1, 7]
  ];
  for (const [code, categoryCount, valueCount] of cases) {
    const source = layout.detailOptionSources[code];
    assert.equal(source?.source, 'table-qr', `${code} must use the table QR source`);
    assert.equal(source.expectedCategoryCount, categoryCount);
    assert.equal(source.expectedValueCount, valueCount);
    assert.ok(layout.menuOptionOverrides[code]?.rules, `${code} must define selection rules`);
    assert.equal(layout.menuOptionOverrides[code].source, undefined, `${code} source config belongs in detailOptionSources`);
  }
});

test('verified option order reorders only choices that still exist and never invents removed choices', () => {
  const published = {
    categories: [],
    menus: [{ id: 'one', cukcukCode: 'ONE', price: 100, optionTemplateIds: ['second', 'first'] }],
    optionTemplates: [
      { id: 'first', menuIds: ['one'], values: [{ id: 'paid', additionalPrice: 10, sortOrder: 0 }, { id: 'free', additionalPrice: 0, sortOrder: 1 }] },
      { id: 'second', menuIds: ['one'], values: [] }
    ]
  };
  const config = {
    revision: 'subset-v1',
    includeUnlisted: false,
    categoryCount: 1,
    menuCount: 1,
    categories: [{ id: 'cat', sortOrder: 0, menus: [{ code: 'ONE', sortOrder: 0 }] }],
    optionOrdering: {
      policy: 'free-first-stable',
      menus: [{ code: 'ONE', templateIds: ['first', 'removed-group', 'second'] }],
      templates: [{ templateId: 'first', valueIds: ['free', 'removed-value', 'paid'] }]
    }
  };

  const result = applyTableQrLayout(published, config);

  assert.deepEqual(result.menus[0].optionTemplateIds, ['first', 'second']);
  assert.deepEqual(result.optionTemplates.find(template => template.id === 'first').values.map(value => value.id), ['free', 'paid']);
});

test('table QR layout fails closed when an exposed CUKCUK product cannot be resolved', () => {
  const published = { categories: [], menus: [], optionTemplates: [] };
  const config = {
    revision: 'qr-test-missing',
    includeUnlisted: false,
    categoryCount: 1,
    menuCount: 1,
    categories: [{ id: 'qr', sortOrder: 0, menus: [{ code: 'MISSING', displayName: '없는 메뉴', sortOrder: 0 }] }]
  };

  assert.throws(() => applyTableQrLayout(published, config), /missing 1 table QR products/i);
});

test('table QR layout fails closed on duplicate product codes or missing option templates', () => {
  const baseConfig = {
    revision: 'qr-test-strict',
    includeUnlisted: false,
    categoryCount: 1,
    menuCount: 1,
    categories: [{ id: 'qr', sortOrder: 0, menus: [{ code: 'ONE', displayName: '하나', sortOrder: 0 }] }]
  };
  const duplicateCodes = {
    categories: [],
    menus: [
      { id: 'one-a', cukcukCode: 'ONE', optionTemplateIds: [] },
      { id: 'one-b', cukcukCode: 'ONE', optionTemplateIds: [] }
    ],
    optionTemplates: []
  };
  const missingTemplate = {
    categories: [],
    menus: [{ id: 'one', cukcukCode: 'ONE', price: 100, optionTemplateIds: ['missing-template'] }],
    optionTemplates: []
  };

  assert.throws(() => applyTableQrLayout(duplicateCodes, baseConfig), /resolved to 2 candidates/i);
  assert.throws(() => applyTableQrLayout(missingTemplate, baseConfig), /missing 1 referenced option templates/i);
});

test('table QR layout rejects invalid prices and inconsistent declared sort order', () => {
  const config = {
    revision: 'qr-test-validation',
    includeUnlisted: false,
    categoryCount: 1,
    menuCount: 1,
    categories: [{ id: 'qr', sortOrder: 0, menus: [{ code: 'ONE', displayName: '하나', sortOrder: 0 }] }]
  };
  const invalidPrice = { categories: [], menus: [{ id: 'one', cukcukCode: 'ONE', price: null, optionTemplateIds: [] }], optionTemplates: [] };
  const invalidSort = structuredClone(config);
  invalidSort.categories[0].menus[0].sortOrder = 2;

  assert.throws(() => applyTableQrLayout(invalidPrice, config), /invalid price/i);
  assert.throws(() => applyTableQrLayout({ categories: [], menus: [], optionTemplates: [] }, invalidSort), /sortOrder must be 0/i);
});

test('the checked-in CUKCUK table QR snapshot publishes the 16 categories including the standalone T17', () => {
  const config = JSON.parse(fs.readFileSync(new URL('../../data/cukcuk-table-qr-layout.json', import.meta.url), 'utf8'));
  const rules = config.categories.flatMap(category => category.menus);
  const menus = rules.map((rule, index) => ({
    id: `menu-${index}`,
    cukcukCode: rule.code,
    sourceName: rule.displayName,
    names: { ko: rule.displayName },
    price: rule.price,
    available: true,
    optionTemplateIds: config.menuOptionOverrides?.[rule.code]?.templateIds
      || Object.keys(config.menuOptionOverrides?.[rule.code]?.rules || {})
  }));
  menus.push({ id: 'burger', cukcukCode: 'SPACE6', names: { ko: '판매하지 않는 버거 세트' }, available: true, optionTemplateIds: [] });
  const optionTemplateIds = [...new Set(Object.values(config.menuOptionOverrides || {}).flatMap(override => [
    ...(override.templateIds || []),
    ...Object.keys(override.rules || {})
  ]))];
  const optionTemplates = optionTemplateIds.map(id => {
    const configuredMax = Math.max(0, ...Object.values(config.menuOptionOverrides || {})
      .map(override => Number(override.rules?.[id]?.maxSelections) || 0));
    const valueCount = Math.max(7, configuredMax);
    return {
      id,
      menuIds: [],
      minSelections: 0,
      maxSelections: valueCount,
      values: Array.from({ length: valueCount }, (_, index) => ({ id: `${id}-value-${index + 1}`, visible: true, sortOrder: index }))
    };
  });

  const result = applyTableQrLayout({ categories: [], menus, optionTemplates }, config);

  assert.equal(result.categoryCount, 16);
  assert.equal(result.menuCount, rules.length);
  const sticks = result.menus.filter(m => m.cukcukCode === '(T17) Phô mai que');
  assert.equal(sticks.length, 1);
  assert.equal(sticks[0].categoryName, '다방분식');
  assert.deepEqual(sticks[0].optionTemplateIds, []);
  assert.equal(result.tableQrLayout.excludedCandidateCount, 1);
  assert.deepEqual(result.categories.map(category => category.names.ko), ['하이볼', '신메뉴', '요일별 할인', '세트', '반마리 치킨', '다방치킨', '통닭', '날개치킨', '다방분식', '돈까스', '스페이스 피자', '안주', '건어물', '음료', '디저트', '주류']);
  const menusByCategory = new Map(result.categories.map(category => [category.names.ko, result.menus.filter(menu => menu.categoryId === category.id)]));
  assert.deepEqual(menusByCategory.get('반마리 치킨').map(menu => menu.cukcukCode), ['(KX13)', '(KX14)', 'Original Roast', 'Crispy Spicy Roast', '(W06) Nửa con gà']);
  assert.deepEqual(menusByCategory.get('건어물').map(menu => menu.cukcukCode), ['(F09) Do kho tong hop', '(F06) Cá pollack non khô', '(F08) Ca chi vang nuong', '(F07) Mực bán khô tẩm vị', '(F04) Cá chỉ vàng nướng', 'Mực']);
  assert.deepEqual(menusByCategory.get('신메뉴').map(menu => menu.cukcukCode), ['DKG', '(W07) Cánh gà cumin', 'GOGUMA500600', 'LOADEDNACHOS']);
  assert.deepEqual(menusByCategory.get('돈까스').map(menu => menu.cukcukCode), ['ᄃᄃᄎ TTTD', 'ᄃᄃ TD 地', 'HCX']);
  assert.deepEqual(menusByCategory.get('디저트').map(menu => menu.cukcukCode), ['ᄋ1 K1 冰1 IC1', 'ᄋ5 K5 冰5 IC5']);
  for (const [code, categoryName] of Object.entries({
    'ᄃ DC 达': '세트', 'ᄎ GNTC 炭 CSC': '다방치킨', hot: '다방치킨',
    'ᄉ GPBPM 雪 SCPC': '다방치킨', 'ᄆGMGC': '다방치킨',
    '(T02) Gà nướng củi': '통닭', 'ᄋ GCSCNKH 油': '안주',
    'ᄆGRXCF': '안주', 'ᄎ CC KCC': '다방분식', 'ᄇ MTCSC ESCN 超': '다방분식'
  })) assert.equal(result.menus.find(menu => menu.cukcukCode === code).categoryName, categoryName);
  for (const [code, name] of Object.entries({
    LOADEDNACHOS: '치킨 나초', '(KX13)': '반마리 치킨 (뼈/순살)',
    'Original Roast': '오리지널 로스트 반 마리',
    'Crispy Spicy Roast': '고추바사삭 로스트 반 마리', 'ᄉ SSO 鲜': '선양 오크'
  })) assert.equal(result.menus.find(menu => menu.cukcukCode === code).names.ko, name);
  assert.equal(result.menus.find(menu => menu.cukcukCode === 'LOADEDNACHOS').names.vi, 'Nachos gà phô mai');
  assert.equal(result.menus.find(menu => menu.cukcukCode === 'GOGUMA500600').price, 54000);
  assert.equal(result.menus.find(menu => menu.cukcukCode === 'LOADEDNACHOS').price, 248400);
  assert.equal(result.menus.find(menu => menu.cukcukCode === 'DKG').price, 378000);
  assert.equal(result.menus.find(menu => menu.cukcukCode === '(KX04)').names.ko, '후라이드 치킨');
  assert.equal(result.menus.find(menu => menu.cukcukCode === '(KX05)').names.ko, '양념 치킨');
  assert.deepEqual(result.menus.find(menu => menu.cukcukCode === 'BDH').names, { ko: '수박', vi: 'Dưa hấu', zh: '西瓜', en: 'Watermelon' });
  assert.deepEqual(result.menus.filter(menu => menu.available === false).map(menu => menu.cukcukCode).sort(), [
    'CC'
  ].sort());
  const expectedRules = {
    DKG: { required: true, minSelections: 1, maxSelections: 1 },
    HCX: { required: true, minSelections: 1, maxSelections: 1 },
    '(A02) Bia tuoi Sapporo': { required: true, minSelections: 1, maxSelections: 3, selectionMode: 'quantity-per-value-lines', maxQuantityPerValue: 99 },
    '(T10) Do chien/mon chien': { required: true, minSelections: 1, maxSelections: 11 },
    '(S08) Cánh gà 4 vị': { required: true, minSelections: 4, maxSelections: 4 },
    '(W01) Cánh gà vị đôi': { required: true, minSelections: 2, maxSelections: 2 },
    'ᄉ TT 加 AET': { required: true, minSelections: 1, maxSelections: 5 }
  };
  for (const [code, expectedRule] of Object.entries(expectedRules)) {
    const menu = result.menus.find(item => item.cukcukCode === code);
    assert.equal(menu.available, true, `${code} should be available after its detail options are attached`);
    assert.equal(menu.optionTemplateIds.length, 1, `${code} should expose one option group`);
    assert.deepEqual(menu.optionRules[menu.optionTemplateIds[0]], expectedRule);
  }
  const halfPizzaTemplateId = '4a947b5f-0eb9-4c88-87b2-94debe05a41d';
  for (const code of ['SPACE111', 'SPACE112', 'SPACE113', 'SPACE114', 'SPACE115']) {
    const menu = result.menus.find(item => item.cukcukCode === code);
    assert.deepEqual(menu.optionTemplateIds, [halfPizzaTemplateId], `${code} should expose the shared pizza-choice group`);
    assert.deepEqual(menu.optionRules[halfPizzaTemplateId], { required: true, minSelections: 2, maxSelections: 2 });
  }
  assert.deepEqual(result.menus.find(menu => menu.cukcukCode === 'SAPPORO11640ML三宝乐11640毫升').subtitle, {
    names: {
      ko: '해피아워 이벤트 · 매일 19:00까지 1+1',
      vi: 'Happy Hour · Mua 1 tặng 1 đến 19:00 mỗi ngày',
      zh: '欢乐时光活动 · 每天19:00前买一送一',
      en: 'Happy Hour · Buy 1, get 1 free until 19:00 daily'
    },
    tone: 'danger'
  });
  assert.equal(result.menus.some(menu => menu.available && Number(menu.price) === 0 && menu.optionTemplateIds.length === 0), false);
  assert.equal(result.menus.some(menu => /burger|버거/i.test(`${menu.cukcukCode} ${menu.names?.ko || ''}`)), false);
});

test('the checked-in layout keeps three required Jjapkoba spice levels per menu after sync', () => {
  const config = JSON.parse(fs.readFileSync(new URL('../../data/cukcuk-table-qr-layout.json', import.meta.url), 'utf8'));
  const spiceValueIds = [
    '3b59138e-b848-41aa-a45d-9fa1b915fbcf',
    'b4ff5c57-e25c-4275-a6a9-4a25ba70e497',
    '90f5ee61-9405-4725-a244-24b23222ee4f'
  ];
  const cases = [
    {
      code: '(KX02)',
      id: '42257f0b-e1f2-4b69-b7ce-d59d43a69f87',
      name: '짭코바',
      extraValueIds: [
        '1e883121-c3ea-478a-8c5d-c114ae89dfa1',
        'c790a8cf-a7e7-4b67-9c7b-f09ce819bcf5',
        '6edb778c-e1bf-4bbd-ab5f-338b0b8bd41a',
        '4a2a7a67-d229-4d97-b89b-40d5136a9b61'
      ]
    },
    {
      code: '(KX14)',
      id: '2813d1e7-250b-49ae-9f76-e5b40f451492',
      name: '짭코바 반마리',
      extraValueIds: [
        'eb14789e-3dfe-40b9-bc3c-f58e897128f1',
        'c790a8cf-a7e7-4b67-9c7b-f09ce819bcf5',
        '6edb778c-e1bf-4bbd-ab5f-338b0b8bd41a',
        '4a2a7a67-d229-4d97-b89b-40d5136a9b61'
      ]
    }
  ];

  for (const entry of cases) {
    const spiceTemplateId = `cukcuk-detail:${entry.id}:0`;
    const extrasTemplateId = `cukcuk-detail:${entry.id}:1`;
    assert.deepEqual(config.detailOptionSources[entry.code], {
      source: 'table-qr',
      areaId: '99f7a22b-b478-4f06-b1b4-3694d87840ba',
      expectedCategoryCount: 2,
      expectedValueCount: 10,
      expectedValueIds: [spiceValueIds, config.detailOptionSources[entry.code].expectedValueIds[1]],
      templateNames: config.detailOptionSources[entry.code].templateNames
    });
    const expectedExtras = config.detailOptionSources[entry.code].expectedValueIds[1];
    assert.equal(expectedExtras.length, 7);
    assert.ok(entry.extraValueIds.every(id => expectedExtras.includes(id)));
    assert.ok(expectedExtras.includes('24d048ab-f235-4825-9cc9-9b5a386d4254'));
    assert.ok(expectedExtras.includes('752786d0-1a0f-43b2-b204-5bf8241e2712'));
    assert.deepEqual(config.menuOptionOverrides[entry.code].rules[spiceTemplateId], {
      required: true,
      minSelections: 1,
      maxSelections: 1
    });
    assert.deepEqual(
      config.optionOrdering.menus.find(menu => menu.code === entry.code),
      { code: entry.code, name: entry.name, templateIds: [spiceTemplateId, extrasTemplateId] }
    );
    assert.deepEqual(
      config.optionOrdering.templates.find(template => template.templateId === spiceTemplateId).valueIds,
      spiceValueIds
    );
  }
});

test('the tablet disables the add-to-cart button until required option counts are valid', () => {
  const html = fs.readFileSync(new URL('../../tablet-preview.html', import.meta.url), 'utf8');

  assert.match(html, /optionConfirm\.disabled=invalid/);
  assert.match(html, /optionConfirm\.setAttribute\('aria-disabled',String\(invalid\)\)/);
});
