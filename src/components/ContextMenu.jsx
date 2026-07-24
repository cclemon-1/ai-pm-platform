import React from 'react';

export default function ContextMenu({ position, onEdit, onDelete, onClose }) {
  if (!position) return null;

  return (
    <div
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
      className="fixed z-50 bg-white rounded-xl shadow-2xl border border-[#E5E7EB] py-1.5 text-sm font-semibold text-[#1A1A1A] w-48"
      onClick={(e) => e.stopPropagation()}
    >
      <div
        onClick={() => {
          onEdit();
          onClose();
        }}
        className="px-3 py-2 cursor-pointer flex items-center border-b border-[#E5E7EB] hover:bg-[#E6EFEA] hover:text-[#1E5641] transition-colors"
      >
        <svg className="w-4 h-4 mr-2 text-[#1E5641]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
        Edit Item
      </div>
      <div
        onClick={() => {
          onDelete();
          onClose();
        }}
        className="px-3 py-2 cursor-pointer flex items-center text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors"
      >
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
        Delete Item
      </div>
    </div>
  );
}
