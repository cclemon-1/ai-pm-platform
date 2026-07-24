import React from 'react';

export default function DashboardGrid({ projects, onOpenProject, onCreateProjectBtnClick }) {
  if (!projects || projects.length === 0) {
    return (
      <div className="bg-white rounded-[12px] border border-dashed border-[#A3C1B0]/60 p-14 text-center shadow-sm">
        <div className="w-14 h-14 rounded-full bg-[#E6EFEA] text-[#1E5641] mx-auto flex items-center justify-center mb-4 text-2xl font-bold">
          📁
        </div>
        <h3 className="text-xl font-bold text-[#1A1A1A] font-['Georgia'] mb-2">
          No Active Projects Yet
        </h3>
        <p className="text-sm text-[#6B7280] max-w-md mx-auto mb-6">
          Create a new project or enter a 7-character PIN above to connect your workspace and get started.
        </p>
        <button
          onClick={onCreateProjectBtnClick}
          className="px-6 py-3 bg-[#1E5641] hover:bg-[#164332] text-white text-sm font-bold rounded-xl shadow-sm inline-flex items-center transition-colors"
        >
          + Create Your First Project
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((p) => (
        <div
          key={p.id}
          onClick={() => onOpenProject(p.id)}
          className="bg-white rounded-[12px] border border-[#E5E7EB] p-6 cursor-pointer flex flex-col justify-between group hover:shadow-lg transition-all"
        >
          <div>
            <div className="flex items-start justify-between gap-3 mb-2">
              <h4 className="text-lg font-bold text-[#1A1A1A] font-['Georgia'] group-hover:text-[#1E5641] transition-colors">
                {p.title}
              </h4>
              <span
                className={`shrink-0 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest ${
                  p.role === 'OWNER'
                    ? 'bg-[#FCEBD9] text-[#8F4D0E] border border-[#F9D4B0]'
                    : 'bg-[#E6EFEA] text-[#1E5641] border border-[#A3C1B0]'
                }`}
              >
                {p.role === 'OWNER' ? 'Project Owner' : 'Member'}
              </span>
            </div>
            <p className="text-sm text-[#6B7280] font-sans leading-relaxed mb-4 line-clamp-2">
              {p.description}
            </p>
          </div>

          <div className="pt-3 border-t border-[#E5E7EB] flex items-center justify-between">
            <span className="bg-[#FCEBD9] text-[#8F4D0E] border border-[#F9D4B0] px-3 py-1 rounded-full text-xs font-bold font-['Playfair_Display'] uppercase tracking-widest">
              PIN: {p.pinCode}
            </span>
            <span className="text-sm font-bold text-[#1E5641] group-hover:translate-x-0.5 transition-transform">
              Open Workspace &rarr;
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
