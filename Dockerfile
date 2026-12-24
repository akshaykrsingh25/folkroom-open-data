FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY mcp-server ./mcp-server
COPY folkroom-living-traditions-120.json ./folkroom-living-traditions-120.json
COPY folkroom-endangered-scorecards-2026.json ./folkroom-endangered-scorecards-2026.json
COPY folkroom-indian-artists-1186.json ./folkroom-indian-artists-1186.json
COPY folkroom-india-gi-tags-2026.json ./folkroom-india-gi-tags-2026.json
COPY folkroom-aeo-answers-2026.json ./folkroom-aeo-answers-2026.json
COPY folkroom-vitality-explainability-2026.json ./folkroom-vitality-explainability-2026.json
COPY folkroom-semantic-transliteration-index-2026.json ./folkroom-semantic-transliteration-index-2026.json
COPY models ./models
ENTRYPOINT ["node", "./mcp-server/index.mjs"]
