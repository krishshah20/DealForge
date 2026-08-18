import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Explorer from './pages/Explorer';
import Deals from './pages/Deals';
import PriceDrops from './pages/PriceDrops';
import Diagnostics from './pages/Diagnostics';
import { Zap, ShieldCheck } from 'lucide-react';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col relative overflow-x-hidden selection:bg-indigo-600 selection:text-white">
        {/* Ambient subtle luminous background glows */}
        <div className="fixed top-0 left-1/4 w-[700px] h-[700px] bg-indigo-200/25 rounded-full blur-[140px] pointer-events-none z-0" />
        <div className="fixed bottom-0 right-1/4 w-[700px] h-[700px] bg-purple-200/25 rounded-full blur-[140px] pointer-events-none z-0" />
        <div className="fixed top-1/2 right-10 w-[500px] h-[500px] bg-emerald-100/30 rounded-full blur-[120px] pointer-events-none z-0" />
        
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />

          {/* Main Content */}
          <main className="flex-1 w-full max-w-[1700px] mx-auto p-4 sm:p-6 lg:p-10">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/drops" element={<PriceDrops />} />
              <Route path="/deals" element={<Deals />} />
              <Route path="/explorer" element={<Explorer />} />
              <Route path="/diagnostics" element={<Diagnostics />} />
            </Routes>
          </main>
          
          {/* Elegant Glassmorphic Footer */}
          <footer className="py-10 border-t border-slate-200/80 bg-white/70 backdrop-blur-xl mt-auto">
              <div className="max-w-[1700px] mx-auto px-6 sm:px-10 flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="flex items-center gap-3">
                      <img 
                        src="/logo.svg" 
                        alt="DealSniper Logo" 
                        className="w-10 h-10 rounded-xl shadow-md shadow-indigo-500/20 object-contain"
                      />
                      <div>
                        <span className="font-black text-xl tracking-tight text-slate-900 font-heading">
                          Deal<span className="gradient-text-primary">Sniper</span>
                        </span>
                        <span className="bg-indigo-50 text-indigo-700 border border-indigo-200/80 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider ml-2 font-mono-val">
                          v4.0 PRO
                        </span>
                      </div>
                  </div>
                  
                  <div className="flex items-center gap-6 text-xs text-slate-600 font-mono-val font-bold">
                    <span className="flex items-center gap-1.5"><Zap size={14} className="text-amber-500" /> REAL-TIME SCORING ENGINE</span>
                    <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-emerald-600" /> VERIFIED RETAIL FEEDS</span>
                  </div>

                  <p className="text-slate-500 text-xs font-bold font-mono-val uppercase tracking-widest">
                    © 2026 DealSniper Intelligence Platform. All rights reserved.
                  </p>
              </div>
          </footer>
        </div>
      </div>
    </Router>
  );
}

export default App;
