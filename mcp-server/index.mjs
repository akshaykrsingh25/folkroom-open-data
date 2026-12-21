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
  version: "1.6.0",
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
];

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

async function forwardToolCall(id, params) {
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
  const name = params?.name;
  const args = params?.arguments || {};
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
