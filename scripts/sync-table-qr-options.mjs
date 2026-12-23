import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { reconcileTableQrOptions } from './reconcile-table-qr-options.mjs';

const DOMAIN = 'https://dabang.cukcuk.vn';
const BRANCH = '430a00af-29db-4f30-b8f8-e87bdb793ab0';
const AREA = '99f7a22b-b478-4f06-b1b4-3694d87840ba';
const key = value => String(value || '').normalize('NFKC').replace(/\s+/g, ' ').trim().toLowerCase();
async function get(url, headers = {}) {
  let failure;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const response = await fetch(url, { headers: { Accept: 'application/json', ...headers }, signal: AbortSignal.timeout(15000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      failure = error;
      if (attempt < 4) await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
    }
  }
  throw failure;
}
export async function fetchTableQrDetails(candidates, config) {
  const response = await get(`${DOMAIN}/order-online/Config/GetConfig`, { Authorization: crypto.randomUUID() });
  const qr = response.Data || response;
  if (!qr.Token || !qr.CompanyCode) throw new Error('CUKCUK QR configuration is unavailable');
  const root = `${DOMAIN}${qr.ApiUrl || '/cukapiv2/orderonline'}`;
  const codes = config.categories.flatMap(category => category.menus.map(menu => menu.code));
  const mapped = codes.map(code => {
    const matches = candidates.menus.filter(menu => key(menu.cukcukCode) === key(code));
    if (matches.length !== 1) throw new Error(`CUKCUK QR code ${code} resolved to ${matches.length} candidates`);
    return matches[0];
  });
  const details = [];
  // Limit concurrent connections to avoid throttling the store API.
  for (let start = 0; start < mapped.length; start += 8) {
    const batch = mapped.slice(start, start + 8);
    details.push(...await Promise.all(batch.map(async menu => {
      const url = new URL(`${root}/api/InventoryItem/GetInventoryItemDetailByID`);
      for (const [name, value] of Object.entries({ inventoryItemID: menu.id, bookingType: 1, qrID: '',
        branchID: BRANCH, parentBuffetID: '', areaID: AREA, companycode: qr.CompanyCode })) url.searchParams.set(name, value);
      const result = await get(url, { AuthorizationKey: qr.Token });
      const detail = result.Data;
      if (!result.Success || !detail || String(detail.InventoryItemID) !== String(menu.id) ||
          key(detail.InventoryItemCode) !== key(menu.cukcukCode)) throw new Error(`Invalid CUKCUK QR detail for ${menu.cukcukCode}`);
      return detail;
    })));
  }
  return { details };
}
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const [menuPath, layoutPath, previousPath, importPath] = process.argv.slice(2);
  const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
  const candidates = read(menuPath);
  const config = read(layoutPath);
  const previous = read(previousPath);
  const imported = importPath ? read(importPath) : null;
  const details = await fetchTableQrDetails(candidates, config);
  const byId = new Map(details.details.map(detail => [String(detail.InventoryItemID), detail]));
  const isFallback = process.env.CUKCUK_GRAPH_FALLBACK === '1';
  if (isFallback) {
    for (const menu of candidates.menus) {
      const detail = byId.get(String(menu.id));
      if (!detail) continue;
      const price = Number(detail.UnitPriceDelivery ?? detail.UnitPrice);
      if (!Number.isFinite(price) || price < 0) throw new Error(`Invalid QR price for ${menu.cukcukCode}`);
      menu.price = price;
      if (typeof detail.IsOutOfStock === 'boolean' || typeof detail.Inactive === 'boolean') {
        menu.available = detail.IsOutOfStock !== true && detail.Inactive !== true;
      }
    }
    if (imported?.lastSync) candidates.lastSync = imported.lastSync;
  }
  const result = reconcileTableQrOptions(candidates, config, details, previous);
  result.optionAudit.inventorySource = isFallback ? 'previous-verified-ids+live-table-qr' : 'graph+live-table-qr';
  fs.writeFileSync(menuPath, JSON.stringify(result, null, 2) + '\n');
  console.log(`Reconciled ${result.menuCount} live QR menus with ${result.optionTemplateCount} option groups (${result.optionAudit.inventorySource}).`);
  for (const change of result.optionAudit.changes) console.log(`::notice::QR option changes: ${JSON.stringify(change)}`);
  for (const warning of result.optionAudit.warnings) console.log(`::notice::${warning}`);
}
