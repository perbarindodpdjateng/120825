/**
 * Google Apps Script untuk UPDATE DATA
 * Deploy sebagai Web App dengan akses "Anyone"
 * URL ini untuk: form action (POST)
 * 
 * Script ini akan update kolom CS (RegisUlang) dan CT (Operator)
 */

function doPost(e) {
  try {
    // Ganti dengan ID Spreadsheet Anda
    const ss = SpreadsheetApp.openById('YOUR_SPREADSHEET_ID');
    const sheet = ss.getSheetByName('Sheet1'); // Sesuaikan nama sheet
    
    if (!sheet) {
      return ContentService.createTextOutput(JSON.stringify({
        status: 'error',
        message: 'Sheet tidak ditemukan'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Ambil parameter dari form
    const rowIndex = parseInt(e.parameter.rowIndex);
    const regisUlang = e.parameter.RegisUlang; // "DONE"
    const operator = e.parameter.Operator; // "01", "02", dst
    
    if (!rowIndex || isNaN(rowIndex)) {
      return ContentService.createTextOutput(JSON.stringify({
        status: 'error',
        message: 'Row index tidak valid'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Kolom CS = kolom ke-71 (C=3, S=19, CS = 3*26 + 19 = 97)
    // Kolom CT = kolom ke-72 (C=3, T=20, CT = 3*26 + 20 = 98)
    const colCS = 71; // Kolom CS (RegisUlang)
    const colCT = 72; // Kolom CT (Operator)
    
    // Update kolom CS dengan "DONE"
    sheet.getRange(rowIndex, colCS).setValue(regisUlang);
    
    // Update kolom CT dengan Operator yang dipilih
    sheet.getRange(rowIndex, colCT).setValue(operator);
    
    // Tambahkan timestamp di kolom CU (opsional)
    const colCU = 73;
    sheet.getRange(rowIndex, colCU).setValue(new Date());
    
    // Redirect ke halaman sukses atau kembali ke form
    const htmlOutput = HtmlService.createHtmlOutput(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Sukses</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            text-align: center;
            padding: 50px;
            background: #f0f8ff;
          }
          .success-box {
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.2);
            max-width: 500px;
            margin: 0 auto;
          }
          h1 { color: #28a745; }
          button {
            background: #0275d8;
            color: white;
            border: none;
            padding: 12px 30px;
            border-radius: 5px;
            font-size: 16px;
            cursor: pointer;
            margin-top: 20px;
          }
          button:hover { background: #025aa5; }
        </style>
      </head>
      <body>
        <div class="success-box">
          <h1>✓ BERHASIL!</h1>
          <p>Data registrasi ulang telah tersimpan.</p>
          <p><strong>Operator:</strong> ${operator}</p>
          <p><strong>Status:</strong> ${regisUlang}</p>
          <button onclick="window.location.href=window.location.href">Kembali ke Form</button>
        </div>
      </body>
      </html>
    `);
    
    return htmlOutput;
    
  } catch (error) {
    const htmlError = HtmlService.createHtmlOutput(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Error</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            text-align: center;
            padding: 50px;
            background: #fff5f5;
          }
          .error-box {
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.2);
            max-width: 500px;
            margin: 0 auto;
          }
          h1 { color: #dc3545; }
          button {
            background: #0275d8;
            color: white;
            border: none;
            padding: 12px 30px;
            border-radius: 5px;
            font-size: 16px;
            cursor: pointer;
            margin-top: 20px;
          }
          button:hover { background: #025aa5; }
        </style>
      </head>
      <body>
        <div class="error-box">
          <h1>✗ ERROR</h1>
          <p>Terjadi kesalahan saat menyimpan data.</p>
          <p><small>${error.toString()}</small></p>
          <button onclick="history.back()">Kembali</button>
        </div>
      </body>
      </html>
    `);
    
    return htmlError;
  }
}

// Fungsi untuk testing (opsional)
function testUpdate() {
  const testData = {
    parameter: {
      rowIndex: '2',
      RegisUlang: 'DONE',
      Operator: '01'
    }
  };
  
  const result = doPost(testData);
  Logger.log(result);
}
