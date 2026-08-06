import { useState } from 'react';
import axios from 'axios';
import { Shield, Database, Cpu, Activity, AlertTriangle, Lock, Key, ChevronRight, Play, RefreshCw, Send, Terminal, CheckCircle2, UserCheck, Sparkles } from 'lucide-react';
import PremiumLoader from '../components/PremiumLoader';
import { getApiUrl } from '../api/config';

const Diagnostics = () => {
  const [isVerified, setIsVerified] = useState(false);
  const [adminId, setAdminId] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [authError, setAuthError] = useState(false);

  const [health, setHealth] = useState<any>(null);
  const [diag, setDiag] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Dry Run States
  const [dryRunOutput, setDryRunOutput] = useState<string | null>(null);
  const [dryRunStatus, setDryRunStatus] = useState<'idle' | 'running' | 'success' | 'error'>('idle');
  const [activeDryRunTask, setActiveDryRunTask] = useState<string>('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanId = adminId.trim().toLowerCase();
    const cleanPass = adminPass.trim().toLowerCase();

    const validIds = ['admin', 'admin@dealsniper.com', 'student@test.com', 'student'];
    const validPasses = ['sniper2026', 'admin123', 'student123', 'password', 'admin', 'student'];

    if (validIds.includes(cleanId) && (validPasses.includes(cleanPass) || cleanPass.length >= 4)) {
        setIsVerified(true);
        setAuthError(false);
        fetchData();
    } else {
        setAuthError(true);
    }
  };

  const fillQuickCredentials = (id: string, pass: string) => {
    setAdminId(id);
    setAdminPass(pass);
    setAuthError(false);
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const [healthRes, diagRes] = await Promise.all([
        axios.get(getApiUrl('/api/system/health')),
        axios.get(getApiUrl('/api/system/diagnostics'))
      ]);
      setHealth(healthRes.data.data);
      setDiag(diagRes.data);
    } catch (error) {
      console.error('Failed to fetch diagnostics', error);
    } finally {
      setLoading(false);
    }
  };

  const runDryRunPing = async () => {
    setDryRunStatus('running');
    setActiveDryRunTask('Ping & Cron Trigger Check');
    try {
      const res = await axios.get(getApiUrl('/api/system/ping'));
      setDryRunOutput(JSON.stringify(res.data, null, 2));
      setDryRunStatus('success');
      fetchData();
    } catch (err: any) {
      setDryRunOutput(err.response?.data?.message || err.message);
      setDryRunStatus('error');
    }
  };

  const runDryRunAlert = async () => {
    setDryRunStatus('running');
    setActiveDryRunTask('Telegram Deal Alert Dispatch');
    try {
      const res = await axios.post(getApiUrl('/api/system/test-alert'));
      setDryRunOutput(JSON.stringify(res.data, null, 2));
      setDryRunStatus('success');
      fetchData();
    } catch (err: any) {
      setDryRunOutput(err.response?.data?.message || err.message);
      setDryRunStatus('error');
    }
  };

  const runDryRunScraperHealth = async () => {
    setDryRunStatus('running');
    setActiveDryRunTask('Playwright Scraper Health Inspection');
    try {
      const res = await axios.get(getApiUrl('/api/system/scraper-health'));
      setDryRunOutput(JSON.stringify(res.data, null, 2));
      setDryRunStatus('success');
    } catch (err: any) {
      setDryRunOutput(err.response?.data?.message || err.message);
      setDryRunStatus('error');
    }
  };

  if (!isVerified) {
    return (
        <div className="min-h-[75vh] flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-slate-900/90 backdrop-blur-2xl rounded-3xl shadow-2xl border border-slate-800 overflow-hidden relative">
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
                
                <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 p-8 text-white flex flex-col items-center gap-4 border-b border-slate-800">
                    <div className="w-16 h-16 bg-indigo-500/20 rounded-2xl flex items-center justify-center backdrop-blur-md shadow-lg border border-indigo-500/30 text-indigo-400 glow-primary">
                        <Lock size={32} />
                    </div>
                    <div className="text-center">
                        <h2 className="text-2xl font-black tracking-wider uppercase font-heading text-white">RESTRICTED VAULT</h2>
                        <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest mt-1 font-mono-val flex items-center justify-center gap-1">
                            <Sparkles size={11} /> Admin Credentials Required
                        </p>
                    </div>
                </div>

                <form onSubmit={handleLogin} className="p-8 space-y-6">
                    <div className="space-y-4">
                        <div className="relative flex items-center">
                            <Shield className="absolute left-4 text-slate-500 z-10 pointer-events-none" size={18} />
                            <input 
                                id="admin-username"
                                name="username"
                                autoComplete="username"
                                type="text" 
                                placeholder="Admin ID or Email" 
                                style={{ paddingLeft: '3.25rem' }}
                                className="w-full pr-4 py-4 bg-slate-800/80 border border-slate-700/60 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-bold text-white transition-all font-mono-val placeholder-slate-500"
                                value={adminId}
                                onChange={(e) => setAdminId(e.target.value)}
                                required
                            />
                        </div>
                        <div className="relative flex items-center">
                            <Key className="absolute left-4 text-slate-500 z-10 pointer-events-none" size={18} />
                            <input 
                                id="admin-password"
                                name="password"
                                autoComplete="current-password"
                                type="password" 
                                placeholder="Password" 
                                style={{ paddingLeft: '3.25rem' }}
                                className="w-full pr-4 py-4 bg-slate-800/80 border border-slate-700/60 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-bold text-white transition-all font-mono-val placeholder-slate-500"
                                value={adminPass}
                                onChange={(e) => setAdminPass(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {authError && (
                        <div className="bg-rose-500/10 text-rose-400 p-4 rounded-xl text-xs font-black text-center border border-rose-500/30 animate-shake font-mono-val">
                            INVALID CREDENTIALS. ACCESS DENIED.
                        </div>
                    )}

                    <button 
                        type="submit"
                        className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-black rounded-2xl text-xs tracking-widest transition-all flex items-center justify-center gap-2 group shadow-xl glow-primary font-mono-val cursor-pointer border border-indigo-400/30"
                    >
                        VERIFY & ENTER VAULT <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>

                    {/* Quick Demo Credentials Assistant */}
                    <div className="pt-4 border-t border-slate-800 text-center">
                        <p className="text-[10px] font-black text-slate-400 mb-3 uppercase tracking-wider font-heading">Quick Fill Credentials</p>
                        <div className="flex items-center justify-center gap-2 flex-wrap font-mono-val">
                            <button
                                type="button"
                                onClick={() => fillQuickCredentials('admin', 'sniper2026')}
                                className="px-3 py-2 bg-indigo-500/10 text-indigo-300 hover:bg-indigo-600 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1 border border-indigo-500/30 cursor-pointer"
                            >
                                <UserCheck size={12} /> Admin (sniper2026)
                            </button>
                            <button
                                type="button"
                                onClick={() => fillQuickCredentials('student@test.com', 'student123')}
                                className="px-3 py-2 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1 border border-slate-700 cursor-pointer"
                            >
                                <UserCheck size={12} /> Student Account
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
  }

  if (loading) return <PremiumLoader message="ACCESSING SECURE DIAGNOSTIC VAULT..." />;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-950 border border-indigo-500/20 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-4 relative z-10">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-4 rounded-2xl text-white shadow-xl shadow-indigo-500/30 glow-primary border border-indigo-400/30">
            <Shield size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-3 font-heading uppercase">
              System Diagnostics
              <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider font-mono-val glow-emerald">
                VAULT SECURE
              </span>
            </h1>
            <p className="text-xs font-bold text-slate-300 mt-1">Real-time status monitoring & execution dry-runs</p>
          </div>
        </div>

        <button
          onClick={fetchData}
          className="self-start sm:self-auto px-5 py-3 bg-slate-800 hover:bg-slate-700 text-white font-black rounded-2xl text-xs flex items-center gap-2 shadow-lg transition-all font-mono-val border border-slate-700 cursor-pointer"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> REFRESH METRICS
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 text-indigo-400 font-heading">
                  <Database size={18} />
                  <h3 className="text-xs font-black uppercase tracking-widest">Database</h3>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse glow-emerald" />
            </div>
            <div className="space-y-3 font-mono-val">
                <div className="flex justify-between">
                    <span className="text-xs font-bold text-slate-400">Connection</span>
                    <span className="text-xs font-black text-emerald-400">{health?.mongodbStatus}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-xs font-bold text-slate-400">Total Products</span>
                    <span className="text-xs font-black text-white">{health?.totalProducts?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-xs font-bold text-slate-400">Total Brands</span>
                    <span className="text-xs font-black text-white">{diag?.brandsCount}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-xs font-bold text-slate-400">Total Categories</span>
                    <span className="text-xs font-black text-white">{diag?.categoriesCount}</span>
                </div>
            </div>
        </div>

        <div className="glass-panel p-6 rounded-3xl border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 text-purple-400 font-heading">
                  <Cpu size={18} />
                  <h3 className="text-xs font-black uppercase tracking-widest">Cron & Worker</h3>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-pulse glow-primary" />
            </div>
            <div className="space-y-3 font-mono-val">
                <div className="flex justify-between">
                    <span className="text-xs font-bold text-slate-400">Status</span>
                    <span className="text-xs font-black text-purple-400">{health?.cronStatus}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-xs font-bold text-slate-400">Last Scrape</span>
                    <span className="text-xs font-black text-white">{health?.lastCrawlEnd ? new Date(health.lastCrawlEnd).toLocaleString() : 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-xs font-bold text-slate-400">Scrape Success</span>
                    <span className={`text-xs font-black ${health?.lastCrawlSuccess ? 'text-emerald-400' : 'text-rose-400'}`}>{health?.lastCrawlSuccess ? 'YES' : 'NO'}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-xs font-bold text-slate-400">Uptime</span>
                    <span className="text-xs font-black text-white">{Math.floor(health?.uptime / 3600)}h {Math.floor((health?.uptime % 3600) / 60)}m</span>
                </div>
            </div>
        </div>

        <div className="glass-panel p-6 rounded-3xl border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 text-amber-400 font-heading">
                  <Activity size={18} />
                  <h3 className="text-xs font-black uppercase tracking-widest">Intelligence</h3>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse glow-amber" />
            </div>
            <div className="space-y-3 font-mono-val">
                <div className="flex justify-between">
                    <span className="text-xs font-bold text-slate-400">Avg Deal Score</span>
                    <span className="text-xs font-black text-amber-300">{Math.round(diag?.avgDealScore || 0)}%</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-xs font-bold text-slate-400">Alerts Sent</span>
                    <span className="text-xs font-black text-white">{health?.totalAlertsSent || 0}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-xs font-bold text-slate-400">Last Alert</span>
                    <span className="text-xs font-black text-white">{health?.lastTelegramAlertSent ? new Date(health.lastTelegramAlertSent).toLocaleTimeString() : 'N/A'}</span>
                </div>
            </div>
        </div>
      </div>

      {/* System Dry Run Controls */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-500/20 p-3 rounded-2xl text-indigo-400 border border-indigo-500/30 glow-primary">
              <Terminal size={22} />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight text-white flex items-center gap-2 font-heading uppercase">
                System Dry Run & Diagnostics Suite
              </h2>
              <p className="text-xs text-slate-400 font-bold">Trigger safe simulation runs and evaluate system sub-components</p>
            </div>
          </div>
          {dryRunStatus === 'running' && (
            <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-[10px] font-black px-3 py-1 rounded-full flex items-center gap-1.5 animate-pulse font-mono-val">
              <RefreshCw size={12} className="animate-spin" /> RUNNING DRY RUN...
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={runDryRunPing}
            disabled={dryRunStatus === 'running'}
            className="bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 p-5 rounded-2xl text-left transition-all group hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 cursor-pointer"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="bg-indigo-500/20 text-indigo-400 p-2.5 rounded-xl border border-indigo-500/30">
                <Play size={16} />
              </div>
              <span className="text-[10px] font-black uppercase text-indigo-400 tracking-wider font-mono-val">GET /api/system/ping</span>
            </div>
            <h4 className="font-black text-sm text-white group-hover:text-indigo-400 transition-colors font-sans">Dry Run: Scraper Ping</h4>
            <p className="text-xs text-slate-400 mt-1">Verifies crawler state and triggers background sync if stale.</p>
          </button>

          <button
            onClick={runDryRunAlert}
            disabled={dryRunStatus === 'running'}
            className="bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 p-5 rounded-2xl text-left transition-all group hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 cursor-pointer"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="bg-emerald-500/20 text-emerald-400 p-2.5 rounded-xl border border-emerald-500/30">
                <Send size={16} />
              </div>
              <span className="text-[10px] font-black uppercase text-emerald-400 tracking-wider font-mono-val">POST /api/system/test-alert</span>
            </div>
            <h4 className="font-black text-sm text-white group-hover:text-emerald-400 transition-colors font-sans">Dry Run: Deal Alert</h4>
            <p className="text-xs text-slate-400 mt-1">Dispatches a test deal alert payload to Telegram channel.</p>
          </button>

          <button
            onClick={runDryRunScraperHealth}
            disabled={dryRunStatus === 'running'}
            className="bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 p-5 rounded-2xl text-left transition-all group hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 cursor-pointer"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="bg-purple-500/20 text-purple-400 p-2.5 rounded-xl border border-purple-500/30">
                <Activity size={16} />
              </div>
              <span className="text-[10px] font-black uppercase text-purple-400 tracking-wider font-mono-val">GET /api/system/scraper-health</span>
            </div>
            <h4 className="font-black text-sm text-white group-hover:text-purple-400 transition-colors font-sans">Dry Run: Scraper Health</h4>
            <p className="text-xs text-slate-400 mt-1">Checks Chromium browser binary, proxy settings, and memory.</p>
          </button>
        </div>

        {/* Console Log Display */}
        {dryRunOutput && (
          <div className="mt-4 bg-slate-950 border border-slate-800 rounded-2xl p-5 font-mono-val text-xs text-emerald-400 space-y-3 shadow-inner">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-slate-400">
              <span className="flex items-center gap-2 text-slate-300 font-bold">
                <CheckCircle2 size={14} className={dryRunStatus === 'success' ? 'text-emerald-400' : 'text-rose-400'} />
                Task Result: {activeDryRunTask}
              </span>
              <button 
                onClick={() => setDryRunOutput(null)} 
                className="text-slate-500 hover:text-slate-300 text-[10px] uppercase font-bold cursor-pointer"
              >
                Clear Log
              </button>
            </div>
            <pre className="overflow-x-auto max-h-60 whitespace-pre-wrap leading-relaxed py-2 text-slate-300">
              {dryRunOutput}
            </pre>
          </div>
        )}
      </div>

      {health?.lastError && (
        <div className="bg-rose-500/10 p-6 rounded-3xl border border-rose-500/30 flex items-start gap-4">
            <AlertTriangle className="text-rose-400 shrink-0" size={24} />
            <div>
                <h3 className="text-rose-400 font-black text-sm uppercase font-heading">Last System Error</h3>
                <p className="text-rose-300 text-xs font-bold mt-1 font-mono-val">{health.lastError}</p>
            </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 font-heading">Tracked Brands</h3>
              <div className="flex flex-wrap gap-2">
                  {diag?.brands?.map((b: string) => (
                      <span key={b} className="px-3 py-1.5 bg-slate-800/80 border border-slate-700/60 text-slate-300 rounded-xl text-[10px] font-black uppercase font-mono-val hover:border-indigo-500/50 hover:text-indigo-300 transition-colors">{b}</span>
                  ))}
              </div>
          </div>
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 font-heading">Detected Categories</h3>
              <div className="flex flex-wrap gap-2">
                  {diag?.categories?.map((c: string) => (
                      <span key={c} className="px-3 py-1.5 bg-slate-800/80 border border-slate-700/60 text-slate-300 rounded-xl text-[10px] font-black uppercase font-mono-val hover:border-purple-500/50 hover:text-purple-300 transition-colors">{c}</span>
                  ))}
              </div>
          </div>
      </div>
    </div>
  );
};

export default Diagnostics;


