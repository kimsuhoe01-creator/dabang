// Read-only check. Supply identifiers from the general menu, never guess by name.
import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';

const [code, uuid, price] = process.argv.slice(2);
const read = name => JSON.parse(readFileSync(new URL('../data/' + name, import.meta.url), 'utf8'));
const layout = read('cukcuk-table-qr-layout.json');
const published = read('cukcuk-menu.json');
const key = value => String(value ?? '').normalize('NFKC').trim().toLowerCase();
const same = (a, b) => key(a) === key(b);

try {
  assert(code?.trim() && /^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(uuid)
    && /^[1-9]\d*$/.test(price) && Number.isSafeInteger(Number(price)),
    'Usage: node scripts/check-published-item.mjs CODE UUID VAT_INCLUDED_VND');
  const entries = layout.categories.flatMap(c => c.menus).filter(m => same(m.code, code));
  assert.equal(entries.length, 1, 'Expected one layout entry for ' + code);
  assert.notEqual(entries[0].outOfStock, true, 'Layout marks item out of stock');
  assert.equal(entries[0].price, Number(price), 'Layout price mismatch');
  assert(published.synced && published.lastSync?.status === 'success', 'No successful sync');
  const matches = published.menus.filter(m => same(m.cukcukCode, code)
    || same(m.cukcukId, uuid) || same(m.id, uuid));
  assert.equal(matches.length, 1, 'Missing or conflicting published code/UUID');
  const [item] = matches;
  assert(same(item.cukcukCode, code) && same(item.cukcukId || item.id, uuid) && (!item.id || same(item.id, uuid)),
    'Published code and POS UUID do not match');
  assert.equal(item.price, Number(price), 'Published VAT-inclusive price mismatch');
  assert.equal(item.available, true, 'Published item is not available');
  console.log(JSON.stringify({ sync: published.lastSync.finished_at, uuid, code,
    name: item.names?.ko, price: item.price, category: item.categoryName, available: item.available }));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
