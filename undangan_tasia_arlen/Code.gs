const SPREADSHEET_ID = "19_ySxHIng5pJNQ4eEqadRE6yM_JTbSF7yDNdoBer-5M";
const SHEET_NAME = "RSVP";

function getSheet_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet || sheet.getLastRow() === 0) {
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      sheet = spreadsheet.getSheetByName(SHEET_NAME);
      if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(["Waktu kirim", "Nama", "Konfirmasi", "Jumlah tamu", "Ucapan"]);
        sheet.setFrozenRows(1);
      }
    } finally {
      lock.releaseLock();
    }
  }
  return sheet;
}

function doGet(e) {
  const action = e && e.parameter ? e.parameter.action : "";
  if (action === "list") {
    const sheet = getSheet_();
    const lastRow = sheet.getLastRow();
    const rowCount = Math.min(100, Math.max(0, lastRow - 1));
    const rows = rowCount
      ? sheet.getRange(lastRow - rowCount + 1, 1, rowCount, 5).getValues()
      : [];
    const messages = rows.map(row => ({
      timestamp: row[0] instanceof Date ? row[0].toISOString() : String(row[0]),
      name: String(row[1] || ""),
      attendance: String(row[2] || ""),
      guests: Number(row[3] || 1),
      message: String(row[4] || "")
    })).filter(item => item.message);
    return json_({ success: true, messages });
  }
  return json_({ success: true, message: "RSVP endpoint aktif." });
}

function doPost(e) {
  try {
    const p = e && e.parameter ? e.parameter : {};
    const name = String(p.name || "").trim().slice(0, 80);
    const attendance = String(p.attendance || "").trim();
    const guests = Number(p.guests || 1);
    const message = String(p.message || "").trim().slice(0, 500);

    if (!name) return json_({ success: false, message: "Nama wajib diisi." });
    if (!["Hadir", "Berhalangan hadir"].includes(attendance)) {
      return json_({ success: false, message: "Konfirmasi kehadiran tidak valid." });
    }
    if (!Number.isInteger(guests) || guests < 1 || guests > 10) {
      return json_({ success: false, message: "Jumlah tamu harus berupa bilangan bulat 1 sampai 10." });
    }
    if (!message) return json_({ success: false, message: "Ucapan dan doa wajib diisi." });

    const sheet = getSheet_();
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      sheet.appendRow([new Date(), sheetText_(name), attendance, guests, sheetText_(message)]);
    } finally {
      lock.releaseLock();
    }
    return json_({ success: true, message: "Data berhasil disimpan." });
  } catch (error) {
    console.error("Gagal menyimpan RSVP.", error);
    return json_({ success: false, message: "RSVP tidak dapat disimpan saat ini. Silakan coba kembali." });
  }
}

function sheetText_(value) {
  return /^[\s\u0000-\u001f]*[=+\-@]/.test(value) ? "'" + value : value;
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
