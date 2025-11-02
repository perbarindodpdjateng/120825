/**
 * Google Apps Script untuk PENCARIAN DATA
 * Deploy sebagai Web App dengan akses "Anyone"
 * URL ini untuk: GAS_URL_GET
 */

function doGet(e) {
  const action = e.parameter.action;
  
  if (action === 'search') {
    const namaBpr = e.parameter.nama_bpr;
    return searchData(namaBpr);
  }
  
  return ContentService.createTextOutput(JSON.stringify({
    status: 'error',
    message: 'Invalid action'
  })).setMimeType(ContentService.MimeType.JSON);
}

function searchData(namaBpr) {
  try {
    // Ganti dengan ID Spreadsheet Anda
    const ss = SpreadsheetApp.openById('YOUR_SPREADSHEET_ID');
    const sheet = ss.getSheetByName('Sheet1'); // Sesuaikan nama sheet
    
    if (!sheet) {
      return ContentService.createTextOutput(JSON.stringify({
        found: false,
        message: 'Sheet tidak ditemukan'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    
    // Cari kolom "Nama BPR/S" (sesuaikan dengan nama kolom di spreadsheet Anda)
    const namaBprColIndex = headers.findIndex(h => 
      h.toString().toLowerCase().includes('nama') && 
      h.toString().toLowerCase().includes('bpr')
    );
    
    if (namaBprColIndex === -1) {
      return ContentService.createTextOutput(JSON.stringify({
        found: false,
        message: 'Kolom Nama BPR/S tidak ditemukan'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Cari data berdasarkan nama BPR (case insensitive, partial match)
    const searchTerm = namaBpr.toLowerCase().trim();
    
    for (let i = 1; i < data.length; i++) {
      const cellValue = data[i][namaBprColIndex].toString().toLowerCase();
      
      if (cellValue.includes(searchTerm)) {
        // Data ditemukan, buat object dengan semua field
        const rowData = {};
        headers.forEach((header, index) => {
          rowData[header] = data[i][index];
        });
        
        return ContentService.createTextOutput(JSON.stringify({
          found: true,
          row: i + 1, // Row index (1-based untuk spreadsheet)
          data: rowData
        })).setMimeType(ContentService.MimeType.JSON);
      }
    }
    
    // Tidak ditemukan
    return ContentService.createTextOutput(JSON.stringify({
      found: false,
      message: 'Data tidak ditemukan'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      found: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
