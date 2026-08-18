import { Activity } from 'lucide-react';

const PremiumLoader = ({ message = "SCANNING FOR DEALS..." }: { message?: string }) => {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-6">
      <div className="relative">
        <div className="w-20 h-20 border-4 border-indigo-100 rounded-full animate-pulse"></div>
        <div className="absolute inset-0 w-20 h-20 border-t-4 border-indigo-600 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
            <Activity className="text-indigo-600 animate-pulse" size={28} />
        </div>
      </div>
      <div className="flex flex-col items-center">
        <p className="text-xs font-black text-slate-900 tracking-[0.25em] uppercase font-mono-val">{message}</p>
        <div className="mt-3 w-48 h-1.5 bg-slate-200/80 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 animate-[loader_2s_infinite_linear] rounded-full"></div>
        </div>
      </div>
      <style>{`
        @keyframes loader {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default PremiumLoader;
