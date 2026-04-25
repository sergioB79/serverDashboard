import { cache } from '../services/cache.js';
import { eventBus } from '../services/eventBus.js';
import { fetchWeather } from '../services/apiClients.js';

export async function runWeatherJob() {
  const weather = await fetchWeather(process.env.OPEN_METEO_LAT ?? '38.7223', process.env.OPEN_METEO_LON ?? '-9.1393');
  cache.putSingleton('weather_cache', weather);
  eventBus.publish('weather', weather);
}
