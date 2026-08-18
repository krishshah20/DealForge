import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShieldAlert, Zap, Search, LayoutDashboard, ShieldCheck, Sparkles, Activity } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Price Drops', path: '/drops', icon: Zap, badge: 'LIVE', badgeColor: 'bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-xs' },
    { name: 'Hot Deals', path: '/deals', icon: ShieldAlert, badge: 'HOT', badgeColor: 'bg-rose-50 text-rose-700 border border-rose-200 shadow-xs', animate: true },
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
                <img 
                  src="/logo.svg" 
                  alt="DealSniper Logo" 
                  className="w-11 h-11 rounded-2xl shadow-md shadow-indigo-500/20 group-hover:scale-105 group-hover:shadow-indigo-500/30 transition-all duration-300 object-contain"
                />
                <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white animate-pulse" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-black tracking-tight text-slate-900 font-heading">
                    Deal<span className="gradient-text-primary">Sniper</span>
                  </span>
                  <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-200/80 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1 font-mono-val shadow-xs">
                    <Sparkles size={10} className="text-amber-500" /> v4.0 PRO
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest -mt-0.5">
                  <Activity size={10} className="text-emerald-600" />
                  <span>AI Discovery Engine</span>
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1.5 bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200/80 shadow-inner backdrop-blur-md">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-2 transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-indigo-600 via-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/25 scale-[1.02]'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
                  }`}
                >
                  <link.icon size={16} className={active ? 'text-white' : 'text-slate-500 group-hover:text-indigo-600'} />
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
              className="inline-flex items-center justify-center p-2.5 rounded-xl text-slate-700 bg-slate-100 hover:text-slate-900 hover:bg-slate-200 focus:outline-none transition-all border border-slate-200"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden glass-panel border-t border-slate-200 p-4 shadow-xl space-y-2 animate-in slide-in-from-top duration-200 bg-white/95">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-black transition-all ${
                isActive(link.path)
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/20'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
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
