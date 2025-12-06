CREATE TABLE stocks (
  id SERIAL PRIMARY KEY,
  symbol VARCHAR(20) UNIQUE,
  name VARCHAR(100)
);

CREATE TABLE candles (
  id BIGSERIAL PRIMARY KEY,
  stock_id INT REFERENCES stocks(id),
  timeframe VARCHAR(10), -- 1m, 5m, 1h, 4h
  time TIMESTAMP,
  open NUMERIC,
  high NUMERIC,
  low NUMERIC,
  close NUMERIC,
  volume BIGINT
);

CREATE TABLE analysis_cache (
  id BIGSERIAL PRIMARY KEY,
  stock_id INT,
  timeframe VARCHAR(10),
  time TIMESTAMP,
  data JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);
