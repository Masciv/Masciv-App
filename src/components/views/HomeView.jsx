import { Sparkles, Image, Video, Mic, Users, TrendingUp, Clock, Zap } from 'lucide-react';
import { useAppState } from '../../context/AppContext';
import { useGenerationEngine } from '../../hooks/useGenerationEngine';

const STAT_CARDS = [
  { label: 'Assets Generated', value: '1,284', icon: Sparkles, color: 'text-purple-400', bg: 'bg-purple-400/10' },
  { label: 'Videos Rendered', value: '47', icon: Video, color: 'text-blue-400', bg: 'bg-blue-400/10' },
  { label: 'Images Created', value: '918', icon: Image, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  { label: 'Audio Clips', value: '319', icon: Mic, color: 'text-amber-400', bg: 'bg-amber-400/10' },
];

export default function HomeView() {
  const { state, dispatch } = useAppState();
  const { generateMedia, costMatrix } = useGenerationEngine();

  const creditPercent = Math.min(100, (state.availableCredits / 15000) * 100);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Studio Dashboard</h1>
          <p className="text-sm text-slate-400 mt-0.5">Workspace: {state.activeWorkspace}</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-medium border border-purple-500/30">
          {state.userTier.toUpperCase()}
        </span>
      </div>

      {/* Credit Pipeline */}
      <div className="rounded-xl bg-[#161720] border border-white/5 p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Zap size={16} className="text-yellow-400" />
            <span className="text-sm font-medium text-white">Credit Pipeline</span>
          </div>
          <span className="text-sm font-mono text-white">
            {state.availableCredits.toLocaleString()} <span className="text-slate-500">/ 15,000</span>
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-white/5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-purple-600 to-violet-400 transition-all duration-500"
            style={{ width: `${creditPercent}%` }}
          />
        </div>
        <div className="flex gap-4 mt-3">
          {Object.entries(costMatrix).map(([type, cost]) => (
            <div key={type} className="text-xs text-slate-500">
              <span className="text-slate-300 capitalize">{type}</span> · {cost}cr
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
        {STAT_CARDS.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="rounded-xl bg-[#161720] border border-white/5 p-4">
            <div className={`inline-flex p-2 rounded-lg ${bg} mb-3`}>
              <Icon size={16} className={color} />
            </div>
            <div className="text-xl font-semibold text-white">{value}</div>
            <div className="text-xs text-slate-500 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Active Jobs */}
      <div className="rounded-xl bg-[#161720] border border-white/5 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Clock size={15} className="text-slate-400" />
          <span className="text-sm font-medium text-white">Active Generation Queue</span>
          {state.activeJobs.length > 0 && (
            <span className="ml-auto text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full">
              {state.activeJobs.length} running
            </span>
          )}
        </div>

        {state.activeJobs.length === 0 ? (
          <div className="text-center py-8 text-slate-600 text-sm">
            No active jobs — trigger a generation to see live progress
          </div>
        ) : (
          <div className="space-y-3">
            {state.activeJobs.map(job => (
              <div key={job.id} className="rounded-lg bg-white/3 border border-white/5 p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium capitalize text-slate-300">{job.type}</span>
                    <span className="text-xs text-slate-600 truncate max-w-40">{job.prompt}</span>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    job.status === 'processing' ? 'bg-blue-500/20 text-blue-300' : 'bg-slate-500/20 text-slate-400'
                  }`}>
                    {job.status}
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                    style={{ width: `${job.progress}%`, animation: job.status === 'processing' ? 'progress-pulse 1.5s ease infinite' : 'none' }}
                  />
                </div>
                <div className="text-xs text-slate-600 mt-1">{job.progress}%</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Generate */}
      <div className="rounded-xl bg-[#161720] border border-white/5 p-5">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={15} className="text-slate-400" />
          <span className="text-sm font-medium text-white">Quick Generate</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {['image', 'video', 'audio', 'director'].map(type => (
            <button
              key={type}
              onClick={() => generateMedia({ type, prompt: `Sample ${type} generation` })}
              className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm text-slate-300 hover:text-white border border-white/5 hover:border-white/10 transition-all capitalize"
            >
              + {type}
            </button>
          ))}
        </div>
      </div>

      {/* Library */}
      {state.mediaLibrary.length > 0 && (
        <div className="rounded-xl bg-[#161720] border border-white/5 p-5">
          <div className="text-sm font-medium text-white mb-3">Recent Library Items</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2">
            {state.mediaLibrary.slice(0, 8).map(item => (
              <div key={item.id} className="rounded-lg bg-white/3 border border-white/5 p-3 text-xs">
                <div className="capitalize text-slate-400 font-medium">{item.type}</div>
                <div className="text-slate-600 truncate mt-0.5">{item.prompt}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
