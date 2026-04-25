import { Panel } from './Panel';
import { NewsItem } from '../types/dashboard';

export function NewsPanel({ news }: { news: NewsItem[] }) {
  return (
    <Panel>
      <h2 className="mb-3 text-lg font-semibold text-cyan-200">News Feed</h2>
      <div className="space-y-2">
        {news.slice(0, 8).map((item, index) => (
          <article key={`${item.headline}-${index}`} className="rounded-xl bg-black/20 p-2">
            <p className="text-xs uppercase text-cyan-300">{item.category}</p>
            <p className="text-sm font-medium">{item.headline}</p>
            <p className="text-xs text-slate-300">{item.source} · {new Date(item.publishedAt ?? item.published_at ?? Date.now()).toLocaleTimeString()}</p>
          </article>
        ))}
      </div>
    </Panel>
  );
}
