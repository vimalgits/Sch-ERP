"use client"
import React from 'react';
import { Users, GraduationCap, IndianRupee, Clock, Bell, ChevronRight } from 'lucide-react';
import { stats, notifications } from '@/utils/mockData';

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Overview</h2>
        <p className="text-slate-500">Welcome back! Here's what's happening today at MPS Ajmer.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value={stats.totalStudents.toLocaleString()}
          icon={<GraduationCap className="text-blue-600" />}
          bgColor="bg-blue-100"
          trend="+5%"
        />
        <StatCard
          title="Total Staff"
          value={stats.totalStaff.toString()}
          icon={<Users className="text-emerald-600" />}
          bgColor="bg-emerald-100"
          trend="+2"
        />
        <StatCard
          title="Revenue (Q2)"
          value={`₹${(stats.totalRevenue / 100000).toFixed(1)}L`}
          icon={<IndianRupee className="text-purple-600" />}
          bgColor="bg-purple-100"
          trend="+12%"
        />
        <StatCard
          title="Avg Attendance"
          value={`${stats.averageAttendance}%`}
          icon={<Clock className="text-amber-600" />}
          bgColor="bg-amber-100"
          trend="-1%"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mock Chart Area */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-lg text-slate-800">Fee Collection vs Expenses</h3>
            <select className="text-sm bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-blue-500">
              <option>This Year</option>
              <option>Last Year</option>
            </select>
          </div>
          {/* Dummy visual for chart */}
          <div className="w-full h-72 flex items-end justify-between gap-2 border-b border-l border-slate-200 p-4 relative bg-slate-50/50 rounded-xl">
            {/* Y axis mock labels */}
            <div className="absolute left-[-40px] flex flex-col justify-between h-full text-xs text-slate-400 py-4">
              <span>50L</span>
              <span>25L</span>
              <span>0</span>
            </div>
            {/* Mock bars */}
            {[40, 65, 80, 45, 90, 75, 50, 85].map((height, i) => (
              <div key={i} className="w-12 md:w-16 flex gap-1 items-end h-full group cursor-pointer">
                <div
                  className="w-1/2 bg-blue-500 rounded-t-md hover:bg-blue-600 transition-colors relative"
                  style={{ height: `${height}%` }}
                >
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded shadow-lg transition-opacity">
                    ₹{height}k
                  </div>
                </div>
                <div
                  className="w-1/2 bg-slate-300 rounded-t-md hover:bg-slate-400 transition-colors"
                  style={{ height: `${height - 15}%` }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Notifications / Announcements */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-lg text-slate-800">Recent Updates</h3>
            <button className="text-sm text-blue-600 font-medium hover:underline">View All</button>
          </div>
          <div className="flex-1 space-y-4">
            {notifications.slice(0, 4).map((note) => (
              <div key={note.id} className="flex gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors group cursor-pointer">
                <div className="mt-1">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                    <Bell size={16} />
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                    {note.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{note.message}</p>
                  <span className="text-[10px] text-slate-400 mt-2 block">{note.date}</span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 flex items-center justify-center gap-2 text-sm text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors border border-slate-200">
            Check Inbox <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

// Reusable Stat Card Component
function StatCard({ title, value, icon, bgColor, trend }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
        </div>
        <div className={`p-3 rounded-full ${bgColor}`}>
          {icon}
        </div>
      </div>
      <div className="mt-4 flex items-center text-sm">
        <span className={`font-medium ${trend.startsWith('+') ? 'text-emerald-600' : 'text-red-500'}`}>
          {trend}
        </span>
        <span className="text-slate-400 ml-2">vs last month</span>
      </div>
    </div>
  );
}
