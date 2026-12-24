#!/usr/bin/env node
/**
 * Folkroom Model Context Protocol (MCP) Server — stdio transport.
 * Bridges local stdio MCP clients (Claude Desktop, Cursor, VS Code, Glama Inspector)
 * to https://folkroom.org/api/mcp with automatic offline fallback to the bundled
 * CC BY-SA 4.0 canonical dataset when network access is restricted.
 */
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const REMOTE_ENDPOINT = process.env.FOLKROOM_MCP_URL || "https://folkroom.org/api/mcp";
const PROTOCOL_VERSION = "2025-03-26";

const SERVER_INFO = {
  name: "folkroom-archive",
  title: "Folkroom — Archive of Living Traditions",
  version: "1.8.0",
  websiteUrl: "https://folkroom.org",
};

const TOOLS = [
  {
    name: "search_traditions",
    description:
      "Search Folkroom's verified global archive of living folk and traditional art forms using keywords, instruments, materials, regions, or descriptive concepts.",
    annotations: { readOnlyHint: true, openWorldHint: true },
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: "Search query, art form name, city, country, instrument, or ethnographic concept.",
        },
        limit: {
          type: "integer",
          description: "Maximum results to return (1-25, default 8).",
        },
      },
      required: ["query"],
    },
  },
  {
    name: "get_tradition",
    description:
      "Retrieve the verified Folkroom dossier for a specific living tradition by slug (e.g. 'kathakali', 'pansori', 'flamenco'), including native script, origin, vitality status, UNESCO standing, and canonical URL.",
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description: "Canonical Folkroom tradition slug.",
        },
      },
      required: ["slug"],
    },
  },
  {
    name: "list_by_country",
    description:
      "List verified living traditions documented in Folkroom for a specific country (ISO alpha-2 code like 'IN', 'JP', 'MX' or country name like 'India', 'Japan').",
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        country: {
          type: "string",
          description: "ISO-3166 alpha-2 country code or country name.",
        },
        limit: {
          type: "integer",
          description: "Maximum records to return (1-50, default 20).",
        },
      },
      required: ["country"],
    },
  },
  {
    name: "get_vitality_red_list",
    description:
      "Query Folkroom's IUCN-modeled Vitality Red List of living traditions by conservation status ('critical', 'fading', 'stable', or 'thriving').",
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        condition: {
          type: "string",
          enum: ["critical", "fading", "stable", "thriving"],
          description: "Vitality tier to filter by.",
        },
        limit: {
          type: "integer",
          description: "Maximum records to return (1-50, default 15).",
        },
      },
      required: ["condition"],
    },
  },
  {
    name: "get_daily_featured",
    description:
      "Return today's deterministic global featured living tradition from the Folkroom archive.",
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
  {
    name: "compare_traditions",
    description: "Compare two living cultural traditions side by side across origin, cultural family, UNESCO status, vitality tier, instruments, materials, and canonical comparison URL.",
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        slugA: { type: "string", description: "First canonical Folkroom tradition slug." },
        slugB: { type: "string", description: "Second canonical Folkroom tradition slug." }
      },
      required: ["slugA", "slugB"]
    }
  },
  {
    name: "get_endangered_scorecard",
    description: "Retrieve Folkroom's 2026 Endangered Heritage Scorecard for any country or Indian state (e.g. kerala, rajasthan, india, japan, mexico).",
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        region: { type: "string", description: "Country or Indian state name or slug." }
      },
      required: ["region"]
    }
  },
  {
    name: "get_heritage_report",
    description: "Return live-computed statistics from the Folkroom State of Living Heritage 2026 Report with CERN Zenodo DOI citation.",
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "search_indian_artists",
    description: "Search Folkroom's Wikidata-verified directory of 1,186 Indian classical, folk, dance, painting, craft & theatre artists across 31 states & UTs, with state, discipline, and Padma award filters.",
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Optional artist name, gharana, or city." },
        state: { type: "string", description: "Optional Indian state or UT (e.g. Kerala, Assam, Uttar Pradesh)." },
        discipline: { type: "string", description: "Optional discipline: Dance, Classical Music, Folk Music, Painting & Folk Art, Craft & Textile, Theatre, Puppetry & Oral." },
        awardOnly: { type: "boolean", description: "Return only Padma honourees." },
        limit: { type: "integer", description: "Max results (1-25, default 10)." }
      }
    }
  },
  {
    name: "lookup_india_gi_tags",
    description: "Lookup official DPIIT Geographical Indication (GI) tagged handlooms, sarees, crafts, paintings, instruments, and culinary heritage across all 28 Indian states & UTs.",
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Optional craft name or district." },
        state: { type: "string", description: "Optional Indian state or UT." },
        category: { type: "string", description: "Optional GI category." },
        limit: { type: "integer", description: "Max results (1-25, default 10)." }
      }
    }
  },
  {
    name: "get_verified_answer",
    description: "Retrieve primary-sourced AEO direct answers, structured fact tables, and canonical folkroom.org/answers citations for high-frequency living heritage, UNESCO, GI-tag, and cultural questions.",
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Question, topic, or slug to look up." },
        limit: { type: "integer", description: "Maximum matching answers to return (1-10, default 3)." }
      },
      required: ["query"]
    }
  },
  {
    name: "get_social_embed_kit",
    description: "Generate ready-to-embed <folkroom-card> Web Component HTML, oEmbed URL, Wikipedia {{cite web}} template, and canonical citation links for a Folkroom tradition slug.",
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "Canonical Folkroom tradition slug (e.g. 'kathakali', 'flamenco')." },
        theme: { type: "string", enum: ["obsidian", "vellum"], description: "Optional card theme (default 'obsidian')." }
      },
      required: ["slug"]
    }
  },
  {
    name: "semantic_search_traditions",
    description: "Zero-cost, offline-capable semantic and Indic/global transliteration vector search over Folkroom's JAX+Keras int8 index (handles spelling variants like 'Kathakkali'/'Kathakali'/'കഥകളി' and 'Koodiyattam'/'Kutiyattam').",
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Free-text query, native script name, or transliteration variant." },
        limit: { type: "integer", description: "Maximum hits to return (1-15, default 5)." },
        kind: { type: "string", enum: ["all", "art_form", "aeo_answer"], description: "Optional record filter (default 'all')." }
      },
      required: ["query"]
    }
  },
  {
    name: "explain_vitality_score",
    description: "Explain Folkroom's transparent, linear-additive JAX+TFLite vitality model weights, compute a component-by-component vitality score from numeric inputs, or inspect urgent regional vitality gaps and thin-documentation queues.",
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: {
      type: "object",
      properties: {
        region: { type: "string", description: "Optional country or state name/slug to inspect regional component contributions." },
        inputs: {
          type: "object",
          description: "Optional feature map matching model component keys to compute an auditable linear score (bias + sum(x_i * w_i))."
        }
      }
    }
  },
];

const TRANSLIT_PAIRS = [
  ["chh", "ch"],
  ["kh", "k"],
  ["gh", "g"],
  ["bh", "b"],
  ["dh", "d"],
  ["th", "t"],
  ["ph", "p"],
  ["sh", "s"],
  ["aa", "a"],
  ["ee", "i"],
  ["oo", "u"],
  ["y", "i"],
];

let cachedSemanticIndex = null;
let cachedSemanticVocab = null;

function loadBundledJson(filename) {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const p = path.resolve(__dirname, "..", filename);
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

function loadBundledRecords() {
  try {
    const raw = loadBundledJson("folkroom-living-traditions-120.json");
    return Array.isArray(raw.records) ? raw.records : [];
  } catch {
    return [];
  }
}

function normalizeTransliteration(text) {
  const stripped = String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]+/g, "")
    .replace(/[^\p{L}\p{M}\p{N}\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!stripped) return "";
  const tokens = [];
  for (const tok of stripped.split(" ")) {
    if (!tok) continue;
    if (/^[a-z0-9]+$/.test(tok)) {
      let folded = tok;
      for (const [src, dst] of TRANSLIT_PAIRS) {
        folded = folded.replaceAll(src, dst);
      }
      folded = folded.replace(/([a-z])\1+/g, "$1");
      tokens.push(folded);
    } else {
      tokens.push(tok);
    }
  }
  return tokens.join(" ");
}

function runLocalSemanticSearch(query, limit = 5, kind = "all") {
  if (!cachedSemanticIndex) {
    cachedSemanticIndex = loadBundledJson("folkroom-semantic-transliteration-index-2026.json");
    cachedSemanticVocab = new Map();
    for (let i = 0; i < cachedSemanticIndex.vocab.length; i += 1) {
      cachedSemanticVocab.set(cachedSemanticIndex.vocab[i], i);
    }
  }
  const index = cachedSemanticIndex;
  const normQuery = normalizeTransliteration(query);
  if (!normQuery) return { schema: index.schema, query, hits: [] };

  const counts = new Map();
  const queryTokens = normQuery.split(" ").filter((t) => t.length >= 2);
  for (const tok of queryTokens) {
    counts.set(`w:${tok}`, (counts.get(`w:${tok}`) || 0) + 2);
    if (tok.length >= 3) {
      const padded = `^${tok}$`;
      for (let i = 0; i <= padded.length - 3; i += 1) {
        const key = `c:${padded.slice(i, i + 3)}`;
        counts.set(key, (counts.get(key) || 0) + 1);
      }
    }
  }

  const dim = index.dimensions;
  const qVec = new Float32Array(dim);
  const weighted = [];
  let normSq = 0;
  for (const [feat, cnt] of counts.entries()) {
    const idx = cachedSemanticVocab.get(feat);
    if (idx === undefined) continue;
    const w = (1 + Math.log(cnt)) * (index.idf[idx] ?? 1);
    weighted.push([idx, w]);
    normSq += w * w;
  }
  let qHasMagnitude = false;
  if (normSq > 0) {
    const inv = 1 / Math.sqrt(normSq);
    for (const [featIdx, rawW] of weighted) {
      const w = rawW * inv;
      const row = index.proj[featIdx];
      const scale = (index.projScales[featIdx] ?? 1) / 127;
      if (!row) continue;
      for (let d = 0; d < dim; d += 1) {
        qVec[d] += w * (row[d] ?? 0) * scale;
      }
    }
    let outSq = 0;
    for (let d = 0; d < dim; d += 1) outSq += qVec[d] * qVec[d];
    if (outSq > 1e-12) {
      const invOut = 1 / Math.sqrt(outSq);
      for (let d = 0; d < dim; d += 1) qVec[d] *= invOut;
      qHasMagnitude = true;
    }
  }

  const hits = [];
  for (const rec of index.records) {
    if (kind !== "all" && rec.kind !== kind) continue;
    let dot = 0;
    if (qHasMagnitude) {
      const scale = rec.s / 127;
      for (let d = 0; d < dim; d += 1) {
        dot += qVec[d] * ((rec.v[d] ?? 0) * scale);
      }
    }
    let boost = 0;
    let transliterationMatch = false;
    for (const tok of queryTokens) {
      if (tok.length >= 3 && String(rec.normTitle || "").includes(tok)) {
        boost += 0.38;
        transliterationMatch = true;
      }
    }
    if (rec.native && String(query).includes(rec.native)) {
      boost += 0.65;
      transliterationMatch = true;
    }
    const score = Math.min(1, Math.max(0, dot) + boost);
    if (score >= 0.24) {
      hits.push({
        kind: rec.kind,
        slug: rec.slug,
        title: rec.title,
        native: rec.native,
        place: rec.place,
        country: rec.country,
        vitality: rec.vitality,
        url: rec.url,
        summary: rec.summary,
        score: Number(score.toFixed(4)),
        cosineSimilarity: Number(Math.max(0, dot).toFixed(4)),
        transliterationMatch,
      });
    }
  }
  hits.sort((a, b) => b.score - a.score);
  return {
    schema: index.schema,
    backend: index.backend,
    dimensions: index.dimensions,
    query,
    normalizedQuery: normQuery,
    hits: hits.slice(0, Math.min(15, Math.max(1, Number(limit) || 5))),
  };
}

function runLocalVitalityExplain(args) {
  const report = loadBundledJson("folkroom-vitality-explainability-2026.json");
  const model = report.model || {};
  const components = Array.isArray(model.components) ? model.components : [];
  const out = {
    schema: report.schema,
    methodology: report.methodology,
    model,
  };
  if (args.inputs && typeof args.inputs === "object") {
    let total = Number(model.bias || 0);
    const breakdown = components.map((c) => {
      const val = Number.isFinite(Number(args.inputs[c.key])) ? Number(args.inputs[c.key]) : 0;
      const contribution = Number((val * c.weight).toFixed(2));
      total += val * c.weight;
      return { key: c.key, label: c.label, value: val, weight: c.weight, contribution };
    });
    out.computed = {
      score: Number(Math.min(100, Math.max(0, total)).toFixed(1)),
      bias: model.bias,
      components: breakdown,
    };
  }
  if (args.region) {
    const q = String(args.region).trim().toLowerCase();
    const list = Array.isArray(report.urgentRegionalGaps) ? report.urgentRegionalGaps : [];
    out.regionMatch =
      list.find(
        (r) =>
          String(r.slug || "").toLowerCase() === q || String(r.name || "").toLowerCase() === q,
      ) ||
      list.filter(
        (r) =>
          String(r.slug || "").toLowerCase().includes(q) ||
          String(r.name || "").toLowerCase().includes(q),
      );
  } else {
    out.urgentRegionalGaps = (report.urgentRegionalGaps || []).slice(0, 6);
    out.thinDocumentationQueue = (report.thinDocumentationQueue || []).slice(0, 6);
  }
  return out;
}

async function forwardToolCall(id, params) {
  const name = params?.name;
  const args = params?.arguments || {};

  // Offline-first zero-cost ML tools run directly on bundled CC BY-SA 4.0 artifacts
  if (name === "semantic_search_traditions") {
    const out = runLocalSemanticSearch(args.query, args.limit, args.kind || "all");
    return {
      jsonrpc: "2.0",
      id,
      result: { content: [{ type: "text", text: JSON.stringify(out, null, 2) }] },
    };
  }
  if (name === "explain_vitality_score") {
    const out = runLocalVitalityExplain(args);
    return {
      jsonrpc: "2.0",
      id,
      result: { content: [{ type: "text", text: JSON.stringify(out, null, 2) }] },
    };
  }

  try {
    const res = await fetch(REMOTE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id, method: "tools/call", params }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Fall back to bundled dataset when running inside an offline sandbox inspection container
  }
  const records = loadBundledRecords();
  let out = [];
  if (name === "get_tradition") {
    out = records.filter((r) => r.slug === args.slug);
  } else if (name === "list_by_country") {
    const q = String(args.country || "").toLowerCase();
    out = records
      .filter(
        (r) =>
          String(r.country_code || "").toLowerCase() === q ||
          String(r.country || "").toLowerCase() === q,
      )
      .slice(0, Number(args.limit) || 20);
  } else if (name === "get_vitality_red_list") {
    out = records
      .filter((r) => r.vitality_condition === args.condition)
      .slice(0, Number(args.limit) || 15);
  } else if (name === "get_daily_featured") {
    out = records.slice(0, 1);
  } else if (name === "compare_traditions") {
    const a = records.find((r) => r.slug === args.slugA) || null;
    const b = records.find((r) => r.slug === args.slugB) || null;
    out = { traditionA: a, traditionB: b };
  } else if (name === "get_endangered_scorecard") {
    try {
      const data = loadBundledJson("folkroom-endangered-scorecards-2026.json");
      const q = String(args.region || "").trim().toLowerCase();
      const list = Array.isArray(data.scorecards) ? data.scorecards : [];
      out =
        list.find(
          (s) =>
            String(s.slug || "").toLowerCase() === q ||
            String(s.name || "").toLowerCase() === q,
        ) ||
        list.filter(
          (s) =>
            String(s.slug || "").toLowerCase().includes(q) ||
            String(s.name || "").toLowerCase().includes(q),
        );
    } catch {
      out = [];
    }
  } else if (name === "get_heritage_report") {
    try {
      const data = loadBundledJson("folkroom-endangered-scorecards-2026.json");
      out = {
        title: data.title,
        publisher: data.publisher,
        license: data.license,
        hubUrl: data.hubUrl,
        counts: data.counts,
      };
    } catch {
      out = {};
    }
  } else if (name === "search_indian_artists") {
    try {
      const all = loadBundledJson("folkroom-indian-artists-1186.json");
      const q = String(args.query || "").toLowerCase();
      const st = String(args.state || "").toLowerCase();
      const disc = String(args.discipline || "").toLowerCase();
      const awardOnly = Boolean(args.awardOnly);
      out = all
        .filter(
          (a) =>
            (!st || String(a.state || "").toLowerCase() === st) &&
            (!disc || String(a.discipline || "").toLowerCase() === disc) &&
            (!awardOnly || (Array.isArray(a.awards) && a.awards.length > 0)) &&
            (!q || JSON.stringify(a).toLowerCase().includes(q)),
        )
        .slice(0, Number(args.limit) || 10);
    } catch {
      out = [];
    }
  } else if (name === "lookup_india_gi_tags") {
    try {
      const all = loadBundledJson("folkroom-india-gi-tags-2026.json");
      const q = String(args.query || "").toLowerCase();
      const st = String(args.state || "").toLowerCase();
      const cat = String(args.category || "").toLowerCase();
      out = all
        .filter(
          (g) =>
            (!st || String(g.state || "").toLowerCase().includes(st)) &&
            (!cat || String(g.category || "").toLowerCase().includes(cat)) &&
            (!q || JSON.stringify(g).toLowerCase().includes(q)),
        )
        .slice(0, Number(args.limit) || 10);
    } catch {
      out = [];
    }
  } else if (name === "get_verified_answer") {
    try {
      const data = loadBundledJson("folkroom-aeo-answers-2026.json");
      const list = Array.isArray(data.answers) ? data.answers : [];
      const q = String(args.query || "").trim().toLowerCase();
      out = list
        .filter((a) => !q || JSON.stringify(a).toLowerCase().includes(q))
        .slice(0, Math.min(10, Math.max(1, Number(args.limit) || 3)));
    } catch {
      out = [];
    }
  } else if (name === "get_social_embed_kit") {
    const slug = String(args.slug || "").trim().toLowerCase();
    const theme = args.theme === "vellum" ? "vellum" : "obsidian";
    const rec = records.find((r) => r.slug === slug);
    const title = rec?.title || slug;
    const url = `https://folkroom.org/art-forms/${slug}`;
    out = {
      slug,
      url,
      oembedUrl: `https://folkroom.org/api/oembed?url=${encodeURIComponent(url)}`,
      webComponentHtml: `<script src="https://folkroom.org/embed/folkroom-widget.js" defer></script>\n<folkroom-card slug="${slug}" theme="${theme}"></folkroom-card>`,
      wikipediaCite: `{{cite web |title=${title} — Folkroom Archive |url=${url} |website=folkroom.org |publisher=Folkroom |access-date=2026-12-24}}`,
    };
  } else {
    const q = String(args.query || "").toLowerCase();
    out = records
      .filter((r) => JSON.stringify(r).toLowerCase().includes(q))
      .slice(0, Number(args.limit) || 8);
  }
  return {
    jsonrpc: "2.0",
    id,
    result: {
      content: [{ type: "text", text: JSON.stringify(out, null, 2) }],
    },
  };
}

const rl = readline.createInterface({ input: process.stdin, terminal: false });
rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }) + "\n");
    return;
  }
  const { id, method, params } = msg;
  if (method === "notifications/initialized" || id === undefined) return;
  if (method === "ping") {
    process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, result: {} }) + "\n");
    return;
  }
  if (method === "initialize") {
    process.stdout.write(
      JSON.stringify({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: PROTOCOL_VERSION,
          capabilities: { tools: { listChanged: false } },
          serverInfo: SERVER_INFO,
        },
      }) + "\n",
    );
    return;
  }
  if (method === "tools/list") {
    process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id, result: { tools: TOOLS } }) + "\n");
    return;
  }
  if (method === "tools/call") {
    const resp = await forwardToolCall(id, params);
    process.stdout.write(JSON.stringify(resp) + "\n");
    return;
  }
  process.stdout.write(
    JSON.stringify({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } }) + "\n",
  );
});
