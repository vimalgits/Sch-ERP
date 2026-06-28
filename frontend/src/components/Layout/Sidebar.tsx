"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  CalendarDays, 
  IndianRupee, 
  Bell, 
  Settings,
  BookOpen
} from 'lucide-react';

export type UserRole = 'admin' | 'teacher' | 'parent';

interface SidebarProps {
  role: UserRole;
}

// Defining route configurations based on roles
const roleRoutes = {
  admin: [
    { name: 'Dashboard', path: '/dashboard/admin', icon: LayoutDashboard },
    { name: 'Students', path: '/dashboard/admin/students', icon: GraduationCap },
    { name: 'Staff', path: '/dashboard/admin/staff', icon: Users },
    { name: 'Finance & Fees', path: '/dashboard/admin/finance', icon: IndianRupee },
    { name: 'Timetable', path: '/dashboard/admin/timetable', icon: CalendarDays },
    { name: 'Notifications', path: '/dashboard/admin/notifications', icon: Bell },
  ],
  teacher: [
    { name: 'Dashboard', path: '/dashboard/teacher', icon: LayoutDashboard },
    { name: 'My Classes', path: '/dashboard/teacher/classes', icon: BookOpen },
    { name: 'Attendance', path: '/dashboard/teacher/attendance', icon: Users },
    { name: 'Exams & Grading', path: '/dashboard/teacher/exams', icon: GraduationCap },
    { name: 'Schedule', path: '/dashboard/teacher/schedule', icon: CalendarDays },
  ],
  parent: [
    { name: 'Dashboard', path: '/dashboard/parent', icon: LayoutDashboard },
    { name: 'Child Academic', path: '/dashboard/parent/academic', icon: BookOpen },
    { name: 'Fee Status', path: '/dashboard/parent/fees', icon: IndianRupee },
    { name: 'Attendance', path: '/dashboard/parent/attendance', icon: CalendarDays },
  ]
};

export default function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const links = roleRoutes[role] || roleRoutes.admin;

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen flex flex-col transition-all duration-300">
      {/* Logo Area */}
      <div className="p-6 border-b border-slate-700">
        <h2 className="text-2xl font-bold tracking-tight text-blue-400">MPS Ajmer</h2>
        <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">{role} Portal</p>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.path || pathname?.startsWith(link.path + '/');

          return (
            <Link 
              key={link.path} 
              href={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-blue-600 text-white font-medium shadow-md shadow-blue-900/20' 
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white transition-colors'}`} />
              <span>{link.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Area (Settings / Logout mock) */}
      <div className="p-4 border-t border-slate-700">
        <Link 
          href="/dashboard/settings"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
        >
          <Settings className="w-5 h-5 text-slate-400" />
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  );
}
