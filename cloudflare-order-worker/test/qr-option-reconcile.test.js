import test from 'node:test';
import assert from 'node:assert/strict';
import { reconcileTableQrOptions } from '../../scripts/reconcile-table-qr-options.mjs';
import { validateAndBuildOrder } from '../src/order.js';

const label = name => ({ ko: name, vi: name, zh: name, en: name });
const option = (id, price) => ({ InventoryItemAdditionID: id, Description: id, UnitPrice: price, InActive: false });
const group = (additions, required = false, max = additions.length) => ({
  InventoryItemCategoryAdditionID: 'shared', InventoryItemCategoryAdditionName: 'Choices',
  IsRequired: required, MaxNumberAddition: max, InventoryItemAdditions: additions
});
const product = (id, code, categories) => ({
  InventoryItemID: id, InventoryItemCode: code, InventoryItemName: code, InventoryItemAdditionsCategory: categories
});
const previous = {
  synced: true, menus: ['A', 'B'].map(id => ({
    id, cukcukCode: id, sourceName: id, names: label(id), price: 100, available: true, optionTemplateIds: ['shared']
  })),
  categories: [], optionTemplates: [{
    id:'shared', names:label('Choices'), required:false, minSelections:0, maxSelections:1,
    values:[{ id:'common', names:label('common'), additionalPrice:10, visible:true, sortOrder:0 }],
    menuIds:['A','B']
  }]
};
const config = {
  revision: 'test', includeUnlisted: false, categoryCount: 1, menuCount: 2,
  categories: [{ id:'cat', sortOrder:0, names:label('cat'), menus: [{code:'A',sortOrder:0},{code:'B',sortOrder:1}] }],
  optionVisibilityExceptions: { A: { free: 'Unconfirmed complimentary option' } }
};
const details = { details: [
  product('A','A',[group([option('common',12),option('new',20),option('free',0)],true,2)]),
  product('B','B',[group([option('common',10)])])
] };

test('live QR reconciliation isolates shared variants, updates price, preserves deliberate hiding and enforces required selection', () => {
  const data = reconcileTableQrOptions(previous, config, details, previous);
  const a = data.menus.find(m => m.id === 'A');
  const b = data.menus.find(m => m.id === 'B');
  assert.notEqual(a.optionTemplateIds[0], b.optionTemplateIds[0]);
  const t = data.optionTemplates.find(t => t.id === a.optionTemplateIds[0]);
  assert.deepEqual(t.values.map(v => [v.id,v.additionalPrice,v.visible]), [['free',0,false],['common',12,true],['new',20,true]]);
  assert.equal(t.required,true);
  assert.equal(t.maxSelections,2);
  const payload = options => ({ clientOrderId:'test-order', table:{id:'table-1',name:'A-1'},
    items:[{menuId:'A',quantity:1,options}] });
  assert.throws(() => validateAndBuildOrder(payload([]),data,'branch'),/선택 개수/);
  assert.throws(() => validateAndBuildOrder(payload([{templateId:t.id,valueId:'free'}]),data,'branch'),/선택할 수 없는 옵션/);
  const order = validateAndBuildOrder(payload([{templateId:t.id,valueId:'new'}]),data,'branch');
  assert.equal(order.OrderDetails[1].AdditionId,'new');
  assert.equal(order.OrderDetails[1].Price,20);
  assert.equal(data.optionAudit.menuCount,2);
  assert.equal(data.optionAudit.hiddenOptionCount,1);
  assert.throws(() => reconcileTableQrOptions(previous,config,{details:[details.details[0]]}, previous),/unavailable/);
  const again = reconcileTableQrOptions(data, config, details, data);
  assert.deepEqual(again.menus.map(m => m.optionTemplateIds),data.menus.map(m => m.optionTemplateIds));
});
