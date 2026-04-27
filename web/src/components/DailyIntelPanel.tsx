import { Panel } from './Panel';

export function DailyIntelPanel({ facts }: { facts: Record<string, any> }) {
  return (
    <Panel>
      <h2 className="mb-3 text-lg font-semibold text-cyan-200">Daily Intelligence</h2>
      <div className="space-y-2 text-sm">
        <Card title="Daily Fact" value={facts.fact} />
        <Card title="On This Day" value={facts.onThisDay} />
        <Card title="Word" value={facts.word ? `${facts.word.term}: ${facts.word.meaning}` : undefined} />
        <Card title="Quote" value={facts.quote} />
      </div>
    </Panel>
  );
}

function Card({ title, value }: { title: string; value?: string }) {
  return (
    <div className="rounded-xl bg-black/20 p-2">
      <p className="text-xs uppercase text-cyan-300">{title}</p>
      <p>{value ?? 'Loading...'}</p>
    </div>
  );
}
