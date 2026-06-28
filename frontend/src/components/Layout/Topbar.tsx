import React from 'react';
import { Search, Bell, Menu, UserCircle } from 'lucide-react';
import { UserRole } from './Sidebar';

interface TopbarProps {
  role: UserRole;
}

export default function Topbar({ role }: TopbarProps) {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shrink-0 shadow-sm z-10 sticky top-0">
      
      {/* Mobile Menu Button - Visible only on small screens */}
      <div className="flex items-center gap-4 lg:hidden">
        <button className="text-slate-500 hover:text-slate-700 p-1">
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-semibold text-slate-800 capitalize">
          MPS ERP
        </h1>
      </div>

      <div className="hidden lg:flex items-center">
         <h1 className="text-xl font-semibold text-slate-800 capitalize">
          {role} Dashboard
        </h1>
      </div>

      {/* Right Side: Search & Profile */}
      <div className="flex items-center gap-3 sm:gap-6">
        
        {/* Search Bar */}
        <div className="hidden sm:flex relative group">
          <input 
            type="text" 
            placeholder="Search students, staff..." 
            className="w-64 pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 group-focus-within:text-blue-500" />
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-2">
          <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
          </button>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="text-right hidden md:block">
            <p className="text-sm font-semibold text-slate-700">Admin User</p>
            <p className="text-xs text-slate-500 capitalize">{role}</p>
          </div>
          <div className="w-9 h-9 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold cursor-pointer hover:ring-2 ring-blue-100 transition-all">
            <UserCircle className="w-6 h-6" />
          </div>
        </div>

      </div>
    </header>
  );
}
