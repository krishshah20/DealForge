import { useState } from 'react';
import axios from 'axios';
import { Shield, Database, Cpu, Activity, AlertTriangle, Lock, Key, ChevronRight, Play, RefreshCw, Send, Terminal, CheckCircle2, UserCheck } from 'lucide-react';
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
            <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl shadow-blue-100 border border-gray-100 overflow-hidden">
                <div className="bg-primary p-8 text-white flex flex-col items-center gap-4">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md shadow-inner">
                        <Lock size={32} />
                    </div>
                    <div className="text-center">
                        <h2 className="text-2xl font-black tracking-tight">RESTRICTED ACCESS</h2>
                        <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mt-1">Admin Credentials Required</p>
                    </div>
                </div>

                <form onSubmit={handleLogin} className="p-8 space-y-6">
                    <div className="space-y-4">
                        <div className="relative flex items-center">
                            <Shield className="absolute left-4 text-gray-400 z-10 pointer-events-none" size={18} />
                            <input 
                                id="admin-username"
                                name="username"
                                autoComplete="username"
                                type="text" 
                                placeholder="Admin ID or Email" 
                                style={{ paddingLeft: '3.25rem' }}
                                className="w-full pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white text-sm font-bold text-gray-900 transition-all shadow-inner"
                                value={adminId}
                                onChange={(e) => setAdminId(e.target.value)}
                                required
                            />
                        </div>
                        <div className="relative flex items-center">
                            <Key className="absolute left-4 text-gray-400 z-10 pointer-events-none" size={18} />
                            <input 
                                id="admin-password"
                                name="password"
                                autoComplete="current-password"
                                type="password" 
                                placeholder="Password" 
                                style={{ paddingLeft: '3.25rem' }}
                                className="w-full pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white text-sm font-bold text-gray-900 transition-all shadow-inner"
                                value={adminPass}
                                onChange={(e) => setAdminPass(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {authError && (
                        <div className="bg-red-50 text-red-600 p-4 rounded-xl text-xs font-black text-center border border-red-100 animate-shake">
                            INVALID CREDENTIALS. ACCESS DENIED.
                        </div>
                    )}

                    <button 
                        type="submit"
                        className="w-full py-4 bg-gray-900 text-white font-black rounded-2xl text-sm tracking-widest hover:bg-black transition-all flex items-center justify-center gap-2 group shadow-xl hover:shadow-gray-300"
                    >
                        VERIFY & ENTER <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>

                    {/* Quick Demo Credentials Assistant */}
                    <div className="pt-2 border-t border-gray-100 text-center">
                        <p className="text-[11px] font-bold text-gray-400 mb-2 uppercase tracking-wider">Quick Fill Access</p>
                        <div className="flex items-center justify-center gap-2 flex-wrap">
                            <button
                                type="button"
                                onClick={() => fillQuickCredentials('admin', 'sniper2026')}
                                className="px-3 py-1.5 bg-blue-50 text-primary hover:bg-primary hover:text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1"
                            >
                                <UserCheck size={12} /> Admin (sniper2026)
                            </button>
                            <button
                                type="button"
                                onClick={() => fillQuickCredentials('student@test.com', 'student123')}
                                className="px-3 py-1.5 bg-gray-100 text-gray-700 hover:bg-gray-800 hover:text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1"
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

  if (loading) return <PremiumLoader message="ACCESSING SECURE DATA..." />;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Shield className="text-primary" size={32} />
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2">
              System Diagnostics
              <span className="bg-green-100 text-green-700 text-[10px] font-black px-2 py-0.5 rounded-full">ENCRYPTED</span>
            </h1>
            <p className="text-xs font-bold text-gray-400 mt-0.5">Real-time status monitoring & dry run verification</p>
          </div>
        </div>

        <button
          onClick={fetchData}
          className="self-start sm:self-auto px-4 py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-bold rounded-xl text-xs flex items-center gap-2 shadow-sm transition-all"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Refresh Metrics
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-4 text-gray-400">
                <Database size={18} />
                <h3 className="text-xs font-black uppercase tracking-widest">Database</h3>
            </div>
            <div className="space-y-3">
                <div className="flex justify-between">
                    <span className="text-sm font-bold text-gray-500">Connection</span>
                    <span className="text-sm font-black text-green-600">{health?.mongodbStatus}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-sm font-bold text-gray-500">Total Products</span>
                    <span className="text-sm font-black">{health?.totalProducts?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-sm font-bold text-gray-500">Total Brands</span>
                    <span className="text-sm font-black">{diag?.brandsCount}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-sm font-bold text-gray-500">Total Categories</span>
                    <span className="text-sm font-black">{diag?.categoriesCount}</span>
                </div>
            </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-4 text-gray-400">
                <Cpu size={18} />
                <h3 className="text-xs font-black uppercase tracking-widest">Cron & Worker</h3>
            </div>
            <div className="space-y-3">
                <div className="flex justify-between">
                    <span className="text-sm font-bold text-gray-500">Status</span>
                    <span className="text-sm font-black text-primary">{health?.cronStatus}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-sm font-bold text-gray-500">Last Scrape</span>
                    <span className="text-sm font-black">{health?.lastCrawlEnd ? new Date(health.lastCrawlEnd).toLocaleString() : 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-sm font-bold text-gray-500">Scrape Success</span>
                    <span className={`text-sm font-black ${health?.lastCrawlSuccess ? 'text-green-600' : 'text-red-600'}`}>{health?.lastCrawlSuccess ? 'YES' : 'NO'}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-sm font-bold text-gray-500">Uptime</span>
                    <span className="text-sm font-black">{Math.floor(health?.uptime / 3600)}h {Math.floor((health?.uptime % 3600) / 60)}m</span>
                </div>
            </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-4 text-gray-400">
                <Activity size={18} />
                <h3 className="text-xs font-black uppercase tracking-widest">Intelligence</h3>
            </div>
            <div className="space-y-3">
                <div className="flex justify-between">
                    <span className="text-sm font-bold text-gray-500">Avg Deal Score</span>
                    <span className="text-sm font-black">{Math.round(diag?.avgDealScore || 0)}%</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-sm font-bold text-gray-500">Alerts Sent</span>
                    <span className="text-sm font-black">{health?.totalAlertsSent || 0}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-sm font-bold text-gray-500">Last Alert</span>
                    <span className="text-sm font-black">{health?.lastTelegramAlertSent ? new Date(health.lastTelegramAlertSent).toLocaleTimeString() : 'N/A'}</span>
                </div>
            </div>
        </div>
      </div>

      {/* System Dry Run Controls */}
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6 sm:p-8 rounded-3xl shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-gray-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="bg-primary/20 p-2 rounded-xl text-primary border border-primary/30">
              <Terminal size={22} />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight text-white flex items-center gap-2">
                System Dry Run & Diagnostics Suite
              </h2>
              <p className="text-xs text-gray-400 font-bold">Trigger safe simulation runs and evaluate system sub-components</p>
            </div>
          </div>
          {dryRunStatus === 'running' && (
            <span className="bg-blue-500/20 text-blue-400 border border-blue-500/30 text-[10px] font-black px-3 py-1 rounded-full flex items-center gap-1.5 animate-pulse">
              <RefreshCw size={12} className="animate-spin" /> RUNNING DRY RUN...
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={runDryRunPing}
            disabled={dryRunStatus === 'running'}
            className="bg-gray-800/80 hover:bg-gray-700/80 border border-gray-700/60 p-4 rounded-2xl text-left transition-all group hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="bg-blue-500/20 text-blue-400 p-2 rounded-lg">
                <Play size={16} />
              </div>
              <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">GET /api/system/ping</span>
            </div>
            <h4 className="font-black text-sm text-white group-hover:text-blue-400 transition-colors">Dry Run: Scraper Ping</h4>
            <p className="text-xs text-gray-400 mt-1">Verifies crawler state and triggers background sync if stale.</p>
          </button>

          <button
            onClick={runDryRunAlert}
            disabled={dryRunStatus === 'running'}
            className="bg-gray-800/80 hover:bg-gray-700/80 border border-gray-700/60 p-4 rounded-2xl text-left transition-all group hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="bg-emerald-500/20 text-emerald-400 p-2 rounded-lg">
                <Send size={16} />
              </div>
              <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">POST /api/system/test-alert</span>
            </div>
            <h4 className="font-black text-sm text-white group-hover:text-emerald-400 transition-colors">Dry Run: Deal Alert</h4>
            <p className="text-xs text-gray-400 mt-1">Dispatches a test deal alert payload to Telegram channel.</p>
          </button>

          <button
            onClick={runDryRunScraperHealth}
            disabled={dryRunStatus === 'running'}
            className="bg-gray-800/80 hover:bg-gray-700/80 border border-gray-700/60 p-4 rounded-2xl text-left transition-all group hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="bg-purple-500/20 text-purple-400 p-2 rounded-lg">
                <Activity size={16} />
              </div>
              <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider">GET /api/system/scraper-health</span>
            </div>
            <h4 className="font-black text-sm text-white group-hover:text-purple-400 transition-colors">Dry Run: Scraper Health</h4>
            <p className="text-xs text-gray-400 mt-1">Checks Chromium browser binary, proxy settings, and memory.</p>
          </button>
        </div>

        {/* Console Log Display */}
        {dryRunOutput && (
          <div className="mt-4 bg-black/90 border border-gray-800 rounded-2xl p-4 font-mono text-xs text-green-400 space-y-2">
            <div className="flex items-center justify-between border-b border-gray-800 pb-2 text-gray-400">
              <span className="flex items-center gap-2 text-gray-300 font-bold">
                <CheckCircle2 size={14} className={dryRunStatus === 'success' ? 'text-green-400' : 'text-red-400'} />
                Task Result: {activeDryRunTask}
              </span>
              <button 
                onClick={() => setDryRunOutput(null)} 
                className="text-gray-500 hover:text-gray-300 text-[10px] uppercase font-bold"
              >
                Clear Log
              </button>
            </div>
            <pre className="overflow-x-auto max-h-60 whitespace-pre-wrap leading-relaxed py-2">
              {dryRunOutput}
            </pre>
          </div>
        )}
      </div>

      {health?.lastError && (
        <div className="bg-red-50 p-6 rounded-2xl border border-red-100 flex items-start gap-4">
            <AlertTriangle className="text-red-600 shrink-0" size={24} />
            <div>
                <h3 className="text-red-800 font-black text-sm uppercase">Last System Error</h3>
                <p className="text-red-600 text-xs font-bold mt-1">{health.lastError}</p>
            </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Tracked Brands</h3>
              <div className="flex flex-wrap gap-2">
                  {diag?.brands?.map((b: string) => (
                      <span key={b} className="px-3 py-1 bg-gray-50 text-gray-600 rounded-lg text-[10px] font-black uppercase hover:bg-primary/10 hover:text-primary transition-colors">{b}</span>
                  ))}
              </div>
          </div>
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Detected Categories</h3>
              <div className="flex flex-wrap gap-2">
                  {diag?.categories?.map((c: string) => (
                      <span key={c} className="px-3 py-1 bg-gray-50 text-gray-600 rounded-lg text-[10px] font-black uppercase hover:bg-primary/10 hover:text-primary transition-colors">{c}</span>
                  ))}
              </div>
          </div>
      </div>
    </div>
  );
};

export default Diagnostics;

