import React, { useState, useEffect } from 'react';
import { AlertCircle, X, Calendar } from 'lucide-react';

export default function DateConfirmModal({ isOpen, title, description, onClose, onConfirm }) {
  const [selectedDate, setSelectedDate] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSelectedDate(new Date().toISOString().split('T')[0]);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 space-y-4">
        <div className="flex justify-between items-center border-b pb-3">
          <div className="flex items-center gap-2 text-amber-600 font-bold">
            <AlertCircle className="w-5 h-5" />
            <span>{title}</span>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {description && <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded">{description}</p>}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
            <Calendar className="w-4 h-4" /> 적용 날짜 선택
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-amber-500 outline-none"
          />
        </div>

        <div className="flex gap-2 pt-2">
          <button onClick={onClose} className="flex-1 py-2 border rounded-lg text-gray-700 hover:bg-gray-50">
            취소
          </button>
          <button 
            onClick={() => onConfirm(selectedDate)} 
            className="flex-1 py-2 bg-amber-500 text-white rounded-lg font-bold hover:bg-amber-600"
          >
            확인 및 저장
          </button>
        </div>
      </div>
    </div>
  );
}