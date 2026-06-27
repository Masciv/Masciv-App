import { Wand2, Sliders, Image, RefreshCw, Download, Ratio } from 'lucide-react';
import { useState } from 'react';
import { useGenerationEngine } from '../../hooks/useGenerationEngine';
import { useAppState } from '../../context/AppContext';

const STYLE_PRESETS = ['Photorealistic', 'Cinematic', 'Anime', 'Oil Painting', 'Neon Noir', 'Watercolor'];
const ASPECT_RATIOS = ['1:1', '16:9', '4:3', '9:16', '3:2'];

export default function ImageView() {
  const { state } = useAppState();
  const { generateMedia } = useGenerationEngine();

  const [prompt, setPrompt] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('Photorealistic');
  const [selectedRatio, setSelectedRatio] = useState('1:1');
  const [steps, setSteps] = useState(30);
  const [guidance, setGuidance] = useState(7.5);
  const [error, setError] = useState(null);
  const [generating, setGenerating] = useState(false);

  async function handleGenerate() {
    if (!prompt.trim()) return;
    setError(null);
    setGenerating(true);
    const result = await generateMedia({
      type: 'image',
      prompt,
      negativePrompt,
      style: selectedStyle,
      aspectRatio: selectedRatio,
      steps,
      guidance,
    });
    if (!result.ok) setError(result.error === 'insufficient_credits'
      ? `Insufficient credits (need 2, have ${result.available})`
      : result.error
    );
    setGenerating(false);
  }

  const recentImages = state.mediaLibrary.filter(i => i.type === 'image').slice(0, 6);

  return (
    <div className="p-6 grid grid-cols-1 xl:grid-cols-3 gap-6 h-full">
      {/* Left: Config */}
      <div className="xl:col-span-1 space-y-4">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <Image size={18} className="text-emerald-400" /> Image Studio
        </h2>

        {/* Prompt */}
        <div className="rounded-xl bg-[#161720] border border-white/5 p-4 space-y-3">
          <label className="text-xs text-slate-400 font-medium">Prompt</label>
          <textarea
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder="Describe your image in detail…"
            rows={4}
            className="w-full bg-white/3 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 resize-none focus:outline-none focus:border-purple-500/60 transition-colors"
          />
          <label className="text-xs text-slate-400 font-medium">Negative Prompt</label>
          <textarea
            value={negativePrompt}
            onChange={e => setNegativePrompt(e.target.value)}
            placeholder="What to exclude…"
            rows={2}
            className="w-full bg-white/3 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 resize-none focus:outline-none focus:border-purple-500/60 transition-colors"
          />
        </div>

        {/* Style */}
        <div className="rounded-xl bg-[#161720] border border-white/5 p-4 space-y-3">
          <label className="text-xs text-slate-400 font-medium">Style Preset</label>
          <div className="flex flex-wrap gap-2">
            {STYLE_PRESETS.map(s => (
              <button
                key={s}
                onClick={() => setSelectedStyle(s)}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                  selectedStyle === s
                    ? 'bg-purple-600/30 border-purple-500/60 text-purple-200'
                    : 'bg-white/3 border-white/5 text-slate-400 hover:border-white/15'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Aspect Ratio */}
        <div className="rounded-xl bg-[#161720] border border-white/5 p-4 space-y-3">
          <label className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
            <Ratio size={13} /> Aspect Ratio
          </label>
          <div className="flex gap-2">
            {ASPECT_RATIOS.map(r => (
              <button
                key={r}
                onClick={() => setSelectedRatio(r)}
                className={`flex-1 text-xs py-1.5 rounded-lg border transition-all ${
                  selectedRatio === r
                    ? 'bg-blue-600/30 border-blue-500/60 text-blue-200'
                    : 'bg-white/3 border-white/5 text-slate-400 hover:border-white/15'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Sliders */}
        <div className="rounded-xl bg-[#161720] border border-white/5 p-4 space-y-4">
          <label className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
            <Sliders size={13} /> Parameters
          </label>
          <div>
            <div className="flex justify-between text-xs text-slate-500 mb-1">
              <span>Inference Steps</span><span className="text-white">{steps}</span>
            </div>
            <input type="range" min={10} max={60} value={steps} onChange={e => setSteps(Number(e.target.value))} className="w-full accent-purple-500" />
          </div>
          <div>
            <div className="flex justify-between text-xs text-slate-500 mb-1">
              <span>CFG Guidance</span><span className="text-white">{guidance.toFixed(1)}</span>
            </div>
            <input type="range" min={1} max={20} step={0.5} value={guidance} onChange={e => setGuidance(Number(e.target.value))} className="w-full accent-purple-500" />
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
          className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors"
        >
          {generating ? <RefreshCw size={15} className="animate-spin" /> : <Wand2 size={15} />}
          {generating ? 'Generating…' : 'Generate Image · 2cr'}
        </button>
      </div>

      {/* Right: Canvas + Gallery */}
      <div className="xl:col-span-2 space-y-4">
        <div className="rounded-xl bg-[#161720] border border-white/5 aspect-square xl:aspect-video flex items-center justify-center">
          <div className="text-center space-y-2 text-slate-600">
            <Image size={40} className="mx-auto opacity-20" />
            <p className="text-sm">Output canvas</p>
            <p className="text-xs">Generated images will appear here</p>
          </div>
        </div>

        {recentImages.length > 0 && (
          <div>
            <div className="text-xs text-slate-500 mb-2">Recent Generations</div>
            <div className="grid grid-cols-3 gap-2">
              {recentImages.map(item => (
                <div key={item.id} className="rounded-lg bg-[#161720] border border-white/5 aspect-square flex items-center justify-center relative group overflow-hidden">
                  <div className="text-center">
                    <Image size={20} className="mx-auto text-slate-700 mb-1" />
                    <div className="text-xs text-slate-600 px-2 truncate">{item.style || item.prompt}</div>
                  </div>
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Download size={16} className="text-white" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
