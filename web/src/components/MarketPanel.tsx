import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import { Panel } from './Panel';
import { Market } from '../types/dashboard';

export function MarketPanel({ markets }: { markets: Market[] }) {
  return (
    <Panel>
      <h2 className="mb-3 text-lg font-semibold text-cyan-200">Forex / Markets</h2>
      <div className="space-y-2">
        {markets.map((market) => (
          <div key={market.symbol} className="grid grid-cols-12 items-center gap-2 rounded-xl bg-black/20 p-2">
            <div className="col-span-4 text-xs">{market.symbol}</div>
            <div className="col-span-2 text-right text-sm">{market.price}</div>
            <div className={`col-span-2 text-right text-xs ${market.changePercent >= 0 ? 'text-emerald-300' : 'text-rose-300'}`}>
              {market.changePercent}%
            </div>
            <div className="col-span-3 h-8">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={market.series.map((value, i) => ({ i, value }))}>
                  <Area dataKey="value" stroke="#22d3ee" fill="#0891b2" fillOpacity={0.25} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="col-span-1 text-[10px] text-cyan-100/70">{market.marketStatus}</div>
          </div>
        ))}
      </div>
    </Panel>
  );
}
