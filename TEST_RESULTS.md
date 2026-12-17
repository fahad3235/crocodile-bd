# Test Results — crocodile-bd (run #666, 2026-12-17)

- `node tests/run-tests.js` — **37/37 passed** (data integrity, bilingual completeness, search/filter, identify grading, sighting validation incl. future/bad dates and count bounds, strict JSON import, quiz scoring, Bengali digits)
- `node tests/smoke.mjs` — **36/36 passed** (headless Chromium via raw CDP, file://, 1280px + 390px: title, 6 tabs, 6 fact cards, safety note, no horizontal overflow, species search/filter, identify flow, 6 places, log validation + add, 32 quiz options, EN/বাংলা toggle + Bengali digits, 0 page errors, 0 http(s) network requests)

No repair cycles needed; both suites passed on first run.
