import fs from 'node:fs';
import crypto from 'node:crypto';
import dns from 'node:dns';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { reconcileTableQrOptions } from './reconcile-table-qr-options.mjs';

const DOMAIN = 'https://dabang.cukcuk.vn';
const BRANCH = '430a00af-29db-4f30-b8f8-e87bdb793ab0';
const AREA = '99f7a22b-b478-4f06-b1b4-3694d87840ba';
dns.setDefaultResultOrder('ipv4first');
const key = value => String(value || '').normalize('NFKC').replace(/\s+/g, ' ').trim().toLowerCase();
// Some GitHub runners have intermittent TCP/IPv6 failures to the Vietnam endpoint.
 // Use both Node fetch and curl (IPv4) with bounded backoff. Pass authentication
 // headers through stdin rather than command arguments or diagnostic output.
function curlJson(url, headers) {
  return new Promise((resolve, reject) => {
    const child = spawn('curl', ['--ipv4', '--silent', '--show-error', '--fail', '--connect-timeout', '12', '--max-time', '25', '--config', '-'],
      { stdio: ['pipe', 'pipe', 'ignore'], windowsHide: true });
    const quote = value => JSON.stringify(String(value));
    const config = [`url = ${quote(url)}`, ...Object.entries(headers).map(([name, value]) => `header = ${quote(name + ': ' + value)}`)].join('\n');
    const chunks = [];
    child.stdout.on('data', chunk => chunks.push(chunk));
    child.on('error', () => reject(new Error('curl transport unavailable')));
    child.on('close', status => {
      if (status !== 0) { reject(new Error(`curl exit ${status}`)); return; }
      try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))); }
      catch { reject(new Error('CUKCUK QR returned invalid JSON')); }
    });
    child.stdin.on('error', () => {});
    child.stdin.end(config + '\n');
  });
}
async function get(url, headers = {}) {
  const requestHeaders = { Accept: 'application/json', ...headers };
  const target = new URL(url).pathname;
  let reason = 'unavailable';
  for (let attempt = 1; attempt <= 7; attempt++) {
    try {
      if (attempt % 2 === 0) return await curlJson(url, requestHeaders);
      const response = await fetch(url, { headers: requestHeaders, signal: AbortSignal.timeout(25000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      reason = error.cause?.code || error.code || error.name || 'network error';
      if (attempt < 7) {
        if (attempt === 2 || attempt === 4) console.log(`::warning::CUKCUK QR ${target} retry ${attempt} (${reason})`);
        await new Promise(resolve => setTimeout(resolve, 2000 * attempt));
      }
    }
  }
  throw new Error(`CUKCUK QR ${target} unavailable after 7 attempts (${reason})`);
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
  for (let start = 0; start < mapped.length; start += 4) {
    const batch = mapped.slice(start, start + 4);
    details.push(...await Promise.all(batch.map(async menu => {
      const url = new URL(`${root}/api/InventoryItem/GetInventoryItemDetailByID`);
      for (const [name, value] of Object.entries({ inventoryItemID: menu.id, bookingType: 1, qrID: '',
        branchID: BRANCH, parentBuffetID: '', areaID: AREA, companycode: qr.CompanyCode })) url.searchParams.set(name, value);
      const result = await get(url, { AuthorizationKey: qr.Token, 'Content-Type': 'application/json' });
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
