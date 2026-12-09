FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY mcp-server ./mcp-server
COPY folkroom-living-traditions-120.json ./folkroom-living-traditions-120.json
ENTRYPOINT ["node", "./mcp-server/index.mjs"]
