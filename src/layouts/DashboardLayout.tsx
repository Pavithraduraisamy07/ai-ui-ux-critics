import React from 'react';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, History, User } from 'lucide-react';

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-[#1E293B]">
      <Navbar />
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden sticky bottom-0 z-30 border-t border-[#E2E8F0] bg-white px-2 py-2 flex justify-around">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 p-2 text-xs font-bold ${
              isActive ? 'text-violet-600' : 'text-slate-400'
            }`
          }
        >
          <LayoutDashboard className="h-5 w-5" />
          <span>Dashboard</span>
        </NavLink>
        <NavLink
          to="/analysis"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 p-2 text-xs font-bold ${
              isActive ? 'text-violet-600' : 'text-slate-400'
            }`
          }
        >
          <PlusCircle className="h-5 w-5" />
          <span>New</span>
        </NavLink>
        <NavLink
          to="/history"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 p-2 text-xs font-bold ${
              isActive ? 'text-violet-600' : 'text-slate-400'
            }`
          }
        >
          <History className="h-5 w-5" />
          <span>History</span>
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 p-2 text-xs font-bold ${
              isActive ? 'text-violet-600' : 'text-slate-400'
            }`
          }
        >
          <User className="h-5 w-5" />
          <span>Profile</span>
        </NavLink>
      </div>
    </div>
  );
};

