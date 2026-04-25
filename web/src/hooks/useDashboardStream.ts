import { useEffect, useMemo, useState } from 'react';
import { Snapshot } from '../types/dashboard';

const emptyState: Snapshot = {
  markets: [],
  news: [],
  weather: {},
  facts: {},
  system: {},
  docker: [],
  alerts: []
};

export function useDashboardStream() {
  const [state, setState] = useState<Snapshot>(emptyState);

  useEffect(() => {
    fetch('/api/snapshot')
      .then((res) => res.json())
      .then((data) => setState((prev) => ({ ...prev, ...data })))
      .catch(() => undefined);

    const stream = new EventSource('/events');

    const merge = (key: keyof Snapshot) => (event: MessageEvent) => {
      const payload = JSON.parse(event.data);
      setState((prev) => ({ ...prev, [key]: payload }));
    };

    stream.addEventListener('snapshot', (event) => {
      const payload = JSON.parse((event as MessageEvent).data);
      setState(payload);
    });
    stream.addEventListener('markets', merge('markets'));
    stream.addEventListener('news', merge('news'));
    stream.addEventListener('weather', merge('weather'));
    stream.addEventListener('facts', merge('facts'));
    stream.addEventListener('system', merge('system'));
    stream.addEventListener('docker', merge('docker'));

    return () => stream.close();
  }, []);

  return useMemo(() => state, [state]);
}
