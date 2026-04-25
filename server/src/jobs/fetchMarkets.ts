import { cache } from '../services/cache.js';
import { eventBus } from '../services/eventBus.js';
import { fetchMarkets } from '../services/apiClients.js';

export async function runMarketJob() {
  const data = await fetchMarkets();
  cache.putMarkets(data);
  eventBus.publish('markets', data);
}
