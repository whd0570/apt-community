import React, { useState } from 'react';
import { db } from '../../firebase/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { Search, Recycle } from 'lucide-react';
import DateConfirmModal from '../common/DateConfirmModal';

export default function RecyclingAuthTab() {
  const [building, setBuilding] = useState('');
  const [unit, setUnit] = useState('');
  const [resident, setResident] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    const docId = `${building.replace(/[^0-9]/g, '')}-${unit.replace(/[^0-9]/g, '')}`;
    const snap = await getDoc(doc(db, 'residents', docId));
    if (snap.exists()) setResident({ id: docId, ...snap.data() });
    else alert('등록되지 않은 동/호수입니다.');
  };

  const handleProvide = async (date) => {
    await updateDoc(doc(db, 'residents', resident.id), {
      'recyclingAuth.isProvided': true,
      'recyclingAuth.providedDate': date
    });
    setResident(prev => ({ ...prev, recyclingAuth: { isProvided: true, providedDate: date } }));
    setModalOpen(false);
  };

  const isProvided = resident?.recyclingAuth?.isProvided;

  return (
    <div className="space-y-6">
      <form onSubmit={handleSearch} className="flex gap-2 bg-white p-4 rounded-xl border">
        <input placeholder="동" value={building} onChange={e=>setBuilding(e.target.value)} className="border p-2 rounded w-1/3 outline-none" />
        <input placeholder="호수" value={unit} onChange={e=>setUnit(e.target.value)} className="border p-2 rounded w-1/3 outline-none" />
        <button type="submit" className="flex-1 bg-purple-600 text-white rounded font-bold">조회</button>
      </form>

      {resident && (
        <div className="bg-white p-6 rounded-xl border space-y-4">
          <h3 className="font-bold text-lg">{resident.building}동 {resident.unit}호</h3>
          <div className="p-4 rounded-lg bg-purple-50 text-purple-800 flex items-center gap-3">
            <Recycle className="w-8 h-8" />
            <div>
              <p className="font-semibold">분리수거 사진 인증 & 혜택 제공</p>
              <p className="text-sm">{isProvided ? `지급 완료 (${resident.recyclingAuth.providedDate})` : '미지급 상태입니다.'}</p>
            </div>
          </div>
          <button
            disabled={isProvided}
            onClick={() => setModalOpen(true)}
            className={`w-full py-3 rounded-lg font-bold text-white ${isProvided ? 'bg-gray-300' : 'bg-purple-600 hover:bg-purple-700'}`}
          >
            {isProvided ? '혜택 제공 완료됨' : '혜택 제공 완료 처리'}
          </button>
        </div>
      )}

      <DateConfirmModal 
        isOpen={modalOpen} 
        title="분리수거 혜택 제공 처리" 
        onClose={() => setModalOpen(false)} 
        onConfirm={handleProvide} 
      />
    </div>
  );
}