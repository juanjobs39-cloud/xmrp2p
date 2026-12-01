-- Cotizaciones del exchange (Trocador), para medir cuántas personas cotizan y no abren el intercambio.
-- Una fila por persona cada 15 min como mucho. Sin IP: solo un hash corto, el país y un resumen del
-- navegador. Se borran solas a los 90 días.
CREATE TABLE IF NOT EXISTS trocador_quotes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at INTEGER NOT NULL,
  who TEXT NOT NULL,
  country TEXT,
  client TEXT,
  side TEXT NOT NULL,
  ticker TEXT NOT NULL,
  network TEXT NOT NULL,
  amount TEXT NOT NULL,
  best_provider TEXT,
  n_quotes INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS trocador_quotes_created ON trocador_quotes (created_at);
