import React from 'react';

export default function Header({ currentUser, onOpenAuthModal, onLogout }) {
  return (
    <header className="max-w-7xl w-full mx-auto px-6 py-6 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="w-11 h-11 rounded-xl bg-[#1E5641] text-white flex items-center justify-center font-bold text-2xl shadow-sm">
          ⚡
        </div>
        <div>
          <span className="font-['Playfair_Display'] text-[10px] font-bold uppercase tracking-widest text-[#1E5641] block">
            Enterprise RAG Suite
          </span>
          <h1 className="text-xl font-bold text-[#1A1A1A] font-['Georgia']">
            AI Project Copilot
          </h1>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        {!currentUser ? (
          <>
            <button
              onClick={() => onOpenAuthModal('LOGIN')}
              className="px-5 py-2.5 border-2 border-[#A3C1B0] text-[#1E5641] font-semibold text-xs rounded-xl hover:bg-[#E6EFEA] transition-colors"
            >
              Sign In
            </button>
            <button
              onClick={() => onOpenAuthModal('SIGNUP')}
              className="px-6 py-2.5 bg-[#1E5641] hover:bg-[#164332] text-white font-semibold text-xs rounded-xl shadow-sm transition-colors"
            >
              Create Account
            </button>
          </>
        ) : (
          <div className="flex items-center space-x-3">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256"
              alt="User Avatar"
              className="w-9 h-9 rounded-full object-cover ring-2 ring-[#A3C1B0]"
            />
            <div>
              <span className="text-xs font-bold text-[#1A1A1A] block leading-tight">
                {currentUser.name}
              </span>
              <span className="text-[10px] text-[#6B7280] font-mono block">
                {currentUser.email}
              </span>
            </div>
            <span className="bg-[#E6EFEA] text-[#1E5641] border border-[#A3C1B0] px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest">
              Workspace Active
            </span>
            <button
              onClick={onLogout}
              className="p-1.5 text-slate-400 hover:text-red-600 text-xs font-bold ml-2 transition-colors"
              title="Log Out"
            >
              Log Out 🚪
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
