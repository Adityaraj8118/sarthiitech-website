/**
 * This is the exact code deployed as the "SarthiiTECH Apply Form" web app
 * (standalone Apps Script in the company Google account). It saves each
 * application from the website Apply form as a row in the "Applications"
 * tab of the Google Sheet whose ID is SHEET_ID.
 *
 * To change it: edit in script.google.com, then Deploy > Manage deployments >
 * edit > Version: New version, so the /exec URL in index.html stays the same.
 */

const SHEET = 'Applications';
const SHEET_ID = '1a6fxgI7oycmKLZiuOm6A-kvT1Dpk6bXlh51mtN9dUqo'; // "SarthiiTECH Applications" in sarthiitech@gmail.com
const FIELDS = ['track','duration','name','email','phone','city','course','year','college','skills','github','why','age','consent','terms','page'];

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (!p.name || !p.email || !p.track) return out('missing');
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.openById(SHEET_ID);
    let sh = ss.getSheetByName(SHEET);
    if (!sh) { sh = ss.insertSheet(SHEET); sh.appendRow(['Received at'].concat(FIELDS).concat(['Status','Delete after'])); sh.setFrozenRows(1); }
    const now = new Date();
    const del = new Date(now); del.setMonth(del.getMonth() + 6); // privacy notice: unselected applications deleted after 6 months
    sh.appendRow([now].concat(FIELDS.map(f => clean(p[f]))).concat(['New', del]));
  } finally { lock.releaseLock(); }
  return out('ok');
}

function doGet() { return out('SarthiiTECH application endpoint is running'); }

function clean(v) {
  v = String(v == null ? '' : v).slice(0, 600);
  return /^[=+\-@]/.test(v) ? "'" + v : v; // stop spreadsheet formula injection
}
function out(s) { return ContentService.createTextOutput(s); }
