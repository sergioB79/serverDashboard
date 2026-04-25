import { cache } from '../services/cache.js';
import { eventBus } from '../services/eventBus.js';
import { fetchNews } from '../services/apiClients.js';

export async function runNewsJob() {
  const news = await fetchNews();
  cache.putNews(news);
  eventBus.publish('news', news);
}
