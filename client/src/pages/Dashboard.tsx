import { useState, useEffect } from 'react';
import axios from 'axios';
import { Bell, TrendingDown, Award, Globe, BarChart3, Clock, Activity, Send, CheckCircle2, AlertCircle, Sparkles, Flame, ShieldAlert, Trophy } from 'lucide-react';
import { getApiUrl } from '../api/config';

const StatCard = ({ title, value, icon: Icon, trend, color = "blue" }: any) => {
  const colorStyles: any = {
    blue: {
      border: "border-indigo-500/20 hover:border-indigo-500/50",
      glow: "glow-primary",
      iconBg: "bg-gradient-to-br from-indigo-500 to-indigo-700 text-white shadow-lg shadow-indigo-500/30",
      accent: "text-indigo-400"
    },
    red: {
      border: "border-rose-500/20 hover:border-rose-500/50",
      glow: "glow-rose",
      iconBg: "bg-gradient-to-br from-rose-500 to-pink-700 text-white shadow-lg shadow-rose-500/30",
      accent: "text-rose-400"
    },
    green: {
      border: "border-emerald-500/20 hover:border-emerald-500/50",
      glow: "glow-emerald",
      iconBg: "bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-lg shadow-emerald-500/30",
      accent: "text-emerald-400"
    },
    purple: {
      border: "border-violet-500/20 hover:border-violet-500/50",
      glow: "glow-primary",
      iconBg: "bg-gradient-to-br from-violet-500 to-purple-700 text-white shadow-lg shadow-purple-500/30",
      accent: "text-purple-400"
    },
    orange: {
      border: "border-amber-500/20 hover:border-amber-500/50",
      glow: "glow-amber",
      iconBg: "bg-gradient-to-br from-amber-500 to-orange-700 text-white shadow-lg shadow-amber-500/30",
      accent: "text-amber-400"
    }
  };

  const style = colorStyles[color] || colorStyles.blue;

  return (
    <div className={`glass-panel glass-panel-hover p-6 rounded-3xl ${style.border} flex items-center justify-between group`}>
      <div className="space-y-1.5">
        <p className="text-[11px] text-slate-400 font-extrabold uppercase tracking-widest font-heading">{title}</p>
        <h3 className="text-3xl sm:text-4xl font-black text-white font-mono-val tracking-tight group-hover:scale-105 transition-transform origin-left">
          {typeof value === 'number' ? value.toLocaleString() : value}
        </h3>
        {trend && (
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            <span className={`w-2 h-2 rounded-full ${style.accent} bg-current inline-block animate-pulse`} />
            {trend}
          </div>
        )}
      </div>
      <div className={`${style.iconBg} p-4 rounded-2xl transition-all duration-300 group-hover:rotate-6 group-hover:scale-110`}>
        <Icon size={24} />
      </div>
    </div>
  );
};

const ProductRankItem = ({ product, index }: any) => {
  const rankColors = [
    "bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-slate-950 font-black shadow-md glow-gold border border-amber-300",
    "bg-gradient-to-r from-slate-300 via-slate-200 to-slate-400 text-slate-950 font-black shadow-md border border-slate-200",
    "bg-gradient-to-r from-amber-700 via-amber-600 to-amber-800 text-amber-100 font-black shadow-md border border-amber-600"
  ];

  const defaultRank = "text-slate-500 font-extrabold";

  return (
    <a 
      href={product.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 p-3.5 hover:bg-slate-800/60 rounded-2xl transition-all duration-200 border border-transparent hover:border-slate-700/80 cursor-pointer group"
    >
      <div className="w-8 shrink-0 flex items-center justify-center font-mono-val text-sm">
        {index < 3 ? (
          <span className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs ${rankColors[index]}`}>
            #{index + 1}
          </span>
        ) : (
          <span className={defaultRank}>#{index + 1}</span>
        )}
      </div>
      
      <div className="w-14 h-14 bg-slate-800 rounded-xl overflow-hidden shrink-0 shadow-inner group-hover:shadow-md transition-all border border-slate-700/60 relative">
        <img src={product.image || 'https://via.placeholder.com/100'} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="text-xs font-bold text-slate-100 truncate group-hover:text-indigo-400 transition-colors font-sans">{product.name}</h4>
        <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider mt-1 font-mono-val flex items-center gap-1.5">
          <span className="text-indigo-400">{product.brand}</span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-400">{product.category}</span>
        </p>
      </div>

      <div className="flex flex-col items-end gap-1.5">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-2.5 py-0.5 rounded-full text-[10px] font-black font-mono-val shadow-xs border border-indigo-400/30">
          {product.dealScore || 0} SCORE
        </div>
        <div className="flex items-center gap-1 font-mono-val">
          <span className="text-xs font-black text-white">₹{(product.currentPrice || 0).toLocaleString()}</span>
          {product.mrp > product.currentPrice && (
            <span className="text-[9px] text-slate-500 line-through">₹{product.mrp.toLocaleString()}</span>
          )}
        </div>
      </div>
    </a>
  );
};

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
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent glow-primary"></div>
        <p className="text-xs font-black text-indigo-400 uppercase tracking-widest animate-pulse font-mono-val">INITIALIZING DEAL ENGINE...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12 animate-in fade-in duration-500">
      
      {/* Hero Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-950 border border-indigo-500/20 text-white p-8 sm:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-indigo-500/20 backdrop-blur-md rounded-full text-[11px] font-black uppercase tracking-widest text-indigo-300 border border-indigo-400/30 font-mono-val shadow-xs">
            <Sparkles size={13} className="text-amber-400 animate-spin" style={{ animationDuration: '6s' }} /> REAL-TIME MONITORING ACTIVE
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white font-heading">
            Deal <span className="gradient-text-primary">Intelligence</span>
          </h1>
          <p className="text-slate-300 font-medium text-sm sm:text-base max-w-xl leading-relaxed">
            Proprietary scoring engine tracking <span className="font-extrabold text-white underline decoration-indigo-400/50">{stats?.brandStats?.length || 18} premium fashion brands</span> for algorithmic price drops.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap gap-3.5 items-center">
          <button 
            onClick={sendTestAlert}
            disabled={sendingAlert}
            className={`flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-xs font-black shadow-xl transition-all duration-300 font-mono-val active:scale-95 cursor-pointer ${
              alertStatus === 'success' ? 'bg-emerald-500 text-white glow-emerald' : 
              alertStatus === 'error' ? 'bg-rose-600 text-white glow-rose' : 
              'bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white border border-indigo-400/40 glow-primary'
            }`}
          >
            {sendingAlert ? <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div> : 
             alertStatus === 'success' ? <CheckCircle2 size={16} /> : 
             alertStatus === 'error' ? <AlertCircle size={16} /> : 
             <Send size={16} />}
            {alertStatus === 'success' ? 'ALERT SENT' : alertStatus === 'error' ? 'FAILED' : 'SEND TEST ALERT'}
          </button>
          
          <div className="flex items-center gap-2.5 bg-slate-900/90 border border-slate-700/80 text-slate-200 px-4 py-3.5 rounded-2xl text-xs font-bold font-mono-val shadow-lg">
            <Clock size={16} className="text-emerald-400" />
            <span className="text-slate-400 font-normal">LAST CRAWL:</span>
            <span className="text-white font-extrabold">{health?.lastCrawlEnd ? new Date(health.lastCrawlEnd).toLocaleTimeString() : 'N/A'}</span>
          </div>
        </div>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Catalog" value={health?.totalProducts || 0} icon={Globe} trend="Monitored Products" color="blue" />
        <StatCard title="Hot Deals" value={stats?.activeDeals || 0} icon={Flame} trend="Deal Score > 70%" color="red" />
        <StatCard title="Intelligence Avg" value={`${stats?.averageDealScore || 0}%`} icon={BarChart3} trend="Catalog Average Score" color="purple" />
        <StatCard title="Alerts Dispatched" value={health?.totalAlertsSent || 0} icon={Bell} trend="Telegram Notifications" color="orange" />
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Top 10 Deals Today */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-700 p-3 rounded-2xl text-white shadow-lg shadow-indigo-500/20">
                <Trophy size={20} className="text-amber-300" />
              </div>
              <div>
                <h3 className="text-lg font-black font-heading tracking-tight text-white uppercase">Top Deals Today</h3>
                <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest font-mono-val">Highest Algorithm Rankings</p>
              </div>
            </div>
            <div className="space-y-1">
              {stats?.topDealsToday?.length === 0 ? (
                <p className="text-slate-500 text-center py-12 font-bold uppercase text-xs font-mono-val">Awaiting next price crash...</p>
              ) : (
                stats?.topDealsToday?.map((p: any, i: number) => <ProductRankItem key={p._id} product={p} index={i} />)
              )}
            </div>
          </div>
        </div>

        {/* New Lowest Prices */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
              <div className="bg-gradient-to-br from-emerald-500 to-teal-700 p-3 rounded-2xl text-white shadow-lg shadow-emerald-500/20">
                <TrendingDown size={20} />
              </div>
              <div>
                <h3 className="text-lg font-black font-heading tracking-tight text-white uppercase">New Lowest Prices</h3>
                <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest font-mono-val">All-Time Record Drops</p>
              </div>
            </div>
            <div className="space-y-1">
              {stats?.topLowestEver?.length === 0 ? (
                <p className="text-slate-500 text-center py-12 font-bold uppercase text-xs font-mono-val">No new records hit today.</p>
              ) : (
                stats?.topLowestEver?.map((p: any, i: number) => <ProductRankItem key={p._id} product={p} index={i} />)
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar: System Health & Category Pulse */}
        <div className="space-y-8">
          
          {/* System Health Box */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl">
             <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
                <div className="bg-gradient-to-br from-slate-700 to-slate-900 p-3 rounded-2xl text-white shadow-md border border-slate-700">
                  <Activity size={20} className="text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-lg font-black font-heading tracking-tight text-white uppercase">System Health</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono-val">Engine & Crawler Status</p>
                </div>
             </div>
             
             <div className="space-y-4 font-mono-val">
                <div className="flex justify-between items-center py-2 border-b border-slate-800/80">
                    <span className="text-xs font-extrabold text-slate-400 uppercase">Cron Worker</span>
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full border ${
                      health?.cronStatus === 'Active' 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 glow-emerald' 
                        : 'bg-rose-500/10 text-rose-400 border-rose-500/30 glow-rose'
                    }`}>
                        {health?.cronStatus?.toUpperCase()}
                    </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-800/80">
                    <span className="text-xs font-extrabold text-slate-400 uppercase">MongoDB</span>
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full border ${
                      health?.mongodbStatus === 'Connected' 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 glow-emerald' 
                        : 'bg-rose-500/10 text-rose-400 border-rose-500/30 glow-rose'
                    }`}>
                        {health?.mongodbStatus?.toUpperCase()}
                    </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-800/80">
                    <span className="text-xs font-extrabold text-slate-400 uppercase">Last Success</span>
                    <span className="text-xs font-black text-white">
                        {health?.lastCrawlEnd ? new Date(health.lastCrawlEnd).toLocaleTimeString() : 'NEVER'}
                    </span>
                </div>
                <div className="flex justify-between items-center py-2">
                    <span className="text-xs font-extrabold text-slate-400 uppercase">Last Telegram Alert</span>
                    <span className="text-xs font-black text-white">
                        {health?.lastTelegramAlertSent ? new Date(health.lastTelegramAlertSent).toLocaleTimeString() : 'NONE TODAY'}
                    </span>
                </div>
             </div>
          </div>

          {/* Category Pulse Box */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl">
            <h3 className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-6 font-heading">Category Catalog Pulse</h3>
            <div className="space-y-4">
              {stats?.categoryStats?.slice(0, 5).map((c: any) => (
                <div key={c._id} className="space-y-2">
                   <div className="flex justify-between items-end">
                      <span className="text-xs font-bold text-slate-200 uppercase font-sans tracking-wide">{c._id}</span>
                      <span className="text-xs font-black text-indigo-400 font-mono-val">{c.count} items</span>
                   </div>
                   <div className="w-full bg-slate-800/80 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-700/50">
                      <div 
                        className="bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 h-full rounded-full transition-all duration-500 shadow-xs" 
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

