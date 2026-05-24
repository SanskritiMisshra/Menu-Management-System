import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Tags, Coffee, Utensils, Gift, BrainCircuit, ShieldAlert, LogOut, ChefHat } from 'lucide-react';
import useAuthStore from '../store/authStore';

const navItems = [
  { path: '/admin', name: 'Dashboard', icon: LayoutDashboard, end: true },
  { path: '/admin/categories', name: 'Categories', icon: Tags },
  { path: '/admin/cuisines', name: 'Cuisines', icon: Coffee },
  { path: '/admin/menu-items', name: 'Menu Items', icon: Utensils },
  { path: '/admin/offers', name: 'Offers', icon: Gift },
  { path: '/admin/ai-rules', name: 'AI Rules', icon: BrainCircuit },
  { path: '/admin/audit-logs', name: 'Audit Logs', icon: ShieldAlert },
];

const Sidebar = () => {
  const logout = useAuthStore(s => s.logout);
  const navigate = useNavigate();

  return (
    <div className="sidebar">
      {/* Brand */}
      <div className="flex items-center gap-3 px-6 h-16 border-b border-[rgba(148,163,184,0.08)] shrink-0">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-md shadow-blue-500/20">
          <ChefHat size={18} className="text-white" />
        </div>
        <span className="text-lg font-bold text-white tracking-tight">Restaurant<span className="text-blue-400">AI</span></span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 space-y-0.5">
        {navItems.map(item => (
          <NavLink key={item.path} to={item.path} end={item.end}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <item.icon size={19} />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-[rgba(148,163,184,0.08)] shrink-0">
        <button onClick={() => { logout(); navigate('/'); }}
          className="nav-link w-full text-red-400 hover:text-red-300 hover:bg-red-500/8 cursor-pointer border-none bg-transparent font-[inherit]">
          <LogOut size={19} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
