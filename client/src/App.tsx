import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Explorer from './pages/Explorer';
import Deals from './pages/Deals';
import PriceDrops from './pages/PriceDrops';
import Diagnostics from './pages/Diagnostics';
import { Target, Zap, ShieldCheck } from 'lucide-react';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col relative overflow-x-hidden selection:bg-indigo-500 selection:text-white">
        {/* Ambient background glow objects */}
        <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none z-0" />
        <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none z-0" />
        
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
          
          {/* Glassmorphic Footer */}
          <footer className="py-12 border-t border-slate-800/80 bg-slate-900/60 backdrop-blur-xl mt-auto">
              <div className="max-w-[1700px] mx-auto px-6 sm:px-10 flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="flex items-center gap-3">
                      <div className="bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 text-white p-2 rounded-xl shadow-lg glow-primary">
                          <Target size={20} />
                      </div>
                      <div>
                        <span className="font-black text-xl tracking-tighter text-white font-heading">
                          DEAL<span className="gradient-text">SNIPER</span>
                        </span>
                        <span className="bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider ml-2 font-mono-val">
                          v4.0 PRO
                        </span>
                      </div>
                  </div>
                  
                  <div className="flex items-center gap-6 text-xs text-slate-400 font-mono-val font-bold">
                    <span className="flex items-center gap-1.5"><Zap size={14} className="text-amber-400" /> REAL-TIME SCORING ENGINE</span>
                    <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-emerald-400" /> ENCRYPTED INTEL</span>
                  </div>

                  <p className="text-slate-500 text-xs font-bold font-mono-val uppercase tracking-widest">
                    © 2026 Elite Discovery Engine. All rights reserved.
                  </p>
              </div>
          </footer>
        </div>
      </div>
    </Router>
  );
}

export default App;

