type MarketRecord = {
  symbol: string;
  price: number;
  changePercent: number;
  series: number[];
  marketStatus: string;
};

const toFixedNumber = (value: number, digits = 2) => Number(value.toFixed(digits));
const randomRange = (min: number, max: number) => Math.random() * (max - min) + min;

const FOREX_SYMBOLS = ['EUR/USD', 'GBP/USD', 'USD/JPY', 'EUR/GBP'] as const;
const CRYPTO_SYMBOLS = ['BTC/USD', 'ETH/USD'] as const;
const SYNTHETIC_SYMBOLS = ['S&P 500', 'NASDAQ', 'Gold', 'Oil'] as const;

async function fetchFrankfurterPair(pair: string): Promise<number> {
  const [base, quote] = pair.split('/');
  const res = await fetch(`https://api.frankfurter.app/latest?from=${base}&to=${quote}`);
  if (!res.ok) {
    throw new Error(`Frankfurter ${pair} failed: ${res.status}`);
  }
  const data = (await res.json()) as { rates: Record<string, number> };
  return data.rates[quote];
}

async function fetchCoinGecko(coinId: string): Promise<number> {
  const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=usd`);
  if (!res.ok) {
    throw new Error(`CoinGecko ${coinId} failed: ${res.status}`);
  }
  const data = (await res.json()) as Record<string, { usd: number }>;
  return data[coinId].usd;
}

function withSeries(symbol: string, price: number, marketStatus: string): MarketRecord {
  const baseline = price || randomRange(20, 5000);
  const series = Array.from({ length: 20 }).map((_, index) =>
    toFixedNumber(baseline + Math.sin(index / 2) * (baseline * 0.004) + randomRange(-(baseline * 0.002), baseline * 0.002), 4)
  );
  const open = series[0] || baseline;
  const changePercent = toFixedNumber(((baseline - open) / open) * 100);

  return {
    symbol,
    price: toFixedNumber(baseline, baseline < 10 ? 4 : 2),
    changePercent,
    series,
    marketStatus
  };
}

function syntheticMarket(symbol: string): MarketRecord {
  const base = 300 + randomRange(-25, 25);
  return withSeries(symbol, base, 'OPEN');
}

export async function fetchMarkets() {
  try {
    const forexRates = await Promise.all(FOREX_SYMBOLS.map((pair) => fetchFrankfurterPair(pair)));
    const [btc, eth] = await Promise.all([fetchCoinGecko('bitcoin'), fetchCoinGecko('ethereum')]);

    const forexData = FOREX_SYMBOLS.map((symbol, idx) => withSeries(symbol, forexRates[idx], 'OPEN'));
    const cryptoData = [withSeries('BTC/USD', btc, 'OPEN 24/7'), withSeries('ETH/USD', eth, 'OPEN 24/7')];
    const synthetic = SYNTHETIC_SYMBOLS.map((symbol) => syntheticMarket(symbol));

    return [...forexData, ...cryptoData, ...synthetic];
  } catch {
    return [
      ...FOREX_SYMBOLS.map((symbol) => syntheticMarket(symbol)),
      ...CRYPTO_SYMBOLS.map((symbol) => withSeries(symbol, randomRange(1800, 80000), 'OPEN 24/7')),
      ...SYNTHETIC_SYMBOLS.map((symbol) => syntheticMarket(symbol))
    ];
  }
}

export async function fetchNews() {
  const key = process.env.NEWSAPI_KEY;
  if (!key) {
    return Array.from({ length: 12 }).map((_, index) => {
      const categories = ['Breaking', 'Finance', 'Technology', 'World', 'Portugal / Europe'];
      return {
        headline: `Signal ${index + 1}: ${categories[index % categories.length]} pulse update`,
        source: ['Reuters', 'Bloomberg', 'Financial Times', 'Euronews'][index % 4],
        category: categories[index % categories.length],
        summary: 'Concise market-moving summary for at-a-glance wallpaper consumption.',
        url: 'https://example.com/story',
        publishedAt: new Date(Date.now() - index * 1000 * 60 * 18).toISOString()
      };
    });
  }

  const res = await fetch(
    `https://newsapi.org/v2/top-headlines?language=en&pageSize=20&apiKey=${encodeURIComponent(key)}`
  );
  if (!res.ok) {
    throw new Error(`News API failed: ${res.status}`);
  }
  const data = (await res.json()) as {
    articles: Array<{ title: string; source?: { name?: string }; url?: string; publishedAt?: string; description?: string }>;
  };

  return data.articles.map((article, index) => ({
    headline: article.title,
    source: article.source?.name ?? 'Unknown',
    category: ['Breaking', 'Finance', 'Technology', 'World'][index % 4],
    summary: article.description ?? 'No summary.',
    url: article.url ?? '',
    publishedAt: article.publishedAt ?? new Date().toISOString()
  }));
}

export async function fetchDailyFacts() {
  const today = new Date().toISOString().slice(0, 10);
  return {
    date: today,
    fact: 'Lisbon became Europe\'s second-oldest capital city after Athens.',
    onThisDay: 'In 1990, the Hubble Space Telescope was launched into orbit.',
    word: { term: 'Serendipity', meaning: 'A fortunate accidental discovery.' },
    quote: 'The best way to predict the future is to invent it. — Alan Kay',
    spaceFact: 'A day on Venus is longer than its year.'
  };
}

export async function fetchWeather(lat: string, lon: string) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: 'temperature_2m,apparent_temperature,precipitation_probability,wind_speed_10m,uv_index',
    hourly: 'temperature_2m,precipitation_probability',
    daily: 'temperature_2m_max,temperature_2m_min,precipitation_sum',
    timezone: 'Europe/Lisbon',
    forecast_days: '3'
  });

  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`Open-Meteo failed: ${res.status}`);
  }

  const data = await res.json();
  return {
    city: 'Lisbon',
    current: data.current,
    hourly: {
      time: data.hourly.time.slice(0, 12),
      temperature: data.hourly.temperature_2m.slice(0, 12),
      rain: data.hourly.precipitation_probability.slice(0, 12)
    },
    daily: data.daily
  };
}
