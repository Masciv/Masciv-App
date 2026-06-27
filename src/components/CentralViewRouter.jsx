import { useAppState } from '../context/AppContext';
import HomeView from './views/HomeView';
import DirectorView from './views/DirectorView';
import ImageView from './views/ImageView';
import VideoView from './views/VideoView';

function PlaceholderView({ label }) {
  return (
    <div className="flex-1 flex items-center justify-center text-slate-600">
      <div className="text-center space-y-2">
        <div className="text-4xl opacity-20">◈</div>
        <p className="text-sm">{label} workspace</p>
        <p className="text-xs">Coming soon</p>
      </div>
    </div>
  );
}

const VIEW_MAP = {
  home: HomeView,
  director: DirectorView,
  image: ImageView,
  video: VideoView,
  character: () => <PlaceholderView label="Character" />,
  audio: () => <PlaceholderView label="Audio" />,
};

export default function CentralViewRouter() {
  const { state } = useAppState();
  const View = VIEW_MAP[state.activeView] ?? VIEW_MAP.home;
  return (
    <div className="flex-1 overflow-y-auto">
      <View />
    </div>
  );
}
