import { useEffect, useState } from 'react';
import { Activity, CloudSun, Server } from 'lucide-react';
import { Panel } from './Panel';
import { Weather } from '../types/dashboard';

export function ClockBar({ weather, cpu }: { weather: Weather; cpu?: number }) {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Panel>
      <div className="grid grid-cols-12 items-center gap-3">
        <div className="col-span-5">
          <p className="text-5xl font-semibold tracking-widest">{now.toLocaleTimeString()}</p>
          <p className="text-sm text-cyan-100/80">{now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>
        <div className="col-span-3 flex items-center gap-2 text-sm"><CloudSun className="h-4 w-4 text-cyan-300" /> Lisbon {weather.current?.temperature_2m ?? '--'}°C</div>
        <div className="col-span-2 flex items-center gap-2 text-sm"><Server className="h-4 w-4 text-emerald-300" /> Server Online</div>
        <div className="col-span-2 flex items-center gap-2 text-sm"><Activity className="h-4 w-4 text-purple-300" /> CPU {cpu ?? '--'}%</div>
      </div>
    </Panel>
  );
}
