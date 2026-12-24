# Folkroom — Living Cultural Traditions Open Dataset, Museum APIs & MCP Server

[![License: CC BY-SA 4.0](https://img.shields.io/badge/License-CC_BY--SA_4.0-ef4444.svg)](https://creativecommons.org/licenses/by-sa/4.0/)
[![Concept DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24751325-blue)](https://doi.org/10.5281/zenodo.24751325)
[![Kaggle DOI](https://img.shields.io/badge/Kaggle_DOI-10.34740%2Fkaggle%2Fdsv%2F23310401-20beff)](https://www.kaggle.com/datasets/folkroom/folkroom-living-cultural-traditions-v1-0)
[![Wikidata](https://img.shields.io/badge/Wikidata-Q142444519-006699)](https://www.wikidata.org/wiki/Q142444519)
[![MCP Server](https://img.shields.io/badge/MCP-Streamable_HTTP_(Zero_Auth)-14b8a6)](https://folkroom.org/.well-known/mcp.json)
[![OAI-PMH 2.0](https://img.shields.io/badge/OAI--PMH-2.0_(13%2C440%2B_Records)-8b5cf6)](https://folkroom.org/api/oai?verb=Identify)
[![IIIF 3.0](https://img.shields.io/badge/IIIF-Presentation_3.0-f59e0b)](https://folkroom.org/api/iiif/pansori/manifest.json)
[![Folkroom MCP server](https://glama.ai/mcp/servers/akshaykrsingh25/folkroom-open-data/badges/score.svg)](https://glama.ai/mcp/servers/akshaykrsingh25/folkroom-open-data)

Public open-data companion repository, museum/library harvesting reference, and Model Context Protocol (MCP) configuration for **[folkroom.org](https://folkroom.org)** — founded and created by **[Akshay KR Singh](https://folkroom.org/founder)** ([LinkedIn](https://www.linkedin.com/in/iakshaykrsingh/) · [Instagram](https://www.instagram.com/akshaykrsingh) · [GitHub](https://github.com/akshaykrsingh25)) — the source-cited global archive of **13,600+ living cultural traditions**, master practitioners, acoustic instruments, UNESCO Intangible Cultural Heritage inscriptions, and IUCN-modeled transmission vitality assessments across 160+ countries and **15 global languages** (`en`, `hi`, `ta`, `bn`, `es`, `fr`, `pt`, `ja`, `ko`, `id`, `ar`, `zh`, `de`, `sw`, `tr`).

> **Editorial Principle ("Sourced or Silent"):** Every factual claim in Folkroom cites a primary bibliographic monograph, Geographical Indication (GI) filing, museum catalogue, or UNESCO dossier. Unverified fields remain explicitly silent rather than synthetically interpolated.

---

## 1. Zero-Auth Model Context Protocol (MCP) Server

AI agents (Claude Desktop, Claude Code, Cursor, Windsurf, VS Code Copilot, OpenAI Agents, LangChain) can query Folkroom's verified cultural knowledge graph directly with **zero API keys** and **zero authentication**.

- **Remote MCP Endpoint (JSON-RPC 2.0 / Streamable HTTP):** `https://folkroom.org/api/mcp`
- **Discovery Manifest:** [`https://folkroom.org/.well-known/mcp.json`](https://folkroom.org/.well-known/mcp.json)
- **OpenAPI 3.1 Specification (`v1.2.0`):** [`https://folkroom.org/api/openapi.json`](https://folkroom.org/api/openapi.json)
- **LLM Grounding Corpus (15 Languages):** [`https://folkroom.org/llms.txt`](https://folkroom.org/llms.txt) · [`https://folkroom.org/llms-full.txt`](https://folkroom.org/llms-full.txt)

### 1-Click Install (Cursor, VS Code & Claude Code)

- **Interactive Developer & MCP Hub:** [https://folkroom.org/developers](https://folkroom.org/developers)
- **Official MCP Registry:** `org.folkroom/archive` ([registry.modelcontextprotocol.io](https://registry.modelcontextprotocol.io/v0/servers?search=folkroom))
- **Claude Code CLI:** `claude mcp add --transport http folkroom https://folkroom.org/api/mcp`
- **Cursor 1-Click Deep Link:** `cursor://anysphere.cursor-deeplink/mcp/install?name=folkroom&config=eyJ1cmwiOiJodHRwczovL2ZvbGtyb29tLm9yZy9hcGkvbWNwIn0%3D`
- **14 Live Zero-Auth Tools (`v1.8.0`):** `search_traditions`, `get_tradition`, `list_by_country`, `get_vitality_red_list`, `get_daily_featured`, `compare_traditions`, `get_endangered_scorecard`, `get_heritage_report`, `search_indian_artists`, `lookup_india_gi_tags`, `get_verified_answer`, `get_social_embed_kit`, `semantic_search_traditions`, `explain_vitality_score`

### Connect via Streamable HTTP (Claude Code / Cursor / VS Code)

```json
{
  "mcpServers": {
    "folkroom": {
      "type": "http",
      "url": "https://folkroom.org/api/mcp"
    }
  }
}
```

### Connect via `stdio` Bridge (Claude Desktop)

```json
{
  "mcpServers": {
    "folkroom": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://folkroom.org/api/mcp"]
    }
  }
}
```

### Exposed MCP Tools (14)
- `search_traditions` — Full-text & geographic search across living folk music, dance-drama, textile, craft, painting, culinary, and oral traditions.
- `get_tradition` — Retrieve the source-cited dossier, native script, WGS84 coordinates, Wikidata QID, UNESCO status, instruments, materials, and transmission vitality tier for any tradition slug.
- `list_by_country` — List verified living traditions documented in Folkroom for any ISO alpha-2 country code or country name.
- `get_vitality_red_list` — Filter living traditions by IUCN-modeled intergenerational transmission vitality (`thriving`, `stable`, `fading`, `critical`).
- `get_daily_featured` — Retrieve today's deterministic global featured cultural dispatch with primary citations.
- `compare_traditions` — Compare two living traditions side by side across origin, cultural family, UNESCO status, vitality tier, instruments, and materials.
- `get_endangered_scorecard` — Retrieve the 2026 Endangered Heritage Scorecard for any country or Indian state.
- `get_heritage_report` — Retrieve live-computed statistics from the Folkroom State of Living Heritage 2026 Report with CERN Zenodo DOI citation.
- `search_indian_artists` — Search 1,186 Wikidata-verified Indian artists across 31 states & UTs with state, discipline, and Padma honour filters.
- `lookup_india_gi_tags` — Look up official DPIIT Geographical Indication (GI) tagged crafts, handlooms, paintings, instruments, and food heritage across 28 Indian states & UTs.
- `get_verified_answer` — Retrieve primary-sourced AEO direct answers, structured fact tables, and canonical `folkroom.org/answers` citations for high-frequency heritage, UNESCO, GI-tag, and exam queries.
- `get_social_embed_kit` — Generate ready-to-embed `<folkroom-card>` Web Component HTML, oEmbed URL, Wikipedia `{{cite web}}`, and UTM-tracked social syndication links.
- `semantic_search_traditions` — Zero-cost, offline-capable semantic and Indic/global transliteration vector search over Folkroom's JAX + Keras 3 int8 index (`Kathakkali`/`Kathakali`/`കഥകളി`, `Koodiyattam`/`Kutiyattam`).
- `explain_vitality_score` — Inspect Folkroom's transparent linear-additive JAX + TFLite vitality model weights, compute auditable component scores, and query urgent regional documentation gaps.

### Drop-In Website Web Component SDK (Power Your Site with `folkroom.org`)

Embed live, Shadow-DOM-isolated, zero-cookie cultural cards on any website, museum page, blog, or newsroom in 2 lines of HTML:

```html
<script src="https://folkroom.org/embed/folkroom-widget.js" defer></script>
<folkroom-card slug="kathakali" theme="obsidian"></folkroom-card>
<!-- Also supports: <folkroom-today>, <folkroom-fact>, <folkroom-ticker region="india"> -->
```

- **12-Channel Adaptive Social & Publisher API:** [`https://folkroom.org/api/v1/syndicate`](https://folkroom.org/api/v1/syndicate)
- **AEO Verified Answers API (JSON / JSONL / CSV / Markdown):** [`https://folkroom.org/api/v1/answers?format=json`](https://folkroom.org/api/v1/answers?format=json)


### Local `stdio` & Glama MCP Directory

You can also run the bundled zero-dependency Node.js `stdio` MCP server locally (`node ./mcp-server/index.mjs` or Docker) or inspect it on [Glama MCP Servers](https://glama.ai/mcp/servers/akshaykrsingh25/folkroom-open-data), where you can:

- browse the server's read-only cultural heritage tools and quality score
- test queries online using the [MCP Inspector](https://glama.ai/mcp/inspector)

---

## 2. Museum, Academic Library & Authority Interoperability

- **OAI-PMH 2.0 Repository Harvester (WorldCat / Europeana / DPLA / OpenAIRE):**
  - Identify: [`https://folkroom.org/api/oai?verb=Identify`](https://folkroom.org/api/oai?verb=Identify) (alias: `https://folkroom.org/.well-known/oai-pmh`)
  - Harvest all 13,440+ records with `resumptionToken` pagination: [`https://folkroom.org/api/oai?verb=ListRecords&metadataPrefix=oai_dc`](https://folkroom.org/api/oai?verb=ListRecords&metadataPrefix=oai_dc)
- **IIIF Presentation 3.0 Manifests (Mirador / Universal Viewer):**
  - Pattern: `https://folkroom.org/api/iiif/{slug}/manifest.json` (e.g. [`pansori`](https://folkroom.org/api/iiif/pansori/manifest.json), [`kathakali`](https://folkroom.org/api/iiif/kathakali/manifest.json))
- **Wikidata Authority Control Property Proposal:**
  - Specification & ready-to-paste MediaWiki wikitext: [`docs/WIKIDATA_PROPERTY_PROPOSAL.md`](./docs/WIKIDATA_PROPERTY_PROPOSAL.md)

---

## 3. Direct Open Dataset & Open ML Model Downloads (No Login Required)

| File / Endpoint | Format | Description |
| :--- | :--- | :--- |
| [`models/folkroom-vitality-scorer.tflite`](./models/folkroom-vitality-scorer.tflite) | TensorFlow Lite (`1.2 KB`) | Zero-cost on-device explainable linear-additive vitality scorer exported via JAX + TensorFlow Lite |
| [`folkroom-vitality-explainability-2026.json`](./folkroom-vitality-explainability-2026.json) | JSON (UTF-8) | Transparent vitality component weights, per-region contribution audits, and thin-documentation queues |
| [`folkroom-semantic-transliteration-index-2026.json`](./folkroom-semantic-transliteration-index-2026.json) | JSON (UTF-8, int8) | JAX + Keras 3 quantized semantic & Indic/global transliteration vector index for `$0` offline retrieval |
| [`folkroom-aeo-answers-2026.json`](./folkroom-aeo-answers-2026.json) | JSON (UTF-8) | Verified Living Heritage Direct-Answer & AEO Q&A Corpus with structured fact tables & embed HTML |
| [`folkroom-aeo-answers-2026.csv`](./folkroom-aeo-answers-2026.csv) | CSV (UTF-8) | Tabular AEO Q&A dataset for RAG evaluation, educators & cultural journalism |
| [`folkroom-living-traditions-120.parquet`](./folkroom-living-traditions-120.parquet) | Apache Parquet (Snappy) | Typed columnar archive for DuckDB, Polars, PyArrow, Spark, BigQuery & Hugging Face |
| [`folkroom-living-traditions-120.csv`](./folkroom-living-traditions-120.csv) | CSV (UTF-8) | 120 flagship traditions across 6 continents with 100% API-verified Wikidata QIDs & WGS84 coords |
| [`folkroom-living-traditions-120.jsonl`](./folkroom-living-traditions-120.jsonl) | JSON Lines | Streaming / Hugging Face `datasets` ready records |
| [`folkroom-living-traditions-120.json`](./folkroom-living-traditions-120.json) | JSON | Structured array with nested provenance & 15-language metadata |
| [`croissant.json`](./croissant.json) | Croissant 1.0 JSON-LD | MLCommons Croissant 1.0 machine-learning dataset descriptor (`v1.4.0`) |
| [`wikidata-quickstatements.v1.tsv`](./wikidata-quickstatements.v1.tsv) | TSV | 164 bidirectional Wikidata `P973` ("described at URL") statements |
| [`docs/WIKIDATA_PROPERTY_PROPOSAL.md`](./docs/WIKIDATA_PROPERTY_PROPOSAL.md) | Markdown | Wikidata External Identifier Property Proposal (`Folkroom tradition ID`) |
| [`https://folkroom.org/api/v1/export?format=parquet`](https://folkroom.org/api/v1/export?format=parquet) | Live API (Parquet) | Direct Apache Parquet binary download (`CORS: *`) |
| [`https://folkroom.org/api/v1/export?format=csv`](https://folkroom.org/api/v1/export?format=csv) | Live API (CSV) | Real-time CSV export from the live archive (`CORS: *`) |
| [`https://folkroom.org/api/v1/export?format=jsonl`](https://folkroom.org/api/v1/export?format=jsonl) | Live API (JSONL) | Real-time JSONL stream (`CORS: *`) |
| [`https://folkroom.org/api/v1/export?format=croissant`](https://folkroom.org/api/v1/export?format=croissant) | Live API (JSON-LD) | Live MLCommons Croissant 1.0 metadata |

- **Zenodo Concept DOI:** [10.5281/zenodo.24751325](https://doi.org/10.5281/zenodo.24751325) (v1 DOI: [10.5281/zenodo.24751326](https://doi.org/10.5281/zenodo.24751326))
- **Kaggle Dataset & DataCite DOI:** [10.34740/kaggle/dsv/23310401](https://www.kaggle.com/datasets/folkroom/folkroom-living-cultural-traditions-v1-0)
- **Hugging Face Dataset:** [`folkroom/living-traditions-v1`](https://huggingface.co/datasets/folkroom/living-traditions-v1)
- **Portal Data Hub:** [https://folkroom.org/data](https://folkroom.org/data)

---

# Folkroom Living Cultural Traditions & Vitality Dataset (v1.3.0)

Structured, open-access dataset of **120 flagship living cultural traditions** across all 6 inhabited continents, 7 heritage disciplines (*dance, music, textile, craft, painting, food, storytelling*), and **15 global language editions** curated by **[folkroom.org](https://folkroom.org)** (Wikidata [`Q142444519`](https://www.wikidata.org/wiki/Q142444519)) — with **100% verified Wikidata QID coverage (120/120)**, **IIIF Presentation 3.0** museum manifests, and **OAI-PMH 2.0** library harvesting identifiers.

- **Official Zenodo / OpenAIRE Concept DOI:** [`10.5281/zenodo.24751325`](https://doi.org/10.5281/zenodo.24751325) (v1 DOI: [`10.5281/zenodo.24751326`](https://doi.org/10.5281/zenodo.24751326))
- **Hugging Face Hub Mirror:** [`folkroom/living-traditions-v1`](https://huggingface.co/datasets/folkroom/living-traditions-v1)
- **Kaggle Dataset & DataCite DOI:** [`10.34740/kaggle/dsv/23310401`](https://www.kaggle.com/datasets/folkroom/folkroom-living-cultural-traditions-v1-0)
- **Live Data & API Portal:** [https://folkroom.org/data](https://folkroom.org/data)

## Files Included in This Bundle

| File | Standard / Consumer | Description |
| :--- | :--- | :--- |
| `folkroom-living-traditions-120.parquet` | Apache Parquet (Snappy) | Typed columnar dataset for DuckDB, Polars, PyArrow, Spark, BigQuery, and Hugging Face |
| `folkroom-living-traditions-120.csv` | RFC 4180 UTF-8 CSV | Powers spreadsheets, pandas, R, DuckDB, and Kaggle |
| `folkroom-living-traditions-120.jsonl` | JSON Lines (`application/x-ndjson`) | Streaming-ready records for LLM RAG, Spark, and `datasets` |
| `folkroom-living-traditions-120.json` | Structured JSON | Full dataset with provenance, language matrix & DOI header |
| `croissant.json` | MLCommons Croissant 1.0 | Machine-actionable JSON-LD for Google Dataset Search & OpenML |
| `dataset-metadata.json` | Kaggle CLI Schema | 1-command `kaggle datasets version` manifest with column types |
| `.zenodo.json` | CERN Zenodo Schema | Zenodo REST API & GitHub-Zenodo archival deposit metadata |
| `CITATION.cff` | Citation File Format 1.2 | GitHub, Zotero & Google Scholar academic citation file |
| `docs/WIKIDATA_PROPERTY_PROPOSAL.md` | Wikidata Authority Control | Ready-to-submit Wikidata External Identifier Property Proposal specification |

## Quick Start (Apache Parquet / DuckDB / Python / Hugging Face)

```python
import pandas as pd

df = pd.read_parquet("https://folkroom.org/api/v1/export?format=parquet")
print(df[["title", "country", "vitality_condition", "wikidata_qid"]].head())
```

```sql
-- Zero-install DuckDB query directly against live folkroom.org Parquet endpoint:
SELECT title, country, discipline, vitality_condition, wikidata_qid
FROM read_parquet('https://folkroom.org/api/v1/export?format=parquet')
LIMIT 10;
```

## Museum, Library & Agentic Interoperability (Zero Auth Required)

- **OAI-PMH 2.0 Library Harvester (13,440+ records):** `https://folkroom.org/api/oai?verb=Identify` (`/.well-known/oai-pmh`)
- **IIIF Presentation 3.0 Manifests (Mirador / Universal Viewer):** `https://folkroom.org/api/iiif/{slug}/manifest.json`
- **Public MCP Server (JSON-RPC 2.0):** `https://folkroom.org/api/mcp`
- **MLCommons Croissant 1.0 Endpoint:** `https://folkroom.org/api/v1/export?format=croissant`
- **Apache Parquet Endpoint:** `https://folkroom.org/api/v1/export?format=parquet`
- **OpenAPI 3.1 Specification:** `https://folkroom.org/api/openapi.json`
- **LLM Grounding Index (15 Languages):** `https://folkroom.org/llms.txt` & `https://folkroom.org/llms-full.txt`

## Citation

```bibtex
@dataset{folkroom_2026_living_traditions,
  author    = {{Folkroom Editorial \& Ethnographic Collective}},
  title     = {Folkroom Living Cultural Traditions \& Vitality Dataset (v1.3.0)},
  year      = {2026},
  version   = {1.3.0},
  publisher = {Zenodo / folkroom.org},
  doi       = {10.5281/zenodo.24751325},
  url       = {https://doi.org/10.5281/zenodo.24751325}
}
```

## License & Attribution

Released under **[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)**. Attribute `folkroom.org (Wikidata Q142444519)` with canonical links back to `https://folkroom.org/art-forms/<slug>`.

---

## Interactive Cultural Studios & Public Trust Charter

Beyond raw datasets and APIs, **[folkroom.org](https://folkroom.org)** offers free, zero-tracker interactive cultural tools open to researchers, educators, journalists, and global communities:

- **Interactive World Living Heritage Observatory:** [https://folkroom.org/explore-map](https://folkroom.org/explore-map)
- **State of Living Heritage 2026 Report:** [https://folkroom.org/report](https://folkroom.org/report)
- **Country & Indian State Endangered Scorecards (JSON + Web):** [https://folkroom.org/scorecards](https://folkroom.org/scorecards) · `folkroom-endangered-scorecards-2026.json`
- **Public Hometown Tradition Nomination Board:** [https://folkroom.org/nominate](https://folkroom.org/nominate)
- **Founding Cultural Advisory Council & Custodian-Verified Seal:** [https://folkroom.org/advisors](https://folkroom.org/advisors)
- **30-Second Field Voice Room (6 Languages):** [https://folkroom.org/voices](https://folkroom.org/voices)
- **Artist & Heritage Recognition Certificates:** [https://folkroom.org/recognition](https://folkroom.org/recognition)
- **60-Second Cultural Resonance Match + Collector PNG:** [https://folkroom.org/match](https://folkroom.org/match)
- **Daily Cultural Plate Game (EN/HI) & 7-Language Heritage Passports:** [https://folkroom.org/play](https://folkroom.org/play) · [https://folkroom.org/roots](https://folkroom.org/roots)

## Release v1.6.0 — All-India 1,186 Artists, 28-State GI-Tags & 10-Tool MCP Server

- **1,186 Wikidata-Verified Indian Artists (31 States & UTs):** `folkroom-indian-artists-1186.csv` & `folkroom-indian-artists-1186.json` — live interactive directory at [folkroom.org/artists/india](https://folkroom.org/artists/india)
- **All-India 28-State DPIIT GI-Tag Living Crafts Register:** `folkroom-india-gi-tags-2026.csv` & `folkroom-india-gi-tags-2026.json` — live interactive register at [folkroom.org/gi-tags](https://folkroom.org/gi-tags)
- **2026 State of Living Heritage 4-Page Press Monograph (A4 PDF):** `Folkroom-State-of-Living-Heritage-2026-Report.pdf` — live at [folkroom.org/api/report/pdf](https://folkroom.org/api/report/pdf)
- **Official MCP Server v1.5.0 / Bridge v1.6.0 (10 Tools):** Added `search_indian_artists` and `lookup_india_gi_tags` to [folkroom.org/api/mcp](https://folkroom.org/api/mcp) & `mcp-server/index.mjs`.
- **Shareable 1080×1350 State Heritage Pride Cards:** Live PNG generator at `https://folkroom.org/api/state-card?state=Kerala`.
