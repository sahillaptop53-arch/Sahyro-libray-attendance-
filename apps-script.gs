// Library Attendance — SahyroTech (open source)
// Setup: Google Sheet kholo > Extensions > Apps Script > ye poora code paste karo,
// phir Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone.
// Jo /exec URL mile, use index.html me SCRIPT_URL ki jagah daal do.
// Har mahine ki alag spreadsheet khud banegi: "Library Attendance — Month Year".
// Timezone Asia/Kolkata hai; apne hisaab se badal sakte ho.

var HEADERS = ['Naam', 'Batch', 'Seat', 'IN Time', 'OUT Time', 'Date'];

function doGet(e) { return handle_(e); }
function doPost(e) { return handle_(e); }

function handle_(e) {
  var p = (e && e.parameter) || {};
  var result;
  try {
    result = process_(p);
  } catch (err) {
    result = { ok: false, message: String(err) };
  }
  var json = JSON.stringify(result);
  if (p.callback) {
    return ContentService.createTextOutput(p.callback + '(' + json + ')')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}

function process_(p) {
  var action = String(p.action || '').toLowerCase();
  if (action === 'ping') return { ok: true, message: 'Connected' };

  var name = String(p.name || '').trim();
  var batch = String(p.batch || '').trim();
  var seat = String(p.seat || '').trim();
  if (!name || !batch || !seat) return { ok: false, message: 'Naam, batch aur seat teeno zaroori hain.' };
  if (action !== 'in' && action !== 'out' && action !== 'status') {
    return { ok: false, message: 'Galat action.' };
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = todaySheet_();
    var rows = sheet.getDataRange().getValues();
    var openRow = -1;
    for (var i = 1; i < rows.length; i++) {
      if (same_(rows[i][0], name) && same_(rows[i][1], batch) &&
          String(rows[i][2]).trim() === seat && rows[i][3] && !rows[i][4]) {
        openRow = i + 1; // sheet row number
      }
    }
    var now = new Date();
    var timeStr = Utilities.formatDate(now, 'Asia/Kolkata', 'hh:mm a');
    var dateStr = Utilities.formatDate(now, 'Asia/Kolkata', 'yyyy-MM-dd');

    if (action === 'status') {
      return { ok: true, open: openRow > 0 };
    }
    if (action === 'in') {
      if (openRow > 0) return { ok: false, message: 'Tumhari IN attendance pehle se lagi hai. Jaate waqt OUT karo.' };
      sheet.appendRow([name, batch, seat, timeStr, '', dateStr]);
      return { ok: true, type: 'IN', time: timeStr, message: 'IN attendance lag gayi' };
    }
    // OUT
    if (openRow < 0) return { ok: false, message: 'Aaj ki IN attendance nahi mili. Pehle IN karo.' };
    sheet.getRange(openRow, 5).setValue(timeStr);
    return { ok: true, type: 'OUT', time: timeStr, message: 'OUT attendance lag gayi' };
  } finally {
    lock.releaseLock();
  }
}

function monthSpreadsheet_() {
  var now = new Date();
  var monthKey = Utilities.formatDate(now, 'Asia/Kolkata', 'yyyy-MM');
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('sheet_' + monthKey);
  if (id) {
    try { return SpreadsheetApp.openById(id); } catch (err) { /* nayi banegi */ }
  }
  var monthName = Utilities.formatDate(now, 'Asia/Kolkata', 'MMMM yyyy');
  var ss = SpreadsheetApp.create('Library Attendance — ' + monthName);
  ss.setSpreadsheetTimeZone('Asia/Kolkata');
  props.setProperty('sheet_' + monthKey, ss.getId());
  return ss;
}

function todaySheet_() {
  var ss = monthSpreadsheet_();
  var title = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd');
  var sheet = ss.getSheetByName(title);
  if (!sheet) {
    sheet = ss.insertSheet(title);
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length)
      .setFontWeight('bold').setBackground('#0066ff').setFontColor('#ffffff');
    sheet.setFrozenRows(1);
    sheet.setColumnWidths(1, HEADERS.length, 140);
  }
  return sheet;
}

function same_(a, b) {
  return String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase();
}
