import { ClockBar } from './components/ClockBar';
import { DailyIntelPanel } from './components/DailyIntelPanel';
import { GlobeVisual } from './components/GlobeVisual';
import { MarketPanel } from './components/MarketPanel';
import { NewsPanel } from './components/NewsPanel';
import { SystemPanel } from './components/SystemPanel';
import { WeatherPanel } from './components/WeatherPanel';
import { useDashboardStream } from './hooks/useDashboardStream';

export default function App() {
  const state = useDashboardStream();

  return (
    <main className="min-h-screen bg-[#070a13] p-4 text-slate-100">
      <div className="mx-auto grid max-w-[1800px] grid-cols-12 gap-4">
        <div className="col-span-12">
          <ClockBar weather={state.weather} cpu={state.system.cpu} />
        </div>
        <div className="col-span-3 space-y-4">
          <MarketPanel markets={state.markets} />
          <SystemPanel system={state.system} docker={state.docker} />
        </div>
        <div className="col-span-6">
          <GlobeVisual />
        </div>
        <div className="col-span-3 space-y-4">
          <NewsPanel news={state.news} />
          <DailyIntelPanel facts={state.facts} />
        </div>
        <div className="col-span-12">
          <WeatherPanel weather={state.weather} />
        </div>
      </div>
    </main>
  );
}
