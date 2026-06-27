import { Home, Film, Image, Video, User, Mic, ChevronRight, Zap, Settings } from 'lucide-react';
import { useAppState } from '../../context/AppContext';

const NAV_ITEMS = [
  { id: 'home', label: 'Studio', icon: Home },
  { id: 'director', label: 'Director', icon: Film },
  { id: 'image', label: 'Image AI', icon: Image },
  { id: 'video', label: 'Video', icon: Video },
  { id: 'character', label: 'Character', icon: User },
  { id: 'audio', label: 'Audio', icon: Mic },
];

export default function Sidebar() {
  const { state, dispatch } = useAppState();

  return (
    <aside className="w-56 flex-shrink-0 bg-[#0f1018] border-r border-white/5 flex flex-col h-full">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/5">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-violet-700 flex items-center justify-center">
            <Zap size={13} className="text-white" />
          </div>
          <span className="font-semibold text-white tracking-tight">Masciv</span>
        </div>
        <div className="text-xs text-slate-600 mt-1.5 truncate">{state.activeWorkspace}</div>
      </div>

      {/* Credits mini-bar */}
      <div className="px-4 py-3 border-b border-white/5">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-slate-500">Credits</span>
          <span className="text-xs font-mono text-white">{state.availableCredits.toLocaleString()}</span>
        </div>
        <div className="w-full h-1 rounded-full bg-white/5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-purple-600 to-violet-400 transition-all duration-500"
            style={{ width: `${Math.min(100, (state.availableCredits / 15000) * 100)}%` }}
          />
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = state.activeView === id;
          return (
            <button
              key={id}
              onClick={() => dispatch({ type: 'SET_VIEW', payload: id })}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all group ${
                active
                  ? 'bg-purple-600/20 text-white border border-purple-500/25'
                  : 'text-slate-500 hover:text-slate-200 hover:bg-white/5 border border-transparent'
              }`}
            >
              <Icon size={15} className={active ? 'text-purple-400' : ''} />
              <span className="flex-1 text-left font-medium">{label}</span>
              {active && <ChevronRight size={12} className="text-purple-400 opacity-60" />}
            </button>
          );
        })}
      </nav>

      {/* Active jobs badge */}
      {state.activeJobs.length > 0 && (
        <div className="mx-3 mb-3 rounded-lg bg-blue-500/10 border border-blue-500/20 px-3 py-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-blue-300 font-medium">Generating</span>
            <span className="text-xs bg-blue-500/30 text-blue-200 px-1.5 py-0.5 rounded-full">
              {state.activeJobs.length}
            </span>
          </div>
          <div className="space-y-1 mt-2">
            {state.activeJobs.slice(0, 2).map(job => (
              <div key={job.id}>
                <div className="flex justify-between text-xs text-slate-500 mb-0.5">
                  <span className="capitalize">{job.type}</span>
                  <span>{job.progress}%</span>
                </div>
                <div className="w-full h-1 rounded-full bg-white/5">
                  <div
                    className="h-full rounded-full bg-blue-500 transition-all duration-300"
                    style={{ width: `${job.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bottom */}
      <div className="px-2 pb-3 border-t border-white/5 pt-3">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-600 hover:text-slate-300 hover:bg-white/5 transition-all">
          <Settings size={14} />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}
