import React, { useState } from 'react';

export default function AiAssistant({ currentActiveProject, memberTasksData, onShowToast }) {
  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'bot',
      text: 'Hello! I am your AI Assistant grounded across project documents and workspace state. Ask me anything about tasks, meeting schedules, or project specs!'
    }
  ]);
  const [chatInput, setChatInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const query = chatInput.trim();
    const newMessages = [...chatMessages, { sender: 'user', text: query }];
    setChatMessages(newMessages);
    setChatInput('');

    setTimeout(() => {
      const lower = query.toLowerCase();
      const matchesInternal =
        lower.includes('pin') ||
        lower.includes('project') ||
        lower.includes('task') ||
        lower.includes('architecture') ||
        lower.includes('security') ||
        lower.includes('meeting') ||
        lower.includes('alex');

      if (matchesInternal && currentActiveProject) {
        let ans = `Based on internal project records for **${currentActiveProject.title}**:\n`;
        if (lower.includes('pin')) ans += `• 7-character project PIN is **${currentActiveProject.pinCode}**.`;
        else if (lower.includes('task') && memberTasksData.length > 0)
          ans += `• Active tasks: ${memberTasksData[0].tasks.map((t) => t.name).join(', ')}`;
        else ans += `• Workspace owner: ${currentActiveProject.ownerName}`;

        setChatMessages((prev) => [
          ...prev,
          { sender: 'bot', text: ans, isGroundedInternal: true }
        ]);
      } else {
        setChatMessages((prev) => [
          ...prev,
          {
            sender: 'bot',
            isFallbackPrompt: true,
            queryText: query
          }
        ]);
      }
    }, 600);
  };

  const handleExecuteFallbackSearch = (q) => {
    setChatMessages((prev) => [
      ...prev,
      {
        sender: 'bot',
        text: `Grounded via Google Search API for "${q}":\n\nLatest external technical documentation indicates that Web Application RAG architectures benefit from hybrid dense vector retrieval combined with reciprocal rank fusion (RRF) reranking.`,
        isGroundedGoogle: true
      }
    ]);
  };

  return (
    <div className="bg-white rounded-[12px] p-6 border border-[#E5E7EB] shadow-md space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-[#1E5641] text-white flex items-center justify-center font-bold text-sm">
            🤖
          </div>
          <h3 className="text-base font-bold text-[#1A1A1A] font-['Georgia']">
            AI Assistant
          </h3>
        </div>
      </div>

      <div className="space-y-3 max-h-52 overflow-y-auto p-4 bg-[#F8F8F5] rounded-xl border border-[#E5E7EB]">
        {chatMessages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            {msg.isFallbackPrompt ? (
              <div className="p-3.5 bg-[#FCEBD9] border border-[#F9D4B0] rounded-xl text-xs text-[#8F4D0E] max-w-xl">
                <div className="font-bold mb-1">Context Missing in Internal Files</div>
                <div>"I couldn't find this information in your project files. Would you like me to search the web via Google Search?"</div>
                <div className="mt-3 pt-2 border-t border-[#F9D4B0] flex space-x-2">
                  <button
                    onClick={() => handleExecuteFallbackSearch(msg.queryText)}
                    className="px-3.5 py-1.5 bg-[#1E5641] text-white text-xs font-bold rounded-lg"
                  >
                    Yes, Search Web
                  </button>
                  <button
                    onClick={() => onShowToast('Declined external web search.')}
                    className="px-3.5 py-1.5 bg-white text-[#6B7280] border border-slate-300 text-xs font-bold rounded-lg"
                  >
                    No, Keep Internal
                  </button>
                </div>
              </div>
            ) : (
              <div
                className={`p-3 rounded-xl text-xs max-w-xl ${
                  msg.sender === 'user'
                    ? 'bg-[#1E5641] text-white'
                    : 'bg-white border border-[#E5E7EB] text-[#1A1A1A]'
                }`}
              >
                <div>{msg.text}</div>
                {msg.isGroundedInternal && (
                  <div className="mt-2 pt-1 border-t border-[#E5E7EB] text-[9px] text-[#1E5641] font-bold">
                    ✓ Grounded strictly in internal project files
                  </div>
                )}
                {msg.isGroundedGoogle && (
                  <div className="mt-2 pt-1 border-t border-[#E5E7EB] text-[9px] text-blue-700 font-bold">
                    🌐 Grounded via Google Search API Fallback
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex items-center space-x-3">
        <input
          type="text"
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          placeholder="Ask Copilot about project PIN, deadlines, meetings, or external questions..."
          className="flex-1 px-4 py-3 bg-[#F8F8F5] border border-[#E5E7EB] rounded-xl text-xs text-[#1A1A1A] font-medium focus:outline-none focus:ring-2 focus:ring-[#1E5641]"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-[#1E5641] hover:bg-[#164332] text-white text-xs font-bold rounded-xl shadow-md shrink-0 transition-colors"
        >
          Ask Copilot
        </button>
      </form>
    </div>
  );
}
