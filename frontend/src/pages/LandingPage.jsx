import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ChefHat, Brain, BarChart3, Shield, Sparkles, ArrowRight, 
  Utensils, TrendingUp, Zap, Lock, Menu, X 
} from 'lucide-react';

const LandingPage = () => {
  const [mobileMenu, setMobileMenu] = React.useState(false);

  const features = [
    { icon: <Utensils size={24} />, title: 'Smart Menu Management', desc: 'Organize your entire menu with categories, cuisines, pricing and availability controls.' },
    { icon: <Brain size={24} />, title: 'AI Recommendations', desc: 'Weather, festival and time-based smart suggestions powered by configurable AI rules.' },
    { icon: <BarChart3 size={24} />, title: 'Real-Time Analytics', desc: 'Live dashboard with trending dishes, popular categories, and actionable business insights.' },
    { icon: <Shield size={24} />, title: 'Enterprise Security', desc: 'JWT authentication, role-based access, audit logging, and complete activity tracking.' },
    { icon: <Zap size={24} />, title: 'Dynamic Pricing', desc: 'Half/full pricing, festival discounts, and special offer management all in one place.' },
    { icon: <TrendingUp size={24} />, title: 'Audit Trail', desc: 'Enterprise-grade logging with IP tracking, user actions, and complete operation history.' },
  ];

  const stats = [
    { value: '99.9%', label: 'Uptime SLA' },
    { value: '50ms', label: 'Avg Response' },
    { value: '256-bit', label: 'Encryption' },
    { value: '24/7', label: 'Monitoring' },
  ];

  return (
    <div className="min-h-screen bg-[#0F172A] relative overflow-hidden">
      <div className="hero-gradient" />

      {/* ── Navbar ──────────────────────────────────────── */}
      <nav className="relative z-30 flex items-center justify-between px-6 lg:px-12 py-5 max-w-7xl mx-auto">
        <Link to="/" className="flex items-center gap-3 no-underline">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/25">
            <ChefHat size={22} className="text-white" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">Restaurant<span className="text-blue-400">AI</span></span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-slate-400 hover:text-white transition-colors no-underline">Features</a>
          <a href="#stats" className="text-sm font-medium text-slate-400 hover:text-white transition-colors no-underline">Platform</a>
          <Link to="/user/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors no-underline">Sign In</Link>
          <Link to="/user/signup" className="btn btn-primary btn-sm">Get Started <ArrowRight size={14} /></Link>
        </div>

        <button onClick={() => setMobileMenu(!mobileMenu)} className="md:hidden text-slate-300 bg-transparent border-none cursor-pointer">
          {mobileMenu ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {mobileMenu && (
        <div className="md:hidden glass mx-4 p-4 mb-4 relative z-30 flex flex-col gap-3">
          <a href="#features" className="nav-link">Features</a>
          <Link to="/user/login" className="nav-link">Sign In</Link>
          <Link to="/user/signup" className="btn btn-primary btn-block btn-sm">Get Started</Link>
        </div>
      )}

      {/* ── Hero Section ───────────────────────────────── */}
      <section className="relative z-10 text-center px-6 pt-16 pb-24 max-w-5xl mx-auto">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-6">
            <Sparkles size={14} /> AI-Powered Platform
          </span>
        </div>

        <h1 className="animate-fade-up delay-100 text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight mb-6">
          Intelligent Menu<br />
          <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">Management System</span>
        </h1>

        <p className="animate-fade-up delay-200 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Enterprise-grade restaurant management powered by AI recommendations, 
          real-time analytics, and intelligent automation.
        </p>

        <div className="animate-fade-up delay-300 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/admin/login" className="btn btn-primary btn-lg no-underline">
            Admin Dashboard <ArrowRight size={18} />
          </Link>
          <Link to="/user/signup" className="btn btn-ghost btn-lg no-underline">
            Create Account
          </Link>
        </div>
      </section>

      {/* ── Stats ──────────────────────────────────────── */}
      <section id="stats" className="relative z-10 max-w-5xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="glass text-center py-6 px-4 animate-fade-up" style={{animationDelay: `${0.1*i}s`, opacity:0}}>
              <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">{s.value}</div>
              <div className="text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ───────────────────────────────────── */}
      <section id="features" className="relative z-10 max-w-6xl mx-auto px-6 pb-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Everything You Need</h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">A complete suite of tools to manage your restaurant menu with intelligence and precision.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className="glass p-7 group hover:border-blue-500/30 transition-all duration-300 cursor-default animate-fade-up" style={{animationDelay: `${0.08*i}s`, opacity:0}}>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-5 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-500/10 transition-all duration-300">
                {f.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────── */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 pb-20">
        <div className="glass p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/15 rounded-full blur-[100px] -top-48" />
          <h2 className="relative text-3xl md:text-4xl font-bold text-white mb-4">Ready to Transform Your Menu?</h2>
          <p className="relative text-slate-400 mb-8 max-w-lg mx-auto">Join the next generation of intelligent restaurant management.</p>
          <div className="relative flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admin/login" className="btn btn-primary btn-lg no-underline">Admin Panel <ArrowRight size={18} /></Link>
            <Link to="/user/signup" className="btn btn-ghost btn-lg no-underline">User Sign Up</Link>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────── */}
      <footer className="relative z-10 border-t border-[rgba(148,163,184,0.08)] py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <ChefHat size={18} className="text-blue-400" />
            <span>© 2026 RestaurantAI. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <span className="hover:text-slate-300 cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-slate-300 cursor-pointer transition-colors">Terms</span>
            <span className="hover:text-slate-300 cursor-pointer transition-colors">Contact</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
