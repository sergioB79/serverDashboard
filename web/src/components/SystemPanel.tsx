import { Panel } from './Panel';

export function SystemPanel({ system, docker }: { system: Record<string, any>; docker: Array<Record<string, any>> }) {
  return (
    <Panel>
      <h2 className="mb-3 text-lg font-semibold text-cyan-200">Server / Homelab</h2>
      <div className="mb-3 grid grid-cols-3 gap-2 text-sm">
        <Stat label="CPU" value={`${system.cpu ?? '--'}%`} />
        <Stat label="RAM" value={`${system.ram ?? '--'}%`} />
        <Stat label="Disk" value={`${system.disk ?? '--'}%`} />
        <Stat label="RX" value={`${Math.round((system.network?.rx ?? 0) / 1024)} KB/s`} />
        <Stat label="TX" value={`${Math.round((system.network?.tx ?? 0) / 1024)} KB/s`} />
        <Stat label="Uptime" value={`${Math.round((system.uptime ?? 0) / 3600)}h`} />
      </div>
      <div className="space-y-1 text-xs">
        {docker.slice(0, 6).map((container, index) => (
          <div key={`${container.name}-${index}`} className="flex items-center justify-between rounded-lg bg-black/20 px-2 py-1">
            <span>{container.name}</span>
            <span className={container.state === 'running' ? 'text-emerald-300' : 'text-amber-300'}>{container.status}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-black/20 p-2 text-center">
      <p className="text-[10px] uppercase text-slate-400">{label}</p>
      <p>{value}</p>
    </div>
  );
}
