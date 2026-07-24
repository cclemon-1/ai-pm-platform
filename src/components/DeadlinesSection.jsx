import React from 'react';

export default function DeadlinesSection({
  members,
  isCollapsed,
  onToggleCollapse,
  onOpenAddMember,
  onOpenAddTask,
  onToggleTaskStatus,
  onContextMenu
}) {
  const calcDaysLeft = (dateStr) => {
    const today = new Date('2026-07-24');
    const target = new Date(dateStr);
    if (isNaN(target.getTime())) return 10;
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="bg-white rounded-[12px] p-6 border border-[#E5E7EB] shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-[#1A1A1A] font-['Georgia']">
          Deadlines
        </h3>
        <button
          onClick={onToggleCollapse}
          className="p-1.5 rounded-lg border border-[#E5E7EB] hover:bg-slate-100 text-xs font-bold text-[#6B7280]"
        >
          {isCollapsed ? '▲ Expand All' : '▼ Toggle All'}
        </button>
      </div>

      <div className="space-y-3">
        {!members || members.length === 0 ? (
          <div className="p-6 text-center text-xs text-[#6B7280] italic">
            No team members added yet. Click "+ Add Member" or type "Janice need to submit..." in the INPUT bar to populate tasks.
          </div>
        ) : (
          members.map((member) => {
            const sortedTasks = [...member.tasks].sort((a, b) => {
              if (a.status === 'Done' && b.status !== 'Done') return 1;
              if (a.status !== 'Done' && b.status === 'Done') return -1;
              return calcDaysLeft(a.deadlineDate) - calcDaysLeft(b.deadlineDate);
            });

            return (
              <div
                key={member.memberId}
                className="bg-[#F8F8F5] rounded-xl border border-[#E5E7EB] overflow-hidden"
                onContextMenu={(e) => onContextMenu(e, { type: 'MEMBER', memberId: member.memberId })}
              >
                <div className="px-4 py-2.5 bg-white border-b border-[#E5E7EB] flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-[#1A1A1A] font-['Georgia']">
                      {member.memberName}
                    </h4>
                    <span className="text-xs text-[#6B7280] font-mono">
                      Gmail: {member.gmail}
                    </span>
                  </div>
                  <button
                    onClick={() => onOpenAddTask(member.memberId, false)}
                    className="text-xs font-bold text-[#1E5641] hover:underline"
                  >
                    + Add Task
                  </button>
                </div>

                {!isCollapsed && (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-sans">
                      <thead className="bg-slate-50 text-[#6B7280] font-['Playfair_Display'] font-bold text-[9px] uppercase tracking-widest">
                        <tr>
                          <th className="py-2 px-3 w-8">Done</th>
                          <th className="py-2 px-3">Task Name</th>
                          <th className="py-2 px-3">Date</th>
                          <th className="py-2 px-3">Countdown</th>
                          <th className="py-2 px-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E7EB]">
                        {sortedTasks.length === 0 ? (
                          <tr>
                            <td colSpan="5" className="py-3 px-4 text-center text-slate-400 italic">
                              No tasks assigned
                            </td>
                          </tr>
                        ) : (
                          sortedTasks.map((task) => {
                            const daysLeft = calcDaysLeft(task.deadlineDate);
                            const isDone = task.status === 'Done';
                            const computedUrgent = daysLeft >= 0 && daysLeft <= 3 && !isDone;
                            const displayStatus = isDone ? 'Done' : computedUrgent ? 'Urgent' : task.status;

                            return (
                              <tr
                                key={task.id}
                                onContextMenu={(e) =>
                                  onContextMenu(e, {
                                    type: 'TASK',
                                    memberId: member.memberId,
                                    taskId: task.id
                                  })
                                }
                                className={`hover:bg-slate-100/80 cursor-pointer ${
                                  isDone ? 'bg-slate-100/60 text-[#6B7280]' : ''
                                }`}
                              >
                                <td className="py-2 px-3">
                                  <input
                                    type="checkbox"
                                    checked={isDone}
                                    onChange={() => onToggleTaskStatus(member.memberId, task.id)}
                                    className="w-4 h-4 text-[#1E5641] rounded border-slate-300 focus:ring-[#1E5641] cursor-pointer"
                                  />
                                </td>
                                <td className={`py-2 px-3 font-medium ${isDone ? 'line-through text-[#6B7280]' : 'text-[#1A1A1A]'}`}>
                                  {task.name}
                                </td>
                                <td className="py-2 px-3 text-[#6B7280] font-mono text-xs">
                                  {task.date}
                                </td>
                                <td className="py-2 px-3 font-bold">
                                  {isDone ? (
                                    <span className="text-slate-400">Completed</span>
                                  ) : daysLeft < 0 ? (
                                    <span className="text-red-600">Overdue by {Math.abs(daysLeft)}d</span>
                                  ) : (
                                    `${daysLeft} Days Left`
                                  )}
                                </td>
                                <td className="py-2 px-3">
                                  {isDone ? (
                                    <span className="px-2 py-0.5 rounded text-[8px] bg-slate-200 text-slate-700 font-bold">
                                      Done
                                    </span>
                                  ) : displayStatus === 'Urgent' ? (
                                    <span className="bg-[#FCEBD9] text-[#8F4D0E] border border-[#F9D4B0] px-2 py-0.5 rounded text-[8px] font-bold font-['Playfair_Display'] uppercase tracking-widest">
                                      Urgent
                                    </span>
                                  ) : displayStatus === 'Overdue' ? (
                                    <span className="px-2 py-0.5 rounded text-[8px] bg-red-100 text-red-700 font-bold">
                                      Overdue
                                    </span>
                                  ) : (
                                    <span className="bg-[#E6EFEA] text-[#1E5641] border border-[#A3C1B0] px-2 py-0.5 rounded text-[8px] font-bold font-['Playfair_Display'] uppercase tracking-widest">
                                      {displayStatus}
                                    </span>
                                  )}
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      <div className="pt-4 border-t border-[#E5E7EB] flex items-center justify-between text-sm mt-3">
        <button
          onClick={onOpenAddMember}
          className="text-[#1E5641] font-bold hover:underline"
        >
          + Add Member (Gmail API Link)
        </button>
        <span className="text-xs text-[#6B7280] italic">
          Right-click any row/member to Edit or Delete
        </span>
      </div>
    </div>
  );
}
