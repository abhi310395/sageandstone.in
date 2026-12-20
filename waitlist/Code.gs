/**
 * PRTG exit calculator waitlist.
 * Paste this into the Apps Script editor of the "PRTG calculator waitlist"
 * Google Sheet (Extensions > Apps Script) and deploy it as a web app.
 * Each sign-up from /prtg-exit-calculator becomes one row on the first tab.
 */

var MAX_LEN = 200;

// Leave empty when the script is opened from the Sheet (Extensions > Apps Script).
// For a standalone project, put the Sheet's id here (the long part of its address).
var SHEET_ID = '';

function doPost(e) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return reply_({ ok: false, error: 'busy' });
  try {
    var d = {};
    try { d = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) { return reply_({ ok: false, error: 'bad json' }); }

    // Bots fill the hidden "website" field; pretend it worked and save nothing.
    if (d.website) return reply_({ ok: true });

    var email = String(d.email || '').trim().toLowerCase().slice(0, MAX_LEN);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply_({ ok: false, error: 'email' });

    var c = d.calc || {};
    var book = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
    var sheet = book.getSheets()[0];
    sheet.appendRow([
      new Date(),
      text_(email),
      text_(d.tool),
      num_(d.devices),
      text_(d.renews),
      d.shareList ? 'Yes' : 'No',
      num_(c.sensors),
      num_(c.licence),
      num_(c.yearNow),
      num_(c.yearFlat),
      text_(d.page)
    ]);
    return reply_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return reply_({ ok: true, note: 'PRTG calculator waitlist is running.' });
}

// Plain text only, cut to length, and never read as a formula.
function text_(v) {
  var s = String(v == null ? '' : v).slice(0, MAX_LEN);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function num_(v) {
  var n = Number(v);
  return isFinite(n) && n >= 0 && n < 1e9 ? Math.round(n) : '';
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
