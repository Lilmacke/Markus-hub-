# Existing data inventory

Based on tracked source code and project documentation. Local runtime files were not read or copied.

| Source | Current use | Planned destination |
|---|---|---|
| Garmin Connect | Sleep, stats, activities, GPS, Body Battery, VO2 max, HRV, body composition, readiness/status | Performance adapter and normalized records |
| raw_debug.json | Latest raw Garmin payload | Optional local raw-import archive |
| historik.csv | Daily metrics and stock prices | Daily metrics / market history |
| Yahoo Finance / yfinance | Watchlist prices | Finance market-data adapter |
| aktier_cache.json | Cached prices | Market data plus refresh metadata |
| kost.db | Daily calories and macros | Nutrition domain |
| kost_status.json | Legacy nutrition format | Read-only legacy importer |
| Strong CSV | Strength sessions and sets | Workout importer |
| TikTok CSV | TikTok analytics | Optional module; confirm whether still wanted |
| utmaning_status.json | Challenge dates and completion | Configurable challenges and habit logs |
| AI cache JSON | Daily/weekly generated text | Derived insights with provenance |
| Windows Credential Manager | Garmin and Anthropic credentials | Local secret store; never plaintext database fields |

## Migration rules
1. Inspect schemas and date coverage without modifying source files.
2. Back up before importing.
3. Import into new tables and compare counts, units, date ranges and sample values.
4. Track import batches and source identifiers for safe retries.
5. Keep legacy runtime data intact until acceptance tests pass.
