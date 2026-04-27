export type Market = {
  symbol: string;
  price: number;
  changePercent: number;
  series: number[];
  marketStatus: string;
};

export type NewsItem = {
  headline: string;
  source: string;
  category: string;
  summary: string;
  published_at?: string;
  publishedAt?: string;
};

export type Weather = {
  city?: string;
  current?: {
    temperature_2m: number;
    apparent_temperature: number;
    precipitation_probability: number;
    wind_speed_10m: number;
    uv_index: number;
  };
  hourly?: {
    time: string[];
    temperature: number[];
    rain: number[];
  };
  daily?: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_sum: number[];
  };
};

export type Snapshot = {
  markets: Market[];
  news: NewsItem[];
  weather: Weather;
  facts: Record<string, any>;
  system: Record<string, any>;
  docker: Array<Record<string, any>>;
  alerts: Array<Record<string, any>>;
};
