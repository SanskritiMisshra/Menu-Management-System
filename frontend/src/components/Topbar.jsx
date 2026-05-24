import React from 'react';
import { Bell, Search } from 'lucide-react';
import useAuthStore from '../store/authStore';

const Topbar = () => {
  const user = useAuthStore(s => s.user);

  return (
    <div className="topbar">
      {/* Search */}
      <div className="relative">
        <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input type="text" placeholder="Search anything…" 
          className="bg-[rgba(15,23,42,0.5)] border border-[rgba(148,163,184,0.1)] rounded-lg pl-10 pr-4 py-2 text-sm text-slate-300 placeholder-slate-500 outline-none focus:border-blue-500/40 w-72 transition-colors" />
      </div>

      {/* Right side */}
      <div className="flex items-center gap-5">
        <button className="relative text-slate-400 hover:text-white transition-colors bg-transparent border-none cursor-pointer p-1">
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-blue-500 rounded-full ring-2 ring-[#0F172A]" />
        </button>

        <div className="w-px h-6 bg-[rgba(148,163,184,0.1)]" />

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-sm font-bold shadow-md shadow-blue-500/20">
            {user?.name?.charAt(0) || 'A'}
          </div>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold text-white leading-tight">{user?.name || 'Admin'}</div>
            <div className="text-xs text-slate-500">{user?.role || 'Administrator'}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
