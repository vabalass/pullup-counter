// Google Apps Script backing the Pull-ups page: appends sets to the "Sets" tab, returns all rows.
function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('Sets');
  if (!sh) { sh = ss.insertSheet('Sets'); sh.appendRow(['id', 'time', 'name', 'reps']); }
  return sh;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  const rows = sheet_().getDataRange().getValues().slice(1)
    .filter(r => r[2] && Number(r[3]) > 0)
    .map(r => ({ id: String(r[0]), ts: new Date(r[1]).getTime(), name: String(r[2]), reps: Number(r[3]) }));
  return json_(rows);
}

function doPost(e) {
  const s = JSON.parse(e.postData.contents);
  const reps = Number(s.reps), name = String(s.name || '').slice(0, 30);
  if (!s.id || !name || !Number.isInteger(reps) || reps < 1 || reps > 100) return json_({ ok: false, error: 'invalid set' });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = sheet_();
    const ids = sh.getRange(1, 1, sh.getLastRow(), 1).getValues().flat().map(String);
    if (!ids.includes(String(s.id))) sh.appendRow([String(s.id), new Date(Number(s.ts)), name, reps]); // id dedupes retries
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}
