import React from 'react';
import Sidebar, { UserRole } from './Sidebar';
import Topbar from './Topbar';
import Footer from './Footer';

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: UserRole;
}

export default function DashboardLayout({ children, role }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar Navigation */}
      <Sidebar role={role} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Modern Top Navbar */}
        <Topbar role={role} />

        {/* Scrollable Page Content */}
        <div className="flex-1 overflow-auto flex flex-col pt-8">
          <div className="px-4 lg:px-8 max-w-7xl mx-auto w-full flex-1 mb-10">
            {children}
          </div>
          
          {/* Footer */}
          <Footer />
        </div>
      </main>
    </div>
  );
}
