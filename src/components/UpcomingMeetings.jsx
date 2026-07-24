import React from 'react';

export default function UpcomingMeetings({ meetings, onOpenAddMeeting, onOpenSectionEdit, onContextMenu }) {
  return (
    <div className="bg-white rounded-[12px] p-6 border border-[#E5E7EB] flex flex-col justify-between shadow-sm">
      <div>
        <div class="flex items-center justify-between mb-3">
          <span className="bg-[#E6EFEA] text-[#1E5641] border border-[#A3C1B0] px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-widest font-['Playfair_Display']">
            Google Calendar Synced
          </span>
          <button
            onClick={() => onOpenSectionEdit('upcoming-meetings')}
            className="p-1 text-[#6B7280] hover:text-[#1E5641] rounded hover:bg-[#E6EFEA] transition-colors"
            title="Section Options"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
          </button>
        </div>
        <h3 className="text-lg font-bold text-[#1A1A1A] font-['Georgia'] mb-3">
          Upcoming Meetings
        </h3>

        <div className="space-y-3 max-h-60 overflow-y-auto">
          {!meetings || meetings.length === 0 ? (
            <div className="p-6 text-center text-xs text-[#6B7280] italic">
              No upcoming meetings scheduled yet. Click "+ Add Meeting" or type "meeting on..." in the INPUT bar to populate.
            </div>
          ) : (
            meetings.map((m) => (
              <div
                key={m.id}
                onContextMenu={(e) => onContextMenu(e, { type: 'MEETING', meetingId: m.id })}
                className="flex items-start space-x-3 p-2.5 bg-[#F8F8F5] hover:bg-[#E6EFEA] rounded-xl border border-[#E5E7EB] transition-colors cursor-pointer"
              >
                <div className="w-18 shrink-0 bg-[#A3C1B0] text-[#1E5641] rounded-[10px] p-2 text-center flex flex-col items-center justify-center shadow-sm">
                  <span className="text-xs font-extrabold font-['Georgia'] leading-tight">{m.dateStr}</span>
                  <span className="text-[9px] font-sans font-bold border-t border-[#1E5641]/30 pt-0.5 mt-0.5 w-full">{m.timeStr}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-[#1A1A1A] font-['Georgia'] truncate">{m.theme}</h4>
                  <p className="text-[11px] text-[#6B7280] mt-0.5 truncate">Venue: {m.venue}</p>
                  <p className="text-[10px] text-[#6B7280] mt-0.5 font-mono truncate">PIC: {m.pic}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="pt-3 border-t border-[#E5E7EB] flex items-center justify-between text-xs mt-3">
        <button
          onClick={onOpenAddMeeting}
          className="text-[#1E5641] font-bold hover:underline"
        >
          + Add Meeting
        </button>
        <span className="text-[#6B7280] font-medium">Sync Calendar</span>
      </div>
    </div>
  );
}
