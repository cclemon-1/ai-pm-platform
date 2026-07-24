import React from 'react';

export default function MeetingSummary({ summaries, onOpenAddSummary, onOpenSectionEdit, onContextMenu }) {
  return (
    <div className="bg-white rounded-[12px] p-6 border border-[#E5E7EB] flex flex-col justify-between shadow-sm">
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="bg-[#FCEBD9] text-[#8F4D0E] border border-[#F9D4B0] px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-widest font-['Playfair_Display']">
            AI Summary
          </span>
          <button
            onClick={() => onOpenSectionEdit('meeting-summary')}
            className="p-1 text-[#6B7280] hover:text-[#1E5641] rounded hover:bg-[#E6EFEA] transition-colors"
            title="Section Options"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
          </button>
        </div>
        <h3 className="text-lg font-bold text-[#1A1A1A] font-['Georgia'] mb-3">
          Meeting Summary
        </h3>

        <div className="space-y-3 max-h-60 overflow-y-auto">
          {!summaries || summaries.length === 0 ? (
            <div className="p-6 text-center text-xs text-[#6B7280] italic">
              No meeting summaries recorded yet. Click "+ Add Summary" to populate notes.
            </div>
          ) : (
            summaries.map((s) => (
              <div
                key={s.id}
                onContextMenu={(e) => onContextMenu(e, { type: 'SUMMARY', summaryId: s.id })}
                className="flex items-start space-x-3 p-2.5 bg-[#F8F8F5] hover:bg-[#FCEBD9]/60 rounded-xl border border-[#E5E7EB] transition-colors cursor-pointer"
              >
                <div className="w-16 shrink-0 bg-[#FCEBD9] text-[#8F4D0E] rounded-[10px] p-2 text-center flex flex-col items-center justify-center border border-[#F9D4B0]">
                  <span class="text-xs font-extrabold font-['Georgia'] leading-none">{s.dateStr}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-[#1A1A1A] font-['Georgia'] truncate">{s.title}</h4>
                  <ul className="text-[11px] text-[#6B7280] mt-0.5 space-y-0.5 list-disc list-inside">
                    {s.bullets.map((b, i) => (
                      <li key={i} className="truncate">{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="pt-3 border-t border-[#E5E7EB] text-xs text-[#6B7280] flex justify-between items-center mt-3">
        <button
          onClick={onOpenAddSummary}
          className="text-[#1E5641] font-bold hover:underline"
        >
          + Add Summary
        </button>
        <span className="text-[#6B7280] font-medium">View Notes</span>
      </div>
    </div>
  );
}
