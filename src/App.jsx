import React, { useState } from 'react';
import ExcelUploader from './components/admin/ExcelUploader';
import StampCouponTab from './components/tabs/StampCouponTab';
import ContainerRefillTab from './components/tabs/ContainerRefillTab';
import RecyclingAuthTab from './components/tabs/RecyclingAuthTab';

export default function App() {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <header className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-gray-800">🏢 아파트 주민 커뮤니티 이벤트</h1>
          <p className="text-sm text-gray-500">주민 혜택 제공 및 스탬프 관리 시스템</p>
        </header>

        {/* 엑셀 관리자 영역 */}
        <ExcelUploader />

        {/* 메인 탭 메누 */}
        <div className="flex border-b border-gray-200 bg-white rounded-t-xl overflow-hidden">
          <button 
            onClick={() => setActiveTab(1)} 
            className={`flex-1 py-3 text-sm font-bold border-b-2 ${activeTab === 1 ? 'border-amber-500 text-amber-600 bg-amber-50/50' : 'border-transparent text-gray-500'}`}
          >
            1. 텀블러 스탬프
          </button>
          <button 
            onClick={() => setActiveTab(2)} 
            className={`flex-1 py-3 text-sm font-bold border-b-2 ${activeTab === 2 ? 'border-emerald-500 text-emerald-600 bg-emerald-50/50' : 'border-transparent text-gray-500'}`}
          >
            2. 용기 리필
          </button>
          <button 
            onClick={() => setActiveTab(3)} 
            className={`flex-1 py-3 text-sm font-bold border-b-2 ${activeTab === 3 ? 'border-purple-500 text-purple-600 bg-purple-50/50' : 'border-transparent text-gray-500'}`}
          >
            3. 분리수거 인증
          </button>
        </div>

        {/* 탭 본문 */}
        <div>
          {activeTab === 1 && <StampCouponTab />}
          {activeTab === 2 && <ContainerRefillTab />}
          {activeTab === 3 && <RecyclingAuthTab />}
        </div>
      </div>
    </div>
  );
}