import { cache } from '../services/cache.js';
import { eventBus } from '../services/eventBus.js';
import { fetchDailyFacts } from '../services/apiClients.js';

export async function runFactsJob() {
  const facts = await fetchDailyFacts();
  cache.putSingleton('daily_facts', facts);
  eventBus.publish('facts', facts);
}
