import React from 'react';
import './globals.css';

export const metadata = {
  title: 'AI Project Copilot - Enterprise Web Application',
  description: 'AI-Powered Project Orchestration & Multi-Modal RAG Knowledge Engine',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F8F8F5] text-[#1A1A1A] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
