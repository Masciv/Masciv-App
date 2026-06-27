import { Film, Image, Video, User, Mic, Zap, Bell } from 'lucide-react';
import { useAppState } from '../../context/AppContext';

const TOOL_MODES = [
  { id: 'director', label: 'Director', icon: Film },
  { id: 'image', label: 'Image', icon: Image },
  { id: 'video', label: 'Video', icon: Video },
  { id: 'character', label: 'Character', icon: User },
  { id: 'audio', label: 'Audio', icon: Mic },
];

const VIEW_LABELS = {
  home: 'Studio Canvas',
  director: 'Director Timeline',
  image: 'Image Studio',
  video: 'Video Processor',
  character: 'Character Lab',
  audio: 'Audio Forge',
};

export default function TopBar() {
  const { state, dispatch } = useAppState();

  return (
    <header className="h-14 bg-[#0f1018] border-b border-white/5 flex items-center px-5 gap-4 flex-shrink-0">
      {/* View title */}
      <div className="text-sm font-medium text-white w-40 flex-shrink-0">
        {VIEW_LABELS[state.activeView] ?? 'Studio'}
      </div>

      {/* Tool mode pill selector */}
      <div className="flex-1 flex items-center justify-center">
        <div className="flex items-center gap-1 bg-white/5 rounded-xl p-1 border border-white/5">
          {TOOL_MODES.map(({ id, label, icon: Icon }) => {
            const active = state.activeToolMode === id;
            return (
              <button
                key={id}
                onClick={() => dispatch({ type: 'SET_TOOL_MODE', payload: id })}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  active
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40'
                    : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <Icon size={12} />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: credits + notifications */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <div className="flex items-center gap-1.5 bg-yellow-500/10 border border-yellow-500/20 rounded-lg px-3 py-1.5">
          <Zap size={12} className="text-yellow-400" />
          <span className="text-xs font-mono text-yellow-300">{state.availableCredits.toLocaleString()}</span>
        </div>
        <button className="relative w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-slate-500 hover:text-slate-300 transition-colors">
          <Bell size={15} />
          {state.activeJobs.length > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-purple-500" />
          )}
        </button>
      </div>
    </header>
  );
}
