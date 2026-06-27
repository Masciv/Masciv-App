import { Play, Pause, SkipBack, SkipForward, Plus, Layers, Music, Video, Mic } from 'lucide-react';
import { useState } from 'react';
import { useGenerationEngine } from '../../hooks/useGenerationEngine';

const TRACK_DEFS = [
  { id: 'video', label: 'Video', icon: Video, color: 'bg-blue-500', lightColor: 'bg-blue-500/20' },
  { id: 'audio', label: 'Audio', icon: Music, color: 'bg-emerald-500', lightColor: 'bg-emerald-500/20' },
  { id: 'voice', label: 'Voice', icon: Mic, color: 'bg-amber-500', lightColor: 'bg-amber-500/20' },
  { id: 'fx', label: 'FX', icon: Layers, color: 'bg-purple-500', lightColor: 'bg-purple-500/20' },
];

const MOCK_CLIPS = {
  video: [{ id: 1, start: 0, span: 3, label: 'Scene 01' }, { id: 2, start: 4, span: 2, label: 'Scene 02' }, { id: 3, start: 7, span: 4, label: 'Scene 03' }],
  audio: [{ id: 1, start: 0, span: 10, label: 'BG Music' }],
  voice: [{ id: 1, start: 1, span: 2, label: 'VO Intro' }, { id: 2, start: 5, span: 3, label: 'VO Mid' }],
  fx: [{ id: 1, start: 3, span: 1, label: 'Transition' }, { id: 2, start: 7, span: 1, label: 'Flash' }],
};

const TOTAL_BEATS = 12;

export default function DirectorView() {
  const [playing, setPlaying] = useState(false);
  const [playhead, setPlayhead] = useState(0);
  const { generateMedia } = useGenerationEngine();

  return (
    <div className="p-6 space-y-4 h-full">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Director Timeline</h2>
        <button
          onClick={() => generateMedia({ type: 'director', prompt: 'Cinematic sequence' })}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-sm transition-colors"
        >
          <Plus size={14} /> Generate Scene
        </button>
      </div>

      {/* Transport */}
      <div className="rounded-xl bg-[#161720] border border-white/5 p-4 flex items-center gap-4">
        <button onClick={() => setPlayhead(0)} className="text-slate-400 hover:text-white transition-colors">
          <SkipBack size={18} />
        </button>
        <button
          onClick={() => setPlaying(p => !p)}
          className="w-9 h-9 rounded-full bg-purple-600 hover:bg-purple-500 flex items-center justify-center text-white transition-colors"
        >
          {playing ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
        </button>
        <button className="text-slate-400 hover:text-white transition-colors">
          <SkipForward size={18} />
        </button>
        <div className="flex-1 mx-2">
          <input
            type="range" min={0} max={TOTAL_BEATS} value={playhead}
            onChange={e => setPlayhead(Number(e.target.value))}
            className="w-full accent-purple-500"
          />
        </div>
        <span className="text-xs font-mono text-slate-400">
          {String(Math.floor(playhead / 4)).padStart(2, '0')}:{String((playhead % 4) * 15).padStart(2, '0')}
        </span>
      </div>

      {/* Timeline */}
      <div className="rounded-xl bg-[#161720] border border-white/5 overflow-hidden">
        {/* Beat ruler */}
        <div className="flex border-b border-white/5 pl-24">
          {Array.from({ length: TOTAL_BEATS }).map((_, i) => (
            <div key={i} className="flex-1 text-center text-xs text-slate-600 py-1.5 border-r border-white/5">
              {i + 1}
            </div>
          ))}
        </div>

        {/* Tracks */}
        {TRACK_DEFS.map(({ id, label, icon: Icon, color, lightColor }) => (
          <div key={id} className="flex items-stretch border-b border-white/5 last:border-0 h-12">
            {/* Track label */}
            <div className="w-24 flex-shrink-0 flex items-center gap-2 px-3 border-r border-white/5">
              <Icon size={13} className="text-slate-500" />
              <span className="text-xs text-slate-400">{label}</span>
            </div>
            {/* Clip lane */}
            <div className="flex-1 relative">
              {(MOCK_CLIPS[id] || []).map(clip => (
                <div
                  key={clip.id}
                  className={`absolute top-1.5 bottom-1.5 rounded ${lightColor} border border-white/10 flex items-center px-2 cursor-pointer hover:brightness-125 transition-all`}
                  style={{ left: `${(clip.start / TOTAL_BEATS) * 100}%`, width: `${(clip.span / TOTAL_BEATS) * 100}%` }}
                >
                  <span className="text-xs text-white/70 truncate">{clip.label}</span>
                </div>
              ))}
              {/* Playhead */}
              <div
                className="absolute top-0 bottom-0 w-px bg-purple-500 pointer-events-none"
                style={{ left: `${(playhead / TOTAL_BEATS) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
