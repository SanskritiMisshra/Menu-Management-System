import React, { useState, useEffect } from 'react';
import { Utensils, Tags, Gift, CheckCircle, TrendingUp, Plus, ArrowUpRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({ totalMenuItems: 0, availableDishes: 0, activeOffers: 0, totalCategories: 0 });
  const [recent, setRecent] = useState([]);
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/analytics/dashboard').then(r => {
      setStats(r.data.stats);
      setRecent(r.data.recentlyUpdated || []);
      setTrending(r.data.trendingCategories || []);
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const cards = [
    { title: 'Total Dishes', value: stats.totalMenuItems, icon: Utensils, color: 'blue', glow: 'bg-blue-500' },
    { title: 'Available Now', value: stats.availableDishes, icon: CheckCircle, color: 'green', glow: 'bg-green-500' },
    { title: 'Active Offers', value: stats.activeOffers, icon: Gift, color: 'purple', glow: 'bg-purple-500' },
    { title: 'Categories', value: stats.totalCategories, icon: Tags, color: 'amber', glow: 'bg-amber-500' },
  ];

  const quickActions = [
    { label: 'Add Dish', path: '/admin/menu-items', icon: Utensils },
    { label: 'Add Category', path: '/admin/categories', icon: Tags },
    { label: 'Create Offer', path: '/admin/offers', icon: Gift },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <span className="inline-block w-10 h-10 border-3 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
          <p className="text-sm text-slate-500 mt-1">Welcome back! Here's what's happening today.</p>
        </div>
        <button className="btn btn-primary btn-sm">
          <TrendingUp size={16} /> Generate Report
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((c, i) => (
          <div key={i} className="stat-card glass">
            <div className={`stat-glow ${c.glow}`} />
            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-400 mb-1">{c.title}</p>
                <h3 className="text-3xl font-bold text-white">{c.value}</h3>
              </div>
              <div className="w-11 h-11 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.06)] flex items-center justify-center text-blue-400">
                <c.icon size={22} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts + Recent */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Chart */}
        <div className="lg:col-span-2 glass p-6">
          <h3 className="text-base font-semibold text-white mb-5">Trending Categories</h3>
          <div style={{height: '280px'}}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trending} barSize={32}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: 'rgba(59,130,246,0.06)' }}
                  contentStyle={{ background: '#1E293B', border: '1px solid rgba(148,163,184,0.12)', borderRadius: '10px', fontSize: '13px' }} />
                <Bar dataKey="item_count" fill="url(#blueGrad)" radius={[6,6,0,0]} />
                <defs>
                  <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#1D4ED8" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass p-6 flex flex-col">
          <h3 className="text-base font-semibold text-white mb-5">Recent Updates</h3>
          <div className="flex-1 space-y-3">
            {recent.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-8">No recent activity</p>
            ) : recent.map(item => (
              <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-[rgba(59,130,246,0.04)] transition-colors">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0">
                  <Utensils size={17} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{item.name}</p>
                  <p className="text-xs text-slate-500">{new Date(item.updated_at).toLocaleDateString()}</p>
                </div>
                <span className="badge badge-info shrink-0">Updated</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass p-6">
        <h3 className="text-base font-semibold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {quickActions.map((a, i) => (
            <Link key={i} to={a.path}
              className="flex items-center gap-3 p-4 rounded-xl border border-[rgba(148,163,184,0.08)] hover:border-blue-500/20 hover:bg-blue-500/4 transition-all group no-underline">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500/15 transition-colors">
                <a.icon size={18} />
              </div>
              <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors flex-1">{a.label}</span>
              <ArrowUpRight size={16} className="text-slate-600 group-hover:text-blue-400 transition-colors" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
