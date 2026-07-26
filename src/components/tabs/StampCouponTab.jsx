import React, { useState } from 'react';
import { db } from '../../firebase/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { Search, Stamp, CheckCircle } from 'lucide-react';
import DateConfirmModal from '../common/DateConfirmModal';

export default function StampCouponTab() {
  const [building, setBuilding] = useState('');
  const [unit, setUnit] = useState('');
  const [resident, setResident] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!building || !unit) return;
    const docId = `${building.replace(/[^0-9]/g, '')}-${unit.replace(/[^0-9]/g, '')}`;
    const snap = await getDoc(doc(db, 'residents', docId));

    if (snap.exists()) {
      setResident({ id: docId, ...snap.data() });
    } else {
      alert('등록되지 않은 동/호수입니다. 엑셀 등록을 먼저 진행해 주세요.');
      setResident(null);
    }
  };

  const handleUseReward = async (selectedDate) => {
    if (!resident) return;
    const ref = doc(db, 'residents', resident.id);
    await updateDoc(ref, {
      'stampCoupon.isRewardUsed': true,
      'stampCoupon.rewardUsedDate': selectedDate
    });

    setResident(prev => ({
      ...prev,
      stampCoupon: { ...prev?.stampCoupon, isRewardUsed: true, rewardUsedDate: selectedDate }
    }));
    setModalOpen(false);
    alert('쿠폰 사용 처리가 완료되었습니다.');
  };

  const stamps = resident?.stampCoupon?.stamps || [];
  const isUsed = resident?.stampCoupon?.isRewardUsed;

  return (
    <div className="space-y-6">
      {/* 동호수 검색 */}
      <form onSubmit={handleSearch} className="flex gap-2 bg-white p-4 rounded-xl border">
        <input 
          placeholder="동 (예: 101)" 
          value={building} 
          onChange={e=>setBuilding(e.target.value)} 
          className="border p-2 rounded w-1/3 outline-none" 
        />
        <input 
          placeholder="호수 (예: 1204)" 
          value={unit} 
          onChange={e=>setUnit(e.target.value)} 
          className="border p-2 rounded w-1/3 outline-none" 
        />
        <button type="submit" className="flex-1 bg-blue-600 text-white rounded font-bold flex items-center justify-center gap-1">
          <Search className="w-4 h-4" /> 조회
        </button>
      </form>

      {/* 도장 쿠폰 UI */}
      {resident && (
        <div className="bg-white p-6 rounded-xl border shadow-sm space-y-4">
          <h3 className="font-bold text-lg text-gray-800">{resident.building}동 {resident.unit}호 ({resident.residentName || '입주민'})</h3>
          
          <div className="grid grid-cols-5 gap-2">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className={`h-24 border-2 rounded-xl flex flex-col items-center justify-center p-1 ${
                stamps[i] ? 'border-amber-500 bg-amber-50' : 'border-dashed border-gray-300'
              }`}>
                {stamps[i] ? (
                  <>
                    <Stamp className="w-8 h-8 text-amber-600" />
                    <span className="text-[10px] text-amber-700 mt-1">{stamps[i].date}</span>
                  </>
                ) : (
                  <span className="text-xs text-gray-400">{i + 1}회</span>
                )}
              </div>
            ))}
          </div>

          <button
            disabled={stamps.length < 5 || isUsed}
            onClick={() => setModalOpen(true)}
            className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 ${
              isUsed 
                ? 'bg-gray-100 text-gray-400 border' 
                : stamps.length >= 5 
                ? 'bg-amber-500 text-white hover:bg-amber-600' 
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
          >
            <CheckCircle className="w-5 h-5" />
            {isUsed ? `사용 완료 (${resident.stampCoupon.rewardUsedDate})` : stamps.length >= 5 ? '쿠폰 사용 처리하기' : '스탬프 5개를 채워주세요'}
          </button>
        </div>
      )}

      <DateConfirmModal 
        isOpen={modalOpen} 
        title="쿠폰 사용 완료 처리" 
        description={`${resident?.building}동 ${resident?.unit}호의 텀블러 할인 쿠폰 사용을 확정합니다.`}
        onClose={() => setModalOpen(false)} 
        onConfirm={handleUseReward} 
      />
    </div>
  );
}