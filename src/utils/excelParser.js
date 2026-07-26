import * as XLSX from 'xlsx';

export const readExcelFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: "" });
        resolve(jsonData);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = (error) => reject(error);
    reader.readAsArrayBuffer(file);
  });
};

export const formatResidentKey = (building, unit) => {
  const cleanBuilding = String(building).replace(/[^0-9]/g, '');
  const cleanUnit = String(unit).replace(/[^0-9]/g, '');
  if (!cleanBuilding || !cleanUnit) return null;
  return `${cleanBuilding}-${cleanUnit}`;
};