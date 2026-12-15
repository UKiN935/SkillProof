import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { DemoNoticeBanner } from '../common/DemoNoticeBanner';
import { X } from 'lucide-react';

export function AppShell({ children, pageTitle }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#090B10] text-[#F3F5F9] flex flex-col">
      {/* Top Demo Notice Banner */}
      <DemoNoticeBanner />

      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Sidebar */}
        <div className="hidden md:block shrink-0">
          <Sidebar />
        </div>

        {/* Mobile Sidebar Overlay Drawer */}
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div
              className="fixed inset-0 bg-black/70 backdrop-blur-xs"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <div className="relative w-64 bg-[#0D1017] z-10 shadow-2xl flex flex-col">
              <div className="p-3 flex justify-end border-b border-[#252C39]">
                <button
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-1.5 text-[#778397] hover:text-[#F3F5F9]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <Sidebar onToggleCollapse={() => setMobileSidebarOpen(false)} />
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          <Topbar
            pageTitle={pageTitle}
            onToggleMobileSidebar={() => setMobileSidebarOpen(true)}
          />
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto text-left">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
