// SarthiiTECH – application form backend (Google Apps Script)
// Every application from the website becomes one row in the "Applications" sheet.
const SHEET = 'Applications';
const SHEET_ID = '1a6fxgI7oycmKLZiuOm6A-kvT1Dpk6bXlh51mtN9dUqo'; // "SarthiiTECH Applications" in sarthiitech@gmail.com
const NOTIFY = 'sarthiitech@gmail.com'; // gets an email for every new application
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
  notify_(p); // after saving: a mail failure never loses an application
  return out('ok');
}

function notify_(p) {
  try {
    MailApp.sendEmail({
      to: NOTIFY,
      subject: 'New internship application: ' + oneLine_(p.name) + ' (' + oneLine_(p.track) + ')',
      body: 'Name: ' + oneLine_(p.name) + '\nTrack: ' + oneLine_(p.track) + '\nDuration: ' + oneLine_(p.duration) +
            '\n\nFull details are in the sheet:\nhttps://docs.google.com/spreadsheets/d/' + SHEET_ID + '/edit'
    });
  } catch (err) { console.error('notify failed: ' + err); }
}

// Run once from the editor to give the script permission to send mail, and to test it.
function testNotify() {
  const sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET);
  const last = sh.getLastRow();
  Logger.log('Applications saved: ' + (last - 1) + (last > 1 ? '; latest: ' + sh.getRange(last, 4).getValue() + ' / ' + sh.getRange(last, 2).getValue() + ' / ' + sh.getRange(last, 3).getValue() : ''));
  notify_({ name: 'Test mail (ignore)', track: 'Web Development', duration: '1 month' });
  Logger.log('Mail quota left today: ' + MailApp.getRemainingDailyQuota());
}

function oneLine_(v) { return String(v == null ? '' : v).replace(/[\r\n\t]+/g, ' ').slice(0, 80); }

// Website visit counter. ?action=hit&cc=IN adds one visit for that country and returns all counts.
// ?action=counts only returns the counts. No IP address or other personal data is stored: only country code -> number.
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === 'hit' || p.action === 'counts') return json_(visits_(p.action === 'hit' ? p.cc : null));
  return out('SarthiiTECH application endpoint is running');
}

function visits_(cc) {
  const props = PropertiesService.getScriptProperties();
  if (cc == null) return JSON.parse(props.getProperty('visits') || '{}');
  cc = String(cc).toUpperCase();
  if (!/^[A-Z]{2}$/.test(cc)) cc = 'ZZ';
  const lock = LockService.getScriptLock(); lock.waitLock(10000); // two visits at once never lose a count
  try {
    const v = JSON.parse(props.getProperty('visits') || '{}');
    v[cc] = (v[cc] || 0) + 1;
    props.setProperty('visits', JSON.stringify(v));
    return v;
  } finally { lock.releaseLock(); }
}

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function clean(v) {
  v = String(v == null ? '' : v).slice(0, 600);
  return /^[=+\-@]/.test(v) ? "'" + v : v; // stop spreadsheet formula injection
}
function out(s) { return ContentService.createTextOutput(s); }
