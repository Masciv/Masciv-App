import { AppProvider } from './context/AppContext';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import CentralViewRouter from './components/CentralViewRouter';

function App() {
  return (
    <AppProvider>
      <div className="flex w-full h-screen overflow-hidden bg-[#0d0e14]">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <TopBar />
          <CentralViewRouter />
        </div>
      </div>
    </AppProvider>
  );
}

export default App
