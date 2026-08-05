import { useState, useEffect } from 'react';
import axios from 'axios';
import { Bell, TrendingDown, Award, Globe, BarChart3, Clock, Activity, Send, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { getApiUrl } from '../api/config';

const StatCard = ({ title, value, icon: Icon, trend, color = "blue" }: any) => {
  const colorStyles: any = {
    blue: {
      bg: "bg-linear-to-br from-indigo-500/10 via-indigo-500/5 to-transparent text-indigo-600 border-indigo-100",
      glow: "glow-primary",
      iconBg: "bg-indigo-600 bg-linear-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/30"
    },
    red: {
      bg: "bg-linear-to-br from-rose-500/10 via-rose-500/5 to-transparent text-rose-600 border-rose-100",
      glow: "glow-rose",
      iconBg: "bg-rose-600 bg-linear-to-br from-rose-500 to-pink-600 text-white shadow-md shadow-rose-500/30"
    },
    green: {
      bg: "bg-linear-to-br from-emerald-500/10 via-emerald-500/5 to-transparent text-emerald-600 border-emerald-100",
      glow: "glow-emerald",
      iconBg: "bg-emerald-600 bg-linear-to-br from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/30"
    },
    orange: {
      bg: "bg-linear-to-br from-amber-500/10 via-amber-500/5 to-transparent text-amber-600 border-amber-100",
      glow: "glow-amber",
      iconBg: "bg-amber-600 bg-linear-to-br from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/30"
    },
    purple: {
      bg: "bg-linear-to-br from-violet-500/10 via-violet-500/5 to-transparent text-violet-600 border-violet-100",
      glow: "glow-primary",
      iconBg: "bg-violet-600 bg-linear-to-br from-violet-600 to-purple-700 text-white shadow-md shadow-purple-500/30"
    }
  };

  const style = colorStyles[color] || colorStyles.blue;

  return (
    <div className={`glass-panel glass-panel-hover p-6 rounded-3xl border border-slate-200/80 shadow-sm flex items-center justify-between group`}>
      <div className="space-y-1">
        <p className="text-[11px] text-slate-500 font-extrabold uppercase tracking-widest font-heading">{title}</p>
        <h3 className="text-3xl sm:text-4xl font-black text-slate-900 font-mono-val tracking-tight group-hover:scale-105 transition-transform origin-left">
          {typeof value === 'number' ? value.toLocaleString() : value}
        </h3>
        {trend && (
          <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 inline-block" />
            {trend}
          </div>
        )}
      </div>
      <div className={`${style.iconBg} p-4 rounded-2xl transition-all duration-300 group-hover:rotate-6`}>
        <Icon size={24} />
      </div>
    </div>
  );
};

const ProductRankItem = ({ product, index }: any) => (
  <a 
    href={product.url}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-4 p-3.5 hover:bg-slate-50/80 rounded-2xl transition-all duration-200 border border-transparent hover:border-slate-200/80 hover:shadow-md hover:-translate-y-0.5 cursor-pointer group"
  >
    <div className="w-8 font-mono-val font-black text-slate-300 group-hover:text-indigo-600 transition-colors text-base italic">
      #{index + 1}
    </div>
    <div className="w-14 h-14 bg-slate-100 rounded-xl overflow-hidden shrink-0 shadow-inner group-hover:shadow-md transition-all border border-slate-200/60">
      <img src={product.image || 'https://via.placeholder.com/100'} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
    </div>
    <div className="flex-1 min-w-0">
      <h4 className="text-xs font-bold text-slate-900 truncate group-hover:text-indigo-600 transition-colors font-sans">{product.name}</h4>
      <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider mt-0.5 font-mono-val">
        {product.brand} <span className="text-slate-300">•</span> {product.category}
      </p>
    </div>
    <div className="flex flex-col items-end gap-1">
      <div className="bg-indigo-600 bg-linear-to-r from-indigo-600 to-violet-600 text-white px-2.5 py-0.5 rounded-full text-[10px] font-black font-mono-val shadow-xs group-hover:shadow-sm">
        {product.dealScore || 0} SCORE
      </div>
      <p className="text-xs font-black text-slate-900 font-mono-val">₹{(product.currentPrice || 0).toLocaleString()}</p>
    </div>
  </a>
);

const Dashboard = () => {
  const [stats, setStats] = useState<any>(null);
  const [health, setHealth] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [sendingAlert, setSendingAlert] = useState(false);
  const [alertStatus, setAlertStatus] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      const [statsRes, healthRes] = await Promise.all([
        axios.get(getApiUrl('/api/products/analytics')),
        axios.get(getApiUrl('/api/system/health'))
      ]);
      setStats(statsRes.data);
      setHealth(healthRes.data.data);
    } catch (error) {
      console.error('Failed to fetch dashboard data', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const sendTestAlert = async () => {
    setSendingAlert(true);
    setAlertStatus(null);
    try {
      await axios.post(getApiUrl('/api/system/test-alert'));
      setAlertStatus('success');
      setTimeout(() => setAlertStatus(null), 3000);
    } catch (error) {
      console.error('Failed to send test alert', error);
      setAlertStatus('error');
    } finally {
      setSendingAlert(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-96 gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent glow-primary"></div>
        <p className="text-xs font-black text-slate-400 uppercase tracking-widest animate-pulse font-mono-val">INITIALIZING DEAL ENGINE...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-500">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 bg-slate-900 bg-linear-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[11px] font-black uppercase tracking-widest text-indigo-300 border border-white/10 font-mono-val">
            <Sparkles size={12} className="text-amber-400" /> REAL-TIME MONITORING ACTIVE
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white font-heading">
            Deal <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 via-violet-300 to-emerald-400">Intelligence</span>
          </h1>
          <p className="text-slate-300 font-medium text-sm max-w-xl">
            Proprietary scoring engine tracking <span className="font-bold text-white">{stats?.brandStats?.length || 18} premium fashion brands</span> for price crashes.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap gap-3 items-center">
          <button 
            onClick={sendTestAlert}
            disabled={sendingAlert}
            className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-black shadow-xl transition-all duration-300 font-mono-val active:scale-95 ${
              alertStatus === 'success' ? 'bg-emerald-500 text-white glow-emerald' : 
              alertStatus === 'error' ? 'bg-rose-600 text-white glow-rose' : 
              'bg-indigo-600 bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-indigo-500/30 glow-primary'
            }`}
          >
            {sendingAlert ? <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div> : 
             alertStatus === 'success' ? <CheckCircle2 size={16} /> : 
             alertStatus === 'error' ? <AlertCircle size={16} /> : 
             <Send size={16} />}
            {alertStatus === 'success' ? 'ALERT SENT' : alertStatus === 'error' ? 'FAILED' : 'SEND TEST ALERT'}
          </button>
          
          <div className="flex items-center gap-2.5 bg-slate-800/90 border border-slate-700/80 text-slate-200 px-4 py-3 rounded-2xl text-xs font-bold font-mono-val shadow-lg">
            <Clock size={15} className="text-emerald-400" />
            <span className="text-slate-400 font-normal">LAST CRAWL:</span>
            <span className="text-white font-extrabold">{health?.lastCrawlEnd ? new Date(health.lastCrawlEnd).toLocaleTimeString() : 'N/A'}</span>
          </div>
        </div>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Inventory" value={health?.totalProducts || 0} icon={Globe} trend="Total Products In Database" color="blue" />
        <StatCard title="Hot Deals" value={stats?.activeDeals || 0} icon={Award} trend="Deal Score > 70%" color="red" />
        <StatCard title="Intelligence" value={`${stats?.averageDealScore || 0}%`} icon={BarChart3} trend="Avg Score Across Catalog" color="purple" />
        <StatCard title="Alerts Sent" value={health?.totalAlertsSent || 0} icon={Bell} trend="Telegram Alerts Dispatched" color="orange" />
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Top 10 Deals Today */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-indigo-600 bg-linear-to-br from-indigo-600 to-violet-600 p-2.5 rounded-2xl text-white shadow-md shadow-indigo-500/20">
                <Award size={20} />
              </div>
              <div>
                <h3 className="text-lg font-black font-heading tracking-tight text-slate-900 uppercase">Top 10 Deals Today</h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Highest Deal Scores</p>
              </div>
            </div>
            <div className="space-y-1">
              {stats?.topDealsToday?.length === 0 ? (
                <p className="text-slate-400 text-center py-12 font-bold uppercase text-xs font-mono-val">Awaiting next price crash...</p>
              ) : (
                stats?.topDealsToday?.map((p: any, i: number) => <ProductRankItem key={p._id} product={p} index={i} />)
              )}
            </div>
          </div>
        </div>

        {/* New Lowest Prices */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-emerald-500 bg-linear-to-br from-emerald-500 to-teal-600 p-2.5 rounded-2xl text-white shadow-md shadow-emerald-500/20">
                <TrendingDown size={20} />
              </div>
              <div>
                <h3 className="text-lg font-black font-heading tracking-tight text-slate-900 uppercase">New Lowest Prices</h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">All-Time Price Drops</p>
              </div>
            </div>
            <div className="space-y-1">
              {stats?.topLowestEver?.length === 0 ? (
                <p className="text-slate-400 text-center py-12 font-bold uppercase text-xs font-mono-val">No new records hit today.</p>
              ) : (
                stats?.topLowestEver?.map((p: any, i: number) => <ProductRankItem key={p._id} product={p} index={i} />)
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar: System Health & Category Pulse */}
        <div className="space-y-8">
          
          {/* System Health Box */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm">
             <div className="flex items-center gap-3 mb-6">
                <div className="bg-slate-800 bg-linear-to-br from-slate-800 to-slate-900 p-2.5 rounded-2xl text-white shadow-md">
                  <Activity size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-black font-heading tracking-tight text-slate-900 uppercase">System Health</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Engine & Crawler Status</p>
                </div>
             </div>
             
             <div className="space-y-3.5 font-mono-val">
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                    <span className="text-xs font-extrabold text-slate-500 uppercase">Cron Worker</span>
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full border ${
                      health?.cronStatus === 'Active' 
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200/80' 
                        : 'bg-rose-50 text-rose-700 border-rose-200/80'
                    }`}>
                        {health?.cronStatus?.toUpperCase()}
                    </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                    <span className="text-xs font-extrabold text-slate-500 uppercase">MongoDB</span>
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full border ${
                      health?.mongodbStatus === 'Connected' 
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200/80' 
                        : 'bg-rose-50 text-rose-700 border-rose-200/80'
                    }`}>
                        {health?.mongodbStatus?.toUpperCase()}
                    </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                    <span className="text-xs font-extrabold text-slate-500 uppercase">Last Success</span>
                    <span className="text-xs font-black text-slate-900">
                        {health?.lastCrawlEnd ? new Date(health.lastCrawlEnd).toLocaleTimeString() : 'NEVER'}
                    </span>
                </div>
                <div className="flex justify-between items-center py-2">
                    <span className="text-xs font-extrabold text-slate-500 uppercase">Last Telegram Alert</span>
                    <span className="text-xs font-black text-slate-900">
                        {health?.lastTelegramAlertSent ? new Date(health.lastTelegramAlertSent).toLocaleTimeString() : 'NONE TODAY'}
                    </span>
                </div>
             </div>
          </div>

          {/* Category Pulse Box */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 font-heading">Category Pulse</h3>
            <div className="space-y-4">
              {stats?.categoryStats?.slice(0, 5).map((c: any) => (
                <div key={c._id} className="space-y-1.5">
                   <div className="flex justify-between items-end">
                      <span className="text-xs font-bold text-slate-700 uppercase font-sans">{c._id}</span>
                      <span className="text-xs font-black text-indigo-600 font-mono-val">{c.count} items</span>
                   </div>
                   <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden p-0.5">
                      <div 
                        className="bg-indigo-500 bg-linear-to-r from-indigo-500 to-violet-600 h-full rounded-full transition-all duration-500 shadow-xs" 
                        style={{ width: `${Math.min(100, (c.count / (stats.totalProducts || 1)) * 500)}%` }} 
                      />
                   </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Dashboard;
