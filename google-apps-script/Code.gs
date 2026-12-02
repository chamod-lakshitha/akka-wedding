const RSVP_SHEET_NAME = 'RSVPs';
const RSVP_HEADERS = ['Submitted at', 'Invitee link name', 'Guest name', 'Response', 'Guest count', 'Note'];

function doGet() {
  return HtmlService.createHtmlOutput('The wedding RSVP sheet receiver is ready.');
}

function doPost(event) {
  const fields = event && event.parameter ? event.parameter : {};
  const token = String(fields.token || '').slice(0, 100);

  if (!token) return rsvpReply_({ ok: false, token: '' });

  // Quietly ignore automated form submissions that fill the hidden honeypot.
  if (String(fields.website || '').trim()) return rsvpReply_({ ok: true, token: token });

  const name = rsvpText_(fields.name, 120);
  const inviteeName = rsvpText_(fields.inviteeName, 120);
  const attendance = 'Regretfully declines';
  const message = rsvpText_(fields.message, 1000);

  if (!name) {
    return rsvpReply_({ ok: false, token: token });
  }

  const lock = LockService.getScriptLock();
  let hasLock = false;
  try {
    lock.waitLock(10000);
    hasLock = true;

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    if (!spreadsheet) throw new Error('Bind this script to the RSVP spreadsheet.');

    let sheet = spreadsheet.getSheetByName(RSVP_SHEET_NAME);
    if (!sheet) sheet = spreadsheet.insertSheet(RSVP_SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(RSVP_HEADERS);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, RSVP_HEADERS.length).setFontWeight('bold');
    }

    sheet.appendRow([
      new Date(),
      rsvpCell_(inviteeName),
      rsvpCell_(name),
      attendance,
      '',
      rsvpCell_(message),
    ]);
    return rsvpReply_({ ok: true, token: token });
  } catch (error) {
    console.error(error && error.message ? error.message : error);
    return rsvpReply_({ ok: false, token: token });
  } finally {
    if (hasLock) lock.releaseLock();
  }
}

function rsvpText_(value, maxLength) {
  return String(value || '')
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .trim()
    .slice(0, maxLength);
}

function rsvpCell_(value) {
  // Keep guest-entered text literal in Sheets instead of treating it as a formula.
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function rsvpReply_(result) {
  const safeJson = JSON.stringify(result).replace(/</g, '\\u003c');
  const html = '<!doctype html><html><body><script>window.top.postMessage(' + safeJson + ', "*");</script></body></html>';
  return HtmlService.createHtmlOutput(html)
    .setTitle('RSVP received')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
