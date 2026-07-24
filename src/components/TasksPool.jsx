import React from 'react';

export default function TasksPool({ tasks, onOpenAddTask, onTogglePoolDone, onContextMenu }) {
  return (
    <div className="bg-white rounded-[12px] p-6 border border-[#E5E7EB] flex flex-col justify-between shadow-sm">
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold text-[#1A1A1A] font-['Georgia']">
            Upcoming Tasks Pool
          </h3>
        </div>

        <div className="overflow-x-auto max-h-60 overflow-y-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-[#F8F8F5] text-[#6B7280] font-['Playfair_Display'] font-bold text-[10px] uppercase tracking-widest sticky top-0">
              <tr>
                <th className="py-2.5 px-2 w-6">Done</th>
                <th className="py-2.5 px-2">Task</th>
                <th className="py-2.5 px-2">Details</th>
                <th className="py-2.5 px-2">Date</th>
                <th className="py-2.5 px-2">PIC</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {!tasks || tasks.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-6 text-center text-xs text-[#6B7280] italic">
                    No unassigned tasks in pool. Click "+ Add Task" to create one.
                  </td>
                </tr>
              ) : (
                tasks.map((item) => {
                  const isDone = item.status === 'Done';
                  return (
                    <tr
                      key={item.id}
                      onContextMenu={(e) => onContextMenu(e, { type: 'POOL_TASK', poolTaskId: item.id })}
                      className={`hover:bg-slate-100/80 cursor-pointer ${
                        isDone ? 'bg-slate-100/60 text-[#6B7280]' : ''
                      }`}
                    >
                      <td className="py-2.5 px-2">
                        <input
                          type="checkbox"
                          checked={isDone}
                          onChange={() => onTogglePoolDone(item.id)}
                          className="w-4 h-4 text-[#1E5641] rounded border-slate-300 focus:ring-[#1E5641] cursor-pointer"
                        />
                      </td>
                      <td className={`py-2.5 px-2 font-semibold text-xs ${isDone ? 'line-through text-[#6B7280]' : 'text-[#1A1A1A]'}`}>
                        {item.name}
                      </td>
                      <td className="py-2.5 px-2 text-[#6B7280] text-xs">
                        {item.details}
                      </td>
                      <td className="py-2.5 px-2 text-[#6B7280] font-mono text-xs">
                        {item.date}
                      </td>
                      <td className="py-2.5 px-2">
                        <span className="bg-[#E6EFEA] text-[#1E5641] border border-[#A3C1B0] px-1.5 py-0.5 rounded text-[9px] font-bold font-['Playfair_Display'] uppercase tracking-widest">
                          {item.pic}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="pt-3 border-t border-[#E5E7EB] text-xs text-[#6B7280] flex justify-between items-center mt-3">
        <span className="text-[10px] italic">Right-click row to Edit/Delete</span>
        <button
          onClick={() => onOpenAddTask(null, true)}
          className="text-[#1E5641] font-bold hover:underline"
        >
          + Add Task
        </button>
      </div>
    </div>
  );
}
