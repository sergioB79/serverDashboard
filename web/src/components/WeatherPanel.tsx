import { Line, LineChart, ResponsiveContainer } from 'recharts';
import { Panel } from './Panel';
import { Weather } from '../types/dashboard';

export function WeatherPanel({ weather }: { weather: Weather }) {
  const hourly = (weather.hourly?.time ?? []).map((time, index) => ({
    time: new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    temp: weather.hourly?.temperature[index],
    rain: weather.hourly?.rain[index]
  }));

  return (
    <Panel>
      <h2 className="mb-3 text-lg font-semibold text-cyan-200">Lisbon Weather</h2>
      <div className="mb-3 grid grid-cols-5 gap-2 text-sm">
        <Stat label="Temp" value={`${weather.current?.temperature_2m ?? '--'}°C`} />
        <Stat label="Feels" value={`${weather.current?.apparent_temperature ?? '--'}°C`} />
        <Stat label="Rain" value={`${weather.current?.precipitation_probability ?? '--'}%`} />
        <Stat label="Wind" value={`${weather.current?.wind_speed_10m ?? '--'} km/h`} />
        <Stat label="UV" value={weather.current?.uv_index ?? '--'} />
      </div>
      <div className="h-28">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={hourly}>
            <Line dataKey="temp" stroke="#22d3ee" dot={false} />
            <Line dataKey="rain" stroke="#818cf8" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg bg-black/20 p-2 text-center">
      <p className="text-[10px] uppercase text-slate-400">{label}</p>
      <p>{value}</p>
    </div>
  );
}
