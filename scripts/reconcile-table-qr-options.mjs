import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import optionOrder from '../assets/option-order.js';
import { applyTableQrLayout } from './apply-table-qr-layout.mjs';

const LANGS = ['ko', 'vi', 'zh', 'en'];
const clean = value => String(value ?? '').normalize('NFKC').replace(/[\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim();
const codeKey = value => clean(value).toLowerCase();
const inactive = row => row.Inactive === true || row.InActive === true || row.IsInactive === true;
const fullNames = (row, fallback) => Object.fromEntries(LANGS.map(lang => [lang, clean(row?.[lang] || fallback)]));
const translations = {
  'fdae66b7-5457-4642-983c-7e434603a723': ['샷 추가', 'Thêm shot rượu', '加一份烈酒', 'Extra shot'],
  '3f90c062-abed-411b-b017-7d8ee08e4b3d': ['콩나물 추가 (따로 포장)', 'Thêm giá đỗ đóng gói riêng', '加豆芽（另装）', 'Extra bean sprouts (packed separately)'],
  'eb40b4b1-9059-4aea-af28-3b9232663586': ['삶은 계란 1개 추가', 'Thêm 1 trứng luộc', '加一个水煮蛋', 'Add one boiled egg']
};

function rawNames(description) {
  const parts = description.split('|').map(clean);
  return parts.length === 4 && parts.every(Boolean)
    ? Object.fromEntries(LANGS.map((lang, index) => [lang, parts[index]]))
    : fullNames(null, description);
}

function rawGroup(row, code) {
  const additions = row.InventoryItemAdditions;
  if (!Array.isArray(additions)) throw new Error(`${code}: missing QR additions`);
  const values = additions.filter(value => !inactive(value));
  const ids = new Set();
  for (const value of values) {
    const id = clean(value.InventoryItemAdditionID);
    if (!id || ids.has(id) || !clean(value.Description) || value.UnitPrice === null ||
        value.UnitPrice === undefined || !Number.isFinite(Number(value.UnitPrice)) || Number(value.UnitPrice) < 0) {
      throw new Error(`${code}: invalid or duplicate QR addition ${id}`);
    }
    ids.add(id);
  }
  const sourceGroupId = clean(row.InventoryItemCategoryAdditionID);
  const max = Number(row.MaxNumberAddition);
  if (!sourceGroupId || typeof row.IsRequired !== 'boolean' || !Number.isInteger(max) || max < 0) {
    throw new Error(`${code}: invalid QR selection rule for ${sourceGroupId}`);
  }
  return { sourceGroupId, sourceName: clean(row.InventoryItemCategoryAdditionName), required: row.IsRequired,
    max: Math.min(max, values.length), values, ids };
}

function selectPrior(group, previous, used) {
  const remaining = previous.filter(template => !used.has(template.id));
  const bySource = remaining.filter(template => template.sourceGroupId === group.sourceGroupId || template.id === group.sourceGroupId);
  const score = template => template.values.filter(value => group.ids.has(value.id)).length;
  const candidates = bySource.length === 1 ? bySource : (bySource.length ? bySource : remaining).filter(template => score(template) > 0);
  return candidates.sort((a, b) => score(b) - score(a))[0];
}

function groupNames(group, prior, values, code) {
  if (code === 'ᄎ CC KCC' && values.length === 1) return { ko: '밥 추가', vi: 'Thêm cơm', zh: '加米饭', en: 'Add rice' };
  if (prior) return prior.names;
  if (values.length === 1) return fullNames(values[0].names, group.sourceName);
  if (group.sourceName === '화덕통닭옵션') return { ko: '화덕통닭 맛 선택', vi: 'Chọn vị gà nướng lò củi', zh: '选择窑烤鸡口味', en: 'Wood-fired chicken flavor' };
  if (group.sourceName.includes('매운단계')) return { ko: '매운 단계', vi: 'Cấp độ cay', zh: '辣度等级', en: 'Spice level' };
  if (group.sourceName.includes('순살') || group.sourceName === 'Khác' && values.some(v => v.names.ko.includes('치킨'))) {
    return { ko: '치킨 종류', vi: 'Loại gà', zh: '鸡肉种类', en: 'Chicken type' };
  }
  if (group.sourceName === 'Khác') return { ko: '추가 옵션', vi: 'Tùy chọn thêm', zh: '加购选项', en: 'Extras' };
  return rawNames(group.sourceName);
}

function makeValue(raw, priorValues, known, hidden) {
  const id = clean(raw.InventoryItemAdditionID);
  const old = priorValues.get(id) || known.get(id);
  const sourceName = clean(raw.Description);
  const translated = translations[id];
  const names = translated ? Object.fromEntries(LANGS.map((lang, index) => [lang, translated[index]])) :
    old ? fullNames(old.names, sourceName) : rawNames(sourceName);
  return { id, sourceName, names, receiptNames: old?.receiptNames || { ko: names.ko, vi: names.vi },
    additionalPrice: Number(raw.UnitPrice), visible: !hidden.has(id), sortOrder: 0 };
}

export function reconcileTableQrOptions(candidateInput, config, detailInput, previousInput) {
  const candidates = structuredClone(candidateInput);
  const previous = previousInput || candidateInput;
  const previousById = new Map(previous.menus.map(menu => [String(menu.id), menu]));
  const oldTemplates = new Map(previous.optionTemplates.map(template => [template.id, template]));
  const knownValues = new Map(previous.optionTemplates.flatMap(template => template.values.map(value => [value.id, value])));
  const byDetailId = new Map();
  for (const item of detailInput.details) {
    const detail = item.detail || item;
    const id = clean(detail.InventoryItemID);
    if (!id || byDetailId.has(id)) throw new Error(`Duplicate or blank QR detail ${id}`);
    byDetailId.set(id, detail);
  }
  const wantedCodes = new Set(config.categories.flatMap(category => category.menus.map(menu => codeKey(menu.code))));
  const menuDrafts = [];
  const generated = new Map();
  const configForLayout = structuredClone(config);
  // The live groups are authoritative. The old templateIds list was a frozen attachment list;
  // retain its selection rules and ordering without dropping newly added groups.
  configForLayout.menuOptionOverrides = {};
  if (configForLayout.optionOrdering) configForLayout.optionOrdering.menus = [];
  const warnings = [];
  const changes = [];
  for (const menu of candidates.menus.filter(menu => wantedCodes.has(codeKey(menu.cukcukCode)))) {
    const code = menu.cukcukCode;
    const detail = byDetailId.get(String(menu.id));
    if (!detail || codeKey(detail.InventoryItemCode) !== codeKey(code) ||
        (detail.InventoryItemAdditionsCategory != null && !Array.isArray(detail.InventoryItemAdditionsCategory)) || !clean(detail.InventoryItemName)) throw new Error(`${code}: QR identity or categories unavailable`);
    const oldMenu = previousById.get(String(menu.id));
    if (oldMenu) menu.names = { ...(menu.names || {}), ...oldMenu.names };
    const oldGroups = (oldMenu?.optionTemplateIds || []).map(id => oldTemplates.get(id)).filter(Boolean);
    const configured = config.menuOptionOverrides?.[code]?.rules || {};
    const hidden = new Set(Object.keys(config.optionVisibilityExceptions?.[code] || {}));
    const used = new Set();
    const seenValues = new Set();
    const groups = [];
    const rules = {};
    const activeIds = new Map();
    for (const input of (detail.InventoryItemAdditionsCategory || []).filter(row => !inactive(row))) {
      const group = rawGroup(input, code);
      if (!group.values.length) continue;
      for (const id of group.ids) {
        if (seenValues.has(id)) throw new Error(`${code}: option ${id} appears in more than one QR group`);
        seenValues.add(id);
        activeIds.set(id, Number(group.values.find(value => value.InventoryItemAdditionID === id).UnitPrice));
      }
      const prior = selectPrior(group, oldGroups, used);
      if (prior) used.add(prior.id);
      const priorValues = new Map((prior?.values || []).map(value => [value.id, value]));
      const valuesById = new Map(group.values.map(value => [value.InventoryItemAdditionID, value]));
      const order = [...(prior?.values || []).map(value => value.id).filter(id => valuesById.has(id)),
        ...group.values.map(value => value.InventoryItemAdditionID).filter(id => !priorValues.has(id))];
      if (!prior && group.sourceName.includes('매운단계')) order.sort((a,b) => clean(valuesById.get(a).Description).localeCompare(clean(valuesById.get(b).Description)));
      const values = optionOrder.normalizeValues(order.map((id, index) => ({
        ...makeValue(valuesById.get(id), priorValues, knownValues, hidden), sortOrder: index
      })));
      const visibleCount = values.filter(value => value.visible).length;
      const sourceMax = Math.min(group.max, visibleCount);
      let id = prior?.id || `cukcuk-qr:${menu.id}:${group.sourceGroupId}`;
      // A shared CUKCUK group can have different active additions or constraints for each product.
      // Keep the established ID only for its original set; use a per-menu group for divergent variants.
      if (prior && prior.menuIds?.length > 1 &&
          (prior.values.length !== values.length || prior.values.some(value => !group.ids.has(value.id)) ||
            prior.required !== group.required || prior.maxSelections !== sourceMax)) {
        id = `cukcuk-qr:${menu.id}:${group.sourceGroupId}`;
      }
      const override = configured[id] || (prior && (configured[prior.id] || oldMenu?.optionRules?.[prior.id]));
      const preservedMax = prior && prior.maxSelections < sourceMax && prior.values.length === values.length &&
        prior.values.every(value => group.ids.has(value.id)) && !group.required ? prior.maxSelections : sourceMax;
      // Explicit policy exceptions remain in force. For unknown single-choice limits, retain
      // the established UI limit and report the live difference instead of guessing.
      const maxSelections = override?.maxSelections ?? preservedMax;
      const required = override?.required ?? group.required;
      const minSelections = override?.minSelections ?? (required ? 1 : 0);
      if (minSelections > maxSelections || maxSelections > visibleCount || required && minSelections < 1) {
        throw new Error(`${code}: incompatible option rule for ${id}`);
      }
      if (override || preservedMax !== sourceMax) {
        if (required !== group.required || maxSelections !== group.max || minSelections !== (group.required ? 1 : 0)) {
          warnings.push(`${code}: retained selection policy for ${group.sourceGroupId}`);
        }
      }
      const template = {
        id, sourceGroupId: group.sourceGroupId, sourceName: prior?.sourceName || group.sourceName,
        names: groupNames(group, prior, values, code), required: group.required && visibleCount > 0,
        minSelections: group.required ? 1 : 0, maxSelections: sourceMax,
        revision: 1, values, menuIds: []
      };
      if (required !== template.required || minSelections !== template.minSelections || maxSelections !== template.maxSelections || override) {
        rules[id] = { ...(override || {}), required, minSelections, maxSelections };
      }
      const existing = generated.get(id);
      if (existing && JSON.stringify({ ...existing, menuIds: [] }) !== JSON.stringify(template)) {
        const uniqueId = `cukcuk-qr:${menu.id}:${group.sourceGroupId}`;
        if (generated.has(uniqueId)) throw new Error(`${code}: duplicate QR group ${uniqueId}`);
        if (rules[id]) { rules[uniqueId] = rules[id]; delete rules[id]; }
        template.id = uniqueId;
      }
      const final = generated.get(template.id) || template;
      final.menuIds.push(menu.id);
      generated.set(template.id, final);
      groups.push({ id: template.id, order: prior ? oldGroups.indexOf(prior) : Number.MAX_SAFE_INTEGER });
    }
    const oldValues = new Map(oldGroups.flatMap(template => template.values.map(value => [value.id, value.additionalPrice])));
    const added = [...activeIds.keys()].filter(id => !oldValues.has(id));
    const removed = [...oldValues.keys()].filter(id => !activeIds.has(id));
    const priceChanges = [...activeIds].filter(([id, price]) => oldValues.has(id) && oldValues.get(id) !== price)
      .map(([id, price]) => ({ id, previous: oldValues.get(id), current: price }));
    if (added.length || removed.length || priceChanges.length) changes.push({ code, added, removed, priceChanges });
    // Combo choices have a separate conditional-order validator keyed to approved addition IDs.
    // A changed combo requires a matching policy update before it can be published safely.
    if (oldMenu && ['COMBOFAMILY599', 'COMBOCOUPLE289'].includes(code) && (added.length || removed.length)) {
      throw new Error(`${code}: conditional combo addition IDs changed; update combo selection policy`);
    }
    for (const [id, rule] of Object.entries(oldMenu?.optionRules || {})) {
      if (rule.required && !used.has(id)) throw new Error(`${code}: required policy group ${id} is missing from live QR`);
    }
    // A hidden option is kept with its true ID for auditing but inaccessible for orders.
    for (const id of hidden) if (!seenValues.has(id)) warnings.push(`${code}: hidden source option ${id} is no longer present`);
    groups.sort((a, b) => a.order - b.order);
    menu.optionTemplateIds = groups.map(group => group.id);
    menu.optionGroups = groups.length;
    menu.optionRules = rules;
    if (!Object.keys(rules).length) delete menu.optionRules;
    menuDrafts.push(menu);
  }
  if (menuDrafts.length !== wantedCodes.size || byDetailId.size !== wantedCodes.size) {
    throw new Error(`QR coverage incomplete: ${menuDrafts.length} menus, ${byDetailId.size} details, expected ${wantedCodes.size}`);
  }
  candidates.optionTemplates = [...generated.values()];
  const result = applyTableQrLayout(candidates, configForLayout);
  // Rules were mapped by live group identity above, not a frozen positional template list.
  const publishedTemplates = new Map(result.optionTemplates.map(template => [template.id, template]));
  for (const menu of result.menus) {
    const expected = new Map((byDetailId.get(String(menu.id)).InventoryItemAdditionsCategory || []).filter(group => !inactive(group))
      .flatMap(group => group.InventoryItemAdditions.filter(value => !inactive(value)).map(value => [value.InventoryItemAdditionID, Number(value.UnitPrice)])));
    const actual = new Map(menu.optionTemplateIds.flatMap(id => publishedTemplates.get(id).values.map(value => [value.id, value.additionalPrice])));
    if (expected.size !== actual.size || [...expected].some(([id, price]) => actual.get(id) !== price)) {
      throw new Error(`${menu.cukcukCode}: final publication does not match live QR addition IDs and prices`);
    }
  }
  result.optionAudit = { source: 'table-qr', menuCount: menuDrafts.length, warnings, changes, hiddenOptionCount: result.optionTemplates.reduce((count, template) => count + template.values.filter(value => !value.visible).length * template.menuIds.length, 0) };
  return result;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const [menuPath, configPath, detailPath, previousPath] = process.argv.slice(2);
  const read = path => JSON.parse(fs.readFileSync(path, 'utf8'));
  const result = reconcileTableQrOptions(read(menuPath), read(configPath), read(detailPath), read(previousPath));
  fs.writeFileSync(menuPath, JSON.stringify(result, null, 2) + '\n');
  console.log(`Reconciled ${result.menuCount} table QR menus, ${result.optionTemplateCount} templates; ${result.optionAudit.warnings.length} retained policy notices.`);
}


