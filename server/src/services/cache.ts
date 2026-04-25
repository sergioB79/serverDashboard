import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SERVER_ROOT = path.resolve(__dirname, '..', '..');
const REPO_ROOT = path.resolve(SERVER_ROOT, '..');
const DB_PATH = path.resolve(REPO_ROOT, 'data', 'dashboard.db');
const SCHEMA_PATH = path.resolve(SERVER_ROOT, 'src', 'db', 'schema.sql');

export type Snapshot = {
  markets: unknown[];
  news: unknown[];
  weather: Record<string, unknown>;
  facts: Record<string, unknown>;
  system: Record<string, unknown>;
  docker: unknown[];
  alerts: unknown[];
};

fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
const db = new Database(DB_PATH);

db.exec(fs.readFileSync(SCHEMA_PATH, 'utf8'));

const now = () => new Date().toISOString();

export const cache = {
  putSingleton(table: string, payload: unknown) {
    db.prepare(
      `INSERT INTO ${table} (id, payload_json, updated_at)
       VALUES (1, @payload, @updatedAt)
       ON CONFLICT(id) DO UPDATE SET payload_json=excluded.payload_json, updated_at=excluded.updated_at`
    ).run({ payload: JSON.stringify(payload), updatedAt: now() });
  },

  getSingleton<T>(table: string, fallback: T): T {
    const row = db.prepare(`SELECT payload_json FROM ${table} WHERE id = 1`).get() as
      | { payload_json: string }
      | undefined;
    return row ? (JSON.parse(row.payload_json) as T) : fallback;
  },

  putMarkets(items: unknown[]) {
    const deleteStmt = db.prepare('DELETE FROM market_ticks');
    const insertStmt = db.prepare(
      `INSERT INTO market_ticks (symbol, price, change_percent, series_json, market_status, updated_at)
       VALUES (@symbol, @price, @changePercent, @seriesJson, @marketStatus, @updatedAt)`
    );
    const tx = db.transaction((data: any[]) => {
      deleteStmt.run();
      for (const item of data) {
        insertStmt.run({
          symbol: item.symbol,
          price: item.price,
          changePercent: item.changePercent,
          seriesJson: JSON.stringify(item.series),
          marketStatus: item.marketStatus,
          updatedAt: now()
        });
      }
    });
    tx(items as any[]);
  },

  getMarkets() {
    const rows = db
      .prepare('SELECT symbol, price, change_percent, series_json, market_status, updated_at FROM market_ticks')
      .all() as any[];
    return rows.map((row) => ({
      symbol: row.symbol,
      price: row.price,
      changePercent: row.change_percent,
      series: JSON.parse(row.series_json),
      marketStatus: row.market_status,
      updatedAt: row.updated_at
    }));
  },

  putNews(items: unknown[]) {
    const deleteStmt = db.prepare('DELETE FROM news_articles');
    const insertStmt = db.prepare(
      `INSERT INTO news_articles (headline, source, category, summary, url, published_at, updated_at)
       VALUES (@headline, @source, @category, @summary, @url, @publishedAt, @updatedAt)`
    );
    const tx = db.transaction((data: any[]) => {
      deleteStmt.run();
      for (const item of data) {
        insertStmt.run({
          headline: item.headline,
          source: item.source,
          category: item.category,
          summary: item.summary,
          url: item.url,
          publishedAt: item.publishedAt,
          updatedAt: now()
        });
      }
    });
    tx(items as any[]);
  },

  getNews() {
    return db
      .prepare(
        'SELECT headline, source, category, summary, url, published_at, updated_at FROM news_articles ORDER BY published_at DESC LIMIT 24'
      )
      .all();
  },

  pushAlert(severity: string, message: string) {
    db.prepare('INSERT INTO alerts (severity, message, created_at) VALUES (?, ?, ?)').run(severity, message, now());
  },

  getAlerts() {
    return db.prepare('SELECT severity, message, created_at FROM alerts ORDER BY created_at DESC LIMIT 20').all();
  },

  snapshot(): Snapshot {
    return {
      markets: this.getMarkets(),
      news: this.getNews(),
      weather: this.getSingleton('weather_cache', {}),
      facts: this.getSingleton('daily_facts', {}),
      system: this.getSingleton('system_metrics', {}),
      docker: this.getSingleton('docker_status', []),
      alerts: this.getAlerts()
    };
  }
};
