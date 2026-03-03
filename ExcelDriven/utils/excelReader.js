const xlsx = require('xlsx');
const path = require('path');

/**
 * Reads Excel file and returns JSON array of rows.
 * @param {string} filePath - Relative path to Excel file.
 * @param {string} sheetName - Sheet name to read.
 * @returns {Array<Object>} Parsed data.
 */
function readExcel(filePath, sheetName) {
    try {
        const absolutePath = path.resolve(filePath);
        const workbook = xlsx.readFile(absolutePath);
        const sheet = workbook.Sheets[sheetName];
        if (!sheet) throw new Error(`Sheet "${sheetName}" not found`);
        return xlsx.utils.sheet_to_json(sheet);
    } catch (err) {
        console.error(`Error reading Excel: ${err.message}`);
        return [];
    }
}

module.exports = { readExcel };