import React, { useState } from 'react';
import { db } from '../../firebase/firebase';
import { doc, writeBatch, serverTimestamp } from 'firebase/firestore';
import { readExcelFile, formatResidentKey } from '../../utils/excelParser';
import { FileSpreadsheet, Upload, CheckCircle2 } from 'lucide-react';

export default function ExcelUploader() {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const handleResidentUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setLoading(true);
    setMsg('명단 파싱 및 DB 업로드 중...');

    try {
      const rawData = await readExcelFile(file);
      let batch = writeBatch(db);
      let count = 0;

      for (const row of rawData) {
        const docId = formatResidentKey(row['동'], row['호']);
        if (!docId) continue;

        const docRef = doc(db, 'residents', docId);
        batch.set(docRef, {
          building: String(row['동']).replace(/[^0-9]/g, ''),
          unit: String(row['호']).replace(/[^0-9]/g, ''),
          residentName: String(row['이름'] || '').trim(),
          updatedAt: serverTimestamp()
        }, { merge: true });

        count++;
        if (count % 400 === 0) {
          await batch.commit();
          batch = writeBatch(db);
        }
      }
      await batch.commit();
      setMsg(`성공: 총 ${count}세대 동기화 완료!`);
    } catch (err) {
      setMsg('오류 발생: 엑셀 양식을 확인해 주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4 font-bold text-gray-800">
        <FileSpreadsheet className="text-emerald-600" />
        <span>관리자 데이터 연동 (입주민 엑셀)</span>
      </div>
      <label className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg cursor-pointer hover:bg-emerald-700">
        <Upload className="w-4 h-4" /> 엑셀 파일 선택
        <input type="file" accept=".xlsx, .xls" onChange={handleResidentUpload} disabled={loading} className="hidden" />
      </label>
      {msg && <p className="mt-3 text-sm text-emerald-700">{msg}</p>}
    </div>
  );
}