import { Video, Clapperboard, Settings2, RefreshCw, Play, Upload } from 'lucide-react';
import { useState } from 'react';
import { useGenerationEngine } from '../../hooks/useGenerationEngine';
import { useAppState } from '../../context/AppContext';

const MOTION_PRESETS = ['Slow Zoom', 'Pan Left', 'Pan Right', 'Dolly In', 'Orbital', 'Static'];
const DURATION_OPTIONS = [3, 5, 10, 15];
const QUALITY_OPTIONS = ['720p', '1080p', '4K'];

export default function VideoView() {
  const { state } = useAppState();
  const { generateMedia } = useGenerationEngine();

  const [prompt, setPrompt] = useState('');
  const [motion, setMotion] = useState('Slow Zoom');
  const [duration, setDuration] = useState(5);
  const [quality, setQuality] = useState('1080p');
  const [fps, setFps] = useState(24);
  const [error, setError] = useState(null);
  const [generating, setGenerating] = useState(false);

  async function handleGenerate() {
    if (!prompt.trim()) return;
    setError(null);
    setGenerating(true);
    const result = await generateMedia({ type: 'video', prompt, motion, duration, quality, fps });
    if (!result.ok) setError(result.error === 'insufficient_credits'
      ? `Need 10 credits, you have ${result.available}`
      : result.error
    );
    setGenerating(false);
  }

  const recentVideos = state.mediaLibrary.filter(i => i.type === 'video');

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <Video size={18} className="text-blue-400" /> Video Frame Processor
        </h2>
        <span className="text-xs text-slate-500">10 credits / generation</span>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Config */}
        <div className="space-y-4">
          <div className="rounded-xl bg-[#161720] border border-white/5 p-4 space-y-3">
            <label className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
              <Clapperboard size={13} /> Scene Description
            </label>
            <textarea
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              placeholder="Describe the video scene, action, and mood…"
              rows={5}
              className="w-full bg-white/3 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 resize-none focus:outline-none focus:border-blue-500/60 transition-colors"
            />
          </div>

          <div className="rounded-xl bg-[#161720] border border-white/5 p-4 space-y-3">
            <label className="text-xs text-slate-400 font-medium">Camera Motion</label>
            <div className="grid grid-cols-3 gap-2">
              {MOTION_PRESETS.map(m => (
                <button
                  key={m}
                  onClick={() => setMotion(m)}
                  className={`text-xs px-3 py-2 rounded-lg border transition-all ${
                    motion === m
                      ? 'bg-blue-600/30 border-blue-500/60 text-blue-200'
                      : 'bg-white/3 border-white/5 text-slate-400 hover:border-white/15'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#161720] border border-white/5 p-4 space-y-4">
            <label className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
              <Settings2 size={13} /> Output Settings
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-slate-500 mb-2">Duration</div>
                <div className="flex gap-1">
                  {DURATION_OPTIONS.map(d => (
                    <button
                      key={d}
                      onClick={() => setDuration(d)}
                      className={`flex-1 text-xs py-1.5 rounded-lg border transition-all ${
                        duration === d ? 'bg-blue-600/30 border-blue-500/60 text-blue-200' : 'bg-white/3 border-white/5 text-slate-400'
                      }`}
                    >
                      {d}s
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 mb-2">Quality</div>
                <div className="flex gap-1">
                  {QUALITY_OPTIONS.map(q => (
                    <button
                      key={q}
                      onClick={() => setQuality(q)}
                      className={`flex-1 text-xs py-1.5 rounded-lg border transition-all ${
                        quality === q ? 'bg-blue-600/30 border-blue-500/60 text-blue-200' : 'bg-white/3 border-white/5 text-slate-400'
                      }`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>Frame Rate</span><span className="text-white">{fps} fps</span>
              </div>
              <input type="range" min={12} max={60} step={12} value={fps} onChange={e => setFps(Number(e.target.value))} className="w-full accent-blue-500" />
            </div>
          </div>

          {error && (
            <div className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-2">
              {error}
            </div>
          )}

          <button
            onClick={handleGenerate}
            disabled={!prompt.trim() || generating}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors"
          >
            {generating ? <RefreshCw size={15} className="animate-spin" /> : <Video size={15} />}
            {generating ? 'Processing Frames…' : 'Generate Video · 10cr'}
          </button>
        </div>

        {/* Preview + History */}
        <div className="space-y-4">
          <div className="rounded-xl bg-[#161720] border border-white/5 aspect-video flex items-center justify-center">
            <div className="text-center space-y-3 text-slate-600">
              <div className="w-16 h-16 rounded-full bg-white/3 flex items-center justify-center mx-auto">
                <Play size={24} className="ml-1 opacity-40" />
              </div>
              <p className="text-sm">Video preview</p>
              <p className="text-xs">Generated clips appear here</p>
            </div>
          </div>

          {recentVideos.length > 0 && (
            <div className="rounded-xl bg-[#161720] border border-white/5 p-4">
              <div className="text-xs text-slate-400 font-medium mb-3">Generated Videos</div>
              <div className="space-y-2">
                {recentVideos.slice(0, 4).map(v => (
                  <div key={v.id} className="flex items-center gap-3 p-2 rounded-lg bg-white/3 hover:bg-white/5 transition-colors cursor-pointer">
                    <div className="w-8 h-8 rounded bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                      <Video size={13} className="text-blue-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-white truncate">{v.prompt}</div>
                      <div className="text-xs text-slate-600">{v.quality} · {v.duration}s · {v.fps}fps</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
