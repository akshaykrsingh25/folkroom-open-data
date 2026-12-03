# Folkroom — Living Cultural Traditions Open Dataset & MCP Server

[![License: CC BY-SA 4.0](https://img.shields.io/badge/License-CC_BY--SA_4.0-ef4444.svg)](https://creativecommons.org/licenses/by-sa/4.0/)
[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.24751326-blue)](https://doi.org/10.5281/zenodo.24751326)
[![Wikidata](https://img.shields.io/badge/Wikidata-Q142154447-006699)](https://www.wikidata.org/wiki/Q142154447)
[![MCP Server](https://img.shields.io/badge/MCP-Streamable_HTTP_(Zero_Auth)-14b8a6)](https://folkroom.org/.well-known/mcp.json)

Public open-data companion repository and Model Context Protocol (MCP) configuration for **[folkroom.org](https://folkroom.org)** — the source-cited global archive of **13,440+ living cultural traditions**, master practitioners, acoustic instruments, UNESCO Intangible Cultural Heritage inscriptions, and IUCN-modeled transmission vitality assessments across 42 country editions and 11 languages.

> **Editorial Principle ("Sourced or Silent"):** Every factual claim in Folkroom cites a primary bibliographic monograph, Geographical Indication (GI) filing, museum catalogue, or UNESCO dossier. Unverified fields remain explicitly silent rather than synthetically interpolated.

---

## 1. Zero-Auth Model Context Protocol (MCP) Server

AI agents (Claude Desktop, Claude Code, Cursor, Windsurf, VS Code Copilot, OpenAI Agents, LangChain) can query Folkroom's verified cultural knowledge graph directly with **zero API keys** and **zero authentication**.

- **Remote MCP Endpoint (JSON-RPC 2.0 / Streamable HTTP):** `https://folkroom.org/api/mcp`
- **Discovery Manifest:** [`https://folkroom.org/.well-known/mcp.json`](https://folkroom.org/.well-known/mcp.json)
- **OpenAPI 3.1 Specification:** [`https://folkroom.org/api/openapi.json`](https://folkroom.org/api/openapi.json)
- **LLM Grounding Corpus:** [`https://folkroom.org/llms.txt`](https://folkroom.org/llms.txt) · [`https://folkroom.org/llms-full.txt`](https://folkroom.org/llms-full.txt)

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

### Exposed MCP Tools
- `search_traditions` — Full-text & geographic search across living folk music, dance-drama, textile, craft, painting, culinary, and oral traditions.
- `get_tradition_dossier` — Retrieve source-cited dossier, native script, WGS84 coordinates, Wikidata QID, UNESCO status, instruments, materials, and transmission vitality tier for any tradition slug.
- `list_vitality_red_list` — Filter living traditions by intergenerational transmission vitality (`thriving`, `stable`, `fading`, `critical`).
- `get_tradition_of_the_day` — Retrieve today's featured global cultural dispatch with primary citations.

---

## 2. Direct Open Dataset Downloads (No Login Required)

| File / Endpoint | Format | Description |
| :--- | :--- | :--- |
| [`folkroom-living-traditions-120.csv`](./folkroom-living-traditions-120.csv) | CSV (UTF-8) | 120 flagship traditions across 6 continents with 100% API-verified Wikidata QIDs & WGS84 coords |
| [`folkroom-living-traditions-120.jsonl`](./folkroom-living-traditions-120.jsonl) | JSON Lines | Streaming / Hugging Face `datasets` ready records |
| [`folkroom-living-traditions-120.json`](./folkroom-living-traditions-120.json) | JSON | Structured array with nested provenance metadata |
| [`croissant.json`](./croissant.json) | Croissant 1.0 JSON-LD | MLCommons Croissant 1.0 machine-learning dataset descriptor |
| [`wikidata-quickstatements.v1.tsv`](./wikidata-quickstatements.v1.tsv) | TSV | 164 bidirectional Wikidata `P973` ("described at URL") statements |
| [`https://folkroom.org/api/v1/export?format=csv`](https://folkroom.org/api/v1/export?format=csv) | Live API (CSV) | Real-time export from the live archive (`CORS: *`) |
| [`https://folkroom.org/api/v1/export?format=jsonl`](https://folkroom.org/api/v1/export?format=jsonl) | Live API (JSONL) | Real-time JSONL stream (`CORS: *`) |
| [`https://folkroom.org/api/v1/export?format=croissant`](https://folkroom.org/api/v1/export?format=croissant) | Live API (JSON-LD) | Live MLCommons Croissant 1.0 metadata |

- **Zenodo Permanent DOI:** [10.5281/zenodo.24751326](https://doi.org/10.5281/zenodo.24751326)
- **Hugging Face Dataset:** [`folkroom/living-traditions-v1`](https://huggingface.co/datasets/folkroom/living-traditions-v1)
- **Portal Data Hub:** [https://folkroom.org/data](https://folkroom.org/data)

---

# Folkroom Living Cultural Traditions & Vitality Dataset (v1.1.0)

Structured, open-access dataset of **120 flagship living cultural traditions** across all 6 inhabited continents and 7 heritage disciplines (*dance, music, textile, craft, painting, food, storytelling*) curated by **[folkroom.org](https://folkroom.org)** (Wikidata [`Q142154447`](https://www.wikidata.org/wiki/Q142154447)) — with **100% verified Wikidata QID coverage (120/120)**.

- **Official Zenodo / OpenAIRE DOI:** [`10.5281/zenodo.24751326`](https://doi.org/10.5281/zenodo.24751326) (Concept DOI: [`10.5281/zenodo.24751325`](https://doi.org/10.5281/zenodo.24751325))
- **Hugging Face Hub Mirror:** [`folkroom/living-traditions-v1`](https://huggingface.co/datasets/folkroom/living-traditions-v1)
- **Kaggle Dataset & DOI:** [`10.34740/kaggle/dsv/23310401`](https://www.kaggle.com/datasets/folkroom/folkroom-living-cultural-traditions-v1-0)
- **Live Data & API Portal:** [https://folkroom.org/data](https://folkroom.org/data)

## Files Included in This Bundle

| File | Standard / Consumer | Description |
| :--- | :--- | :--- |
| `folkroom-living-traditions-120.csv` | RFC 4180 UTF-8 CSV | Powers Hugging Face Viewer, pandas, R, DuckDB, and Kaggle |
| `folkroom-living-traditions-120.jsonl` | JSON Lines (`application/x-ndjson`) | Streaming-ready records for LLM RAG, Spark, and `datasets` |
| `folkroom-living-traditions-120.json` | Structured JSON | Full dataset with provenance & DOI header |
| `croissant.json` | MLCommons Croissant 1.0 | Machine-actionable JSON-LD for Google Dataset Search & OpenML |
| `dataset-metadata.json` | Kaggle CLI Schema | 1-command `kaggle datasets version` manifest with column types |
| `.zenodo.json` | CERN Zenodo Schema | Zenodo REST API & GitHub-Zenodo archival deposit metadata |
| `CITATION.cff` | Citation File Format 1.2 | GitHub, Zotero & Google Scholar academic citation file |

## Quick Start (Python / DuckDB / Hugging Face)

```python
from datasets import load_dataset

ds = load_dataset("folkroom/living-traditions-v1", split="train")
print(ds[0]["title"], ds[0]["wikidata_qid"], ds[0]["canonical_url"])
```

```sql
-- Zero-install DuckDB query directly against live folkroom.org CSV endpoint:
SELECT title, country, discipline, vitality_condition, wikidata_qid
FROM read_csv_auto('https://folkroom.org/api/v1/export?format=csv')
LIMIT 10;
```

## 1-Command Maintainer Sync (Hugging Face / Kaggle / Zenodo)

```bash
# Regenerate all 8 files from canonical TypeScript sources:
node scripts/build-open-dataset.mjs

# Push update to Hugging Face Hub:
huggingface-cli upload folkroom/living-traditions-v1 data-release/folkroom-living-traditions-v1 . --repo-type dataset

# Push new version to Kaggle:
kaggle datasets version -p data-release/folkroom-living-traditions-v1 -m "v1.1.0: 100% verified Wikidata QIDs + Croissant 1.0 + JSONL"
```

## Live API & Agentic Access (Zero Auth Required)

- **Public MCP Server (JSON-RPC 2.0):** `https://folkroom.org/api/mcp`
- **MLCommons Croissant 1.0 Endpoint:** `https://folkroom.org/api/v1/export?format=croissant`
- **OpenAPI 3.1 Specification:** `https://folkroom.org/api/openapi.json`
- **LLM Grounding Index:** `https://folkroom.org/llms.txt` & `https://folkroom.org/llms-full.txt`

## Citation

```bibtex
@dataset{folkroom_2026_living_traditions,
  author    = {{Folkroom Editorial \& Ethnographic Collective}},
  title     = {Folkroom Living Cultural Traditions \& Vitality Dataset (v1.1.0)},
  year      = {2026},
  version   = {1.1.0},
  publisher = {Zenodo / folkroom.org},
  doi       = {10.5281/zenodo.24751326},
  url       = {https://doi.org/10.5281/zenodo.24751326}
}
```

## License & Attribution

Released under **[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)**. Attribute `folkroom.org (Wikidata Q142154447)` with canonical links back to `https://folkroom.org/art-forms/<slug>`.

