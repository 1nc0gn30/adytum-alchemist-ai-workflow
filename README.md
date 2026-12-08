<div align="center">

# Adytum Alchemist AI Workflow

22-key Major Arcana study workbench with a loopback HTTP API on `127.0.0.1:8135`.

[![version](https://img.shields.io/badge/version-2.5.0-blue?style=flat-square)](package.json)
[![license](https://img.shields.io/badge/license-MIT-green?style=flat-square)](#license)
[![node-tests](https://img.shields.io/badge/tests-node--test-lightgrey?style=flat-square)](tests/test_adytum.mjs)
[![pytest](https://img.shields.io/badge/tests-pytest-lightgrey?style=flat-square)](tests/test_server.py)

</div>

| Keys | Default bind | Test suites | Version |
| --- | --- | --- | --- |
| 22 (`src/data/adytumKeys.json`) | `127.0.0.1:8135` (`ADYTUM_PORT`) | `node --test` + `pytest` | `2.5.0` |

## 30-Second Quickstart

```bash
git clone https://github.com/1nc0gn30/adytum-alchemist-ai-workflow.git
cd adytum-alchemist-ai-workflow
npm install
npm test          # node --test tests/test_adytum.mjs
npm run build     # production bundle -> dist/
python3 server.py --port 8135 --host 127.0.0.1
```

Open `http://127.0.0.1:8135` in a browser.

## Architecture

```mermaid
flowchart LR
  B[Browser: dist/] --> S[server.py :8135]
  S --> K[src/data/adytumKeys.json]
  S --> T[public/tarot/*.jpg + info.txt]
  S --> O[Ollama 127.0.0.1:11434]
```

`server.py` serves `dist/` (realpath containment, loopback-only `Origin` check) and exposes `GET`/`POST` JSON routes. The React client in `src/App.tsx` keeps session state in `localStorage` and strips credentials via `src/lib/exportSanitizer.ts` before export.

## CLI / API

| Command | Function |
| --- | --- |
| `npm run dev` | Vite dev server on port `3000` |
| `npm run build` | Production bundle to `dist/` |
| `npm run lint` | `tsc --noEmit` type check |
| `npm test` | `node --test tests/test_adytum.mjs` (assets, export redaction, HTTP API) |
| `pytest -v` | `tests/test_server.py` (CORS, traversal, routes) |
| `python3 server.py --port 8135` | Loopback daemon on `127.0.0.1:8135` |
| `GET /health` | Liveness check (also `/api/health`, `/api/status`) |
| `GET /api/keys` | List all 22 keys |
| `GET /api/keys/:id` | Single key record |
| `POST /api/validate` | Weighted-rule plan audit (`{"text": "..."}`) |
| `POST /api/harden` | Harden a draft spec, returns `{"hardened", "audit"}` |
| `GET /api/providers` | Provider status (Ollama, CLI binaries) |
| `POST /api/chat` | Chat via configured provider |

```bash
curl -s http://127.0.0.1:8135/health
curl -s http://127.0.0.1:8135/api/keys | head -c 300
curl -s -X POST http://127.0.0.1:8135/api/validate \
  -H 'Content-Type: application/json' \
  -d '{"text":"Cloud-only prototype with no tests or boundaries."}'
```

## Repository

<details>
<summary>Tree</summary>

```
adytum-alchemist-ai-workflow/
├── server.py                 # loopback daemon (:8135) + /api/* routes
├── package.json              # version 2.5.0, dev/build/lint/test scripts
├── vite.config.ts            # Vite + React + Tailwind
├── tsconfig.json
├── index.html
├── netlify.toml
├── src/
│   ├── App.tsx               # 22-key client state machine
│   ├── main.tsx
│   ├── index.css
│   ├── components/           # AdytumArcanaCard.tsx, ui/
│   ├── data/adytumKeys.json  # 22 key records
│   └── lib/                  # exportSanitizer.ts, lessonShare.ts, utils.ts
├── public/
│   ├── tarot/                # 22 card .jpg files + info.txt
│   ├── og-banner.jpg         # 1200x630
│   ├── sitemap.xml
│   └── robots.txt
├── scripts/
│   └── generate_arcana_plates.py
├── tests/
│   ├── test_adytum.mjs       # node --test
│   └── test_server.py        # pytest
└── electron/
```

</details>

## License

MIT. Engineered by **Neal Frazier Tech** ([@1nc0gn30](https://github.com/1nc0gn30)) / [NullAI Platform](https://nullai.tech).
