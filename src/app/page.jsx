'use client';

import React, { useState } from 'react';
import Header from '../components/Header';
import DashboardGrid from '../components/DashboardGrid';
import DeadlinesSection from '../components/DeadlinesSection';
import UpcomingMeetings from '../components/UpcomingMeetings';
import MeetingSummary from '../components/MeetingSummary';
import TasksPool from '../components/TasksPool';
import AiAssistant from '../components/AiAssistant';
import ContextMenu from '../components/ContextMenu';

export default function Home() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [usersData, setUsersData] = useState([]);
  
  // Rule 1: Default state for unauthenticated user MUST be strictly null (LOGGED OUT)
  const [currentUser, setCurrentUser] = useState(null);
  const [currentActiveProject, setCurrentActiveProject] = useState(null);

  // Clean Slate State Initialization
  const [memberTasksData, setMemberTasksData] = useState([]);
  const [upcomingMeetingsData, setUpcomingMeetingsData] = useState([]);
  const [meetingSummariesData, setMeetingSummariesData] = useState([]);
  const [tasksPoolData, setTasksPoolData] = useState([]);
  const [isGlobalTasksCollapsed, setIsGlobalTasksCollapsed] = useState(false);

  // Modals & Context Menu State
  const [activeModal, setActiveModal] = useState(null); 
  const [contextMenuPos, setContextMenuPos] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleContextMenu = (e, targetObj) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenuPos({ x: e.clientX, y: e.clientY });
  };

  const handleCreateProjectBtnClick = () => {
    if (!currentUser) {
      showToast('Please sign in or create an account first!');
      setActiveModal('auth');
      return;
    }
    setActiveModal('create-project');
  };

  const handleEnterPinBtnClick = () => {
    if (!currentUser) {
      showToast('Please sign in or create an account first!');
      setActiveModal('auth');
      return;
    }
    setActiveModal('enter-pin');
  };

  const handleOpenProjectWorkspace = (projectId) => {
    if (!currentUser) return;
    const found = currentUser.projects.find((p) => p.id === projectId);
    if (found) {
      setCurrentActiveProject(found);
      setCurrentPage('workspace');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F8F5] text-[#1A1A1A]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-3 bg-slate-900 text-white px-5 py-3.5 rounded-xl shadow-2xl transition-all">
          <span className="w-2.5 h-2.5 rounded-full bg-[#A3C1B0]"></span>
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Right Click Floating Context Menu */}
      <ContextMenu
        position={contextMenuPos}
        onClose={() => setContextMenuPos(null)}
        onEdit={() => showToast('Opened edit modal via context menu')}
        onDelete={() => showToast('Deleted item via context menu')}
      />

      {/* Header Bar */}
      <Header
        currentUser={currentUser}
        onOpenAuthModal={() => setActiveModal('auth')}
        onLogout={() => {
          setCurrentUser(null);
          showToast('Logged out of workspace.');
        }}
      />

      {currentPage === 'landing' ? (
        <main className="max-w-4xl w-full mx-auto px-6 py-10 text-center flex-1 flex flex-col justify-center">
          <span className="font-['Playfair_Display'] text-sm font-bold uppercase tracking-widest text-[#1E5641] mb-3 block">
            AI-Powered Project Orchestration
          </span>

          <h1 className="text-5xl sm:text-6xl font-bold text-[#1A1A1A] font-['Georgia'] tracking-tight mb-5">
            AI Project Copilot
          </h1>

          <p className="text-lg text-[#6B7280] font-sans max-w-2xl mx-auto mb-10 leading-relaxed">
            Connect raw project documents, automate deadline alerts, schedule meeting syncs, and review AI-proposed diffs with zero modulo-bias 7-character PIN security.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto w-full mb-10">
            <button
              onClick={handleCreateProjectBtnClick}
              className="w-full sm:w-auto px-7 py-4 bg-[#1E5641] hover:bg-[#164332] text-white text-base font-semibold rounded-xl shadow-md flex items-center justify-center transition-colors"
            >
              + Create Project
            </button>

            <button
              onClick={handleEnterPinBtnClick}
              className="w-full sm:w-auto px-7 py-4 border-2 border-[#A3C1B0] text-[#1E5641] hover:bg-[#E6EFEA] text-base font-semibold rounded-xl flex items-center justify-center transition-colors"
            >
              Enter Project PIN
            </button>
          </div>

          {/* Rule 3: MY DASHBOARD is strictly hidden when unauthenticated */}
          {currentUser && (
            <div className="text-left w-full">
              <div className="border-b border-[#E5E7EB] w-full my-6"></div>

              <div className="flex items-center justify-between mb-6">
                <span className="font-['Playfair_Display'] text-sm font-bold uppercase tracking-widest text-[#1E5641]">
                  MY DASHBOARD
                </span>
                <span className="text-sm font-semibold text-[#6B7280]">
                  {currentUser?.projects?.length || 0} Active Workspaces
                </span>
              </div>

              <DashboardGrid
                projects={currentUser?.projects || []}
                onOpenProject={handleOpenProjectWorkspace}
                onCreateProjectBtnClick={handleCreateProjectBtnClick}
              />
            </div>
          )}
        </main>
      ) : (
        /* Workspace View */
        <main className="max-w-7xl w-full mx-auto px-6 py-6 space-y-6 flex-1">
          <div className="bg-white rounded-[12px] p-4 border border-[#E5E7EB] shadow-sm flex items-center justify-between">
            <button
              onClick={() => setCurrentPage('landing')}
              className="p-2.5 rounded-xl bg-[#E6EFEA] hover:bg-[#A3C1B0]/40 text-[#1E5641] font-bold text-xs transition-colors flex items-center"
            >
              ← Back to My Dashboard
            </button>
            <div className="flex items-center space-x-3">
              <h2 className="text-xl font-bold text-[#1A1A1A] font-['Georgia']">
                {currentActiveProject?.title}
              </h2>
              <span className="bg-[#FCEBD9] text-[#8F4D0E] border border-[#F9D4B0] px-3 py-1 rounded-full text-xs font-bold font-['Playfair_Display'] uppercase tracking-widest">
                PIN: {currentActiveProject?.pinCode}
              </span>
            </div>
          </div>

          {/* Top Operations Split-Screen */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 border-2 border-[#F9D4B0] bg-white rounded-[12px] p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#1A1A1A] font-['Georgia'] mb-3">
                Review & Accept Changes
              </h3>
              <div className="p-6 text-center text-xs text-[#6B7280] italic">
                No pending diff cards. Upload documents or paste OCR screenshots to test routing engine.
              </div>
            </div>

            <div className="lg:col-span-6">
              <DeadlinesSection
                members={memberTasksData}
                isCollapsed={isGlobalTasksCollapsed}
                onToggleCollapse={() => setIsGlobalTasksCollapsed(!isGlobalTasksCollapsed)}
                onOpenAddMember={() => setActiveModal('add-member')}
                onOpenAddTask={() => setActiveModal('add-task')}
                onToggleTaskStatus={(mId, tId) => showToast('Updated task status')}
                onContextMenu={handleContextMenu}
              />
            </div>
          </div>

          {/* Middle Tier */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <UpcomingMeetings
              meetings={upcomingMeetingsData}
              onOpenAddMeeting={() => setActiveModal('add-meeting')}
              onOpenSectionEdit={() => setActiveModal('edit-section')}
              onContextMenu={handleContextMenu}
            />
            <MeetingSummary
              summaries={meetingSummariesData}
              onOpenAddSummary={() => setActiveModal('add-summary')}
              onOpenSectionEdit={() => setActiveModal('edit-section')}
              onContextMenu={handleContextMenu}
            />
            <TasksPool
              tasks={tasksPoolData}
              onOpenAddTask={() => setActiveModal('add-task')}
              onTogglePoolDone={() => showToast('Updated pool task')}
              onContextMenu={handleContextMenu}
            />
          </div>

          {/* AI Assistant */}
          <AiAssistant
            currentActiveProject={currentActiveProject}
            memberTasksData={memberTasksData}
            onShowToast={showToast}
          />
        </main>
      )}
    </div>
  );
}
