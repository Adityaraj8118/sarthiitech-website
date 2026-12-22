/**
 * Receives internship applications from the Apply form on the website
 * and adds each one as a row in the Google Sheet this script is attached to.
 *
 * Setup:
 *   1. Open the Google Sheet, then Extensions → Apps Script.
 *   2. Paste this file into Code.gs and save.
 *   3. Deploy → New deployment → type "Web app".
 *      Execute as: Me. Who has access: Anyone.
 *   4. Copy the web app URL (ends with /exec) into APPLY_URL in index.html.
 */

const SHEET_NAME = 'Applications';

const FIELDS = [
  'name', 'email', 'phone', 'city', 'college', 'course', 'year',
  'track', 'duration', 'skills', 'github', 'why',
  'age', 'consent', 'terms', 'page'
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getSheet_();
    const p = (e && e.parameter) || {};
    const row = [new Date()].concat(FIELDS.map(function (key) {
      return clean_(p[key]);
    }));
    sheet.appendRow(row);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function getSheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['submitted_at'].concat(FIELDS));
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Stops a value that starts with =, +, - or @ from running as a formula in the sheet.
function clean_(value) {
  const text = String(value == null ? '' : value).slice(0, 2000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}
