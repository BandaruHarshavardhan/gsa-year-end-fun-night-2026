/**
 * Google Apps Script — Paste this into Extensions > Apps Script in your Google Sheet.
 * Deploy as: Web app -> Execute as: Me -> Who has access: Anyone
 * Copy the Web App URL into VITE_REGISTRATION_WEBHOOK_URL in your .env / hosting settings.
 */
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp',
        'Full Name',
        'Country Code',
        'Mobile',
        'Email',
        'Ambassador Name',
        'Ambassador GID',
        'Event'
      ]);
    }

    var data = JSON.parse(e.postData.contents);
    sheet.appendRow([
      new Date(),
      data.fullName || '',
      data.countryCode || '',
      data.mobile || '',
      data.email || '',
      data.ambassadorName || '',
      data.ambassadorGid || '',
      data.eventTitle || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
