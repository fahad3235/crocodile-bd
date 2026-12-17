# Crocodile BD 🐊

Offline bilingual (EN/বাংলা) field guide to the crocodiles of Bangladesh — factory run #666 (2026-12-17, 17:00 slot).

Live: https://fahad3235.github.io/crocodile-bd/

## Problem
Bangladesh has three crocodilians — saltwater crocodile, mugger and gharial — all protected, two nearly gone. Most people cannot tell them apart or know where they survive. This guide teaches identification, places and safety, fully offline.

## Features
- Guide: 6 source-labelled fact cards (EN/বাংলা toggle, Bengali digits)
- Species: the 3 Bangladeshi crocodilians, EN/বাংলা/scientific search + status filter
- Identify: 8 observed-feature checks with weak/possible/strong graded matches
- Places: Karamjal, Rajshahi gharial centre, Khan Jahan Ali shrine pond, Bhaluka farm, Sundarbans, Padma–Jamuna junction
- Sighting Log: validated localStorage log (future dates rejected), JSON export, strict import, erase-all
- Quiz: 8 bilingual questions with explanations and persisted best score

## Stack
Vanilla HTML/CSS/JS, no dependencies, zero network requests. `js/core.js` holds pure data + logic (runs in browser and Node); `js/app.js` renders.

## Prerequisites / Install / Dev
Any modern browser. Open `index.html`, or serve locally: `python3 -m http.server`.

## Environment
No env vars, no secrets, no API keys.

## Testing
- `node tests/run-tests.js` — 37/37 unit tests passed (2026-12-17)
- `node tests/smoke.mjs` — 36/36 headless-Chromium smoke checks (1280px + 390px, 0 page errors, 0 network requests, no horizontal overflow)

## Deployment
GitHub Pages (main branch, root) — static files only.

## Limitations
Educational only — never approach, feed or handle a crocodile. Identification from features is graded guidance, not certainty; mugger and saltwater crocodiles look alike. Population figures are survey estimates with wide uncertainty. Sighting log stores general areas only, on-device.

## Sources (verified 2026-12-17)
- IUCN, *Field Manual for the Study of Crocodiles in Bangladesh* (2025)
- Aziz & Islam, Bangladesh J. Zool. 46(1), 2018 (351 km survey, 42 seen, ~140 inferred)
- Herpetological Bulletin 163, 2023 (14 gharial net-catches 2016–2022)
- Animals 14(5):691, 2024 (mugger status in Bangladesh)
- The Daily Star (Karamjal 2016; Khan Jahan Ali pond, June 2026), Dhaka Tribune (Rajshahi gharial centre, April 2025)

## Status
PUBLISHED_AND_VERIFIED — public repo + live GitHub Pages site.
