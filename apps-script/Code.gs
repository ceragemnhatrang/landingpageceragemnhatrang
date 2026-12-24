// Script Properties: SECRET (bắt buộc), WEBHOOK_URL, WEBHOOK_HEADERS (để gửi lại)
const HEAD = ['STT','Mã đăng ký','Họ tên','SĐT','Vấn đề','Thời gian','Nguồn','Ngày đăng ký','UTM Source','UTM Medium','UTM Campaign','Referrer','Landing URL','Webhook','Số lần gửi lại','Payload'];
const prop = k => PropertiesService.getScriptProperties().getProperty(k);
const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const safe = v => { const s = String(v || ''); return /^[=+\-@]/.test(s) ? "'" + s : s; };

function sheet() {
  const ss = SpreadsheetApp.getActive();
  const s = ss.getSheetByName('DangKy') || ss.insertSheet('DangKy');
  if (!s.getLastRow()) { s.appendRow(HEAD); s.setFrozenRows(1); }
  return s;
}
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const b = JSON.parse(e.postData.contents);
    if (!prop('SECRET') || b.secret !== prop('SECRET')) return out({ ok: false, error: 'unauthorized' });
    lock.waitLock(5000);
    const s = sheet(), rows = s.getDataRange().getValues();
    if (b.action === 'status') {
      const i = rows.findIndex(r => r[1] === b.code);
      if (i < 1) return out({ ok: false });
      s.getRange(i + 1, 14).setValue(safe(b.webhook));
      return out({ ok: true });
    }
    const d = b.data;
    if (!d || !d.registration_code || !d.customer_name || !/^0\d{9}$/.test(d.phone)) return out({ ok: false, error: 'invalid' });
    // Trùng mã, hoặc cùng SĐT + vấn đề + thời gian trong 10 phút
    const old = rows.slice(1).find(r => r[1] === d.registration_code ||
      (String(r[3]) === d.phone && r[4] === d.interest && r[5] === d.preferred_time && Math.abs(new Date(d.created_at) - new Date(r[7])) < 600000));
    if (old) return out({ ok: true, duplicate: true, code: old[1], webhook: old[13] });
    const n = s.getLastRow() + 1;
    s.getRange(n, 1, 1, HEAD.length).setNumberFormat('@').setValues([[n - 1, d.registration_code, d.customer_name, d.phone, d.interest, d.preferred_time, d.source, d.created_at, d.utm_source, d.utm_medium, d.utm_campaign, d.referrer, d.landing_page_url, 'PENDING', 0, b.payload].map(safe)]);
    SpreadsheetApp.flush();
    return out({ ok: true, code: d.registration_code });
  } catch (err) {
    console.error(err.message);
    return out({ ok: false, error: 'server' });
  } finally { lock.releaseLock(); }
}
// Đối soát: đặt trigger theo thời gian (mỗi 10 phút)
function retryWebhooks() {
  const url = prop('WEBHOOK_URL');
  const lock = LockService.getScriptLock();
  if (!url || !lock.tryLock(1000)) return;
  try {
    const s = sheet(), rows = s.getDataRange().getValues();
    let done = 0;
    for (let i = 1; i < rows.length && done < 20; i++) {
      const r = rows[i], tries = Number(r[14]);
      if (!['PENDING', 'FAILED'].includes(r[13]) || tries >= 10 || Date.now() - new Date(r[7]) < 300000) continue;
      done++;
      let ok = false;
      try {
        const headers = Object.assign({ 'Idempotency-Key': r[1] }, JSON.parse(prop('WEBHOOK_HEADERS') || '{}'));
        const code = UrlFetchApp.fetch(url, { method: 'post', contentType: 'application/json', headers, payload: r[15], muteHttpExceptions: true }).getResponseCode();
        ok = code >= 200 && code < 300;
      } catch (err) { console.error(r[1] + ' retry error'); }
      s.getRange(i + 1, 14, 1, 2).setValues([[ok ? 'OK' : 'FAILED', tries + 1]]);
    }
  } finally { lock.releaseLock(); }
}
