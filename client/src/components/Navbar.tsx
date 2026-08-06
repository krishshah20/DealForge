import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShieldAlert, Zap, Search, LayoutDashboard, ShieldCheck, Sparkles, Activity } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Price Drops', path: '/drops', icon: Zap, badge: 'LIVE', badgeColor: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 glow-emerald' },
    { name: 'Hot Deals', path: '/deals', icon: ShieldAlert, badge: 'HOT', badgeColor: 'bg-rose-500/20 text-rose-400 border border-rose-500/30 glow-rose', animate: true },
    { name: 'Explorer', path: '/explorer', icon: Search },
    { name: 'Admin Suite', path: '/diagnostics', icon: ShieldCheck },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="glass-nav sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo & Brand Identity */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-3.5 group">
              <div className="relative">
                <div className="w-11 h-11 bg-gradient-to-br from-indigo-500 via-purple-600 to-indigo-800 text-white rounded-2xl flex items-center justify-center font-black text-lg tracking-tighter shadow-lg shadow-indigo-500/30 group-hover:scale-105 group-hover:shadow-indigo-500/50 transition-all duration-300 border border-indigo-400/30">
                  DS
                </div>
                <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-slate-900 animate-pulse" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-black tracking-tight text-white font-heading">
                    Deal<span className="gradient-text-primary">Sniper</span>
                  </span>
                  <span className="px-2.5 py-0.5 bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1 font-mono-val shadow-xs">
                    <Sparkles size={10} className="text-amber-400" /> v4.0 PRO
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest -mt-0.5">
                  <Activity size={10} className="text-emerald-400" />
                  <span>AI Discovery Engine</span>
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-2 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800/80 shadow-inner backdrop-blur-md">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30 glow-primary scale-[1.02] border border-indigo-400/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <link.icon size={16} className={active ? 'text-white' : 'text-slate-400 group-hover:text-indigo-400'} />
                  <span className="tracking-wide">{link.name}</span>
                  {link.badge && (
                    <span className={`${link.badgeColor} text-[9px] font-black px-2 py-0.5 rounded-full font-mono-val ${link.animate ? 'animate-pulse' : ''}`}>
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile menu trigger button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2.5 rounded-xl text-slate-300 bg-slate-800 hover:text-white hover:bg-slate-700 focus:outline-none transition-all border border-slate-700"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden glass-panel border-t border-slate-800 p-4 shadow-2xl space-y-2 animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-black transition-all ${
                isActive(link.path)
                  ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <link.icon size={18} />
                <span>{link.name}</span>
              </div>
              {link.badge && (
                <span className={`${link.badgeColor} text-[10px] font-black px-2 py-0.5 rounded-full font-mono-val ${link.animate ? 'animate-pulse' : ''}`}>
                  {link.badge}
                </span>
              )}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

