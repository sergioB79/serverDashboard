import { PropsWithChildren } from 'react';

export function Panel({ children }: PropsWithChildren) {
  return <section className="rounded-2xl border border-white/15 bg-panel p-4 shadow-glow backdrop-blur-xl">{children}</section>;
}
