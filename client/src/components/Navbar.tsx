import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShieldAlert, Zap, Search, LayoutDashboard, ShieldCheck, Sparkles } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Price Drops', path: '/drops', icon: Zap, badge: 'LIVE', badgeColor: 'bg-emerald-500 text-white glow-emerald' },
    { name: 'Hot Deals', path: '/deals', icon: ShieldAlert, badge: 'HOT', badgeColor: 'bg-rose-500 text-white glow-rose', animate: true },
    { name: 'Explorer', path: '/explorer', icon: Search },
    { name: 'Admin', path: '/diagnostics', icon: ShieldCheck },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="glass-nav sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo & Brand Identity */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 bg-indigo-600 bg-linear-to-br from-indigo-600 via-violet-600 to-indigo-800 text-white rounded-xl flex items-center justify-center font-black text-base tracking-tighter shadow-md shadow-indigo-500/30 group-hover:scale-105 group-hover:shadow-indigo-500/50 transition-all duration-300">
                  DS
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white animate-pulse" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-2xl font-black tracking-tight text-slate-900 font-heading group-hover:text-indigo-600 transition-colors">
                    Deal<span className="gradient-text-primary">Sniper</span>
                  </span>
                  <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-200/60 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1 font-mono-val shadow-xs">
                    <Sparkles size={10} className="text-indigo-500" /> v4.0 PRO
                  </span>
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest -mt-1 hidden sm:block">
                  AI Discovery Engine
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1.5 bg-slate-100/70 p-1.5 rounded-2xl border border-slate-200/60 shadow-inner">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all duration-200 ${
                    active
                      ? 'bg-indigo-600 bg-linear-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25 font-extrabold scale-[1.02]'
                      : 'text-slate-600 hover:text-indigo-600 hover:bg-white/80'
                  }`}
                >
                  <link.icon size={16} className={active ? 'text-white' : 'text-slate-400 group-hover:text-indigo-600'} />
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
              className="inline-flex items-center justify-center p-2.5 rounded-xl text-slate-600 bg-slate-100 hover:text-indigo-600 hover:bg-slate-200/80 focus:outline-none transition-all"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden glass-panel border-t border-slate-200/80 p-4 shadow-2xl space-y-2 animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-black transition-all ${
                isActive(link.path)
                  ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-slate-700 hover:bg-slate-100'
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
