// Infrastructure Server: Servidor Web + SSE + API REST + Hooks Claude Code
const http = require('http');
const fs = require('fs');
const path = require('path');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png'
};

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 2e6) reject(new Error('Payload demasiado grande'));
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(err);
      }
    });
  });
}

function createWebAppServer({ coordinationService, claudeBridge, dockerBridge, publicDir }) {
  return http.createServer(async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      return res.end();
    }

    const urlObj = new URL(req.url, 'http://127.0.0.1');
    const pathname = urlObj.pathname;

    if (req.method === 'GET' && pathname === '/events') {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive'
      });
      res.write(`data: ${JSON.stringify(coordinationService.getSnapshot())}\n\n`);
      coordinationService.eventBus.subscribe(res);
      return;
    }

    if (req.method === 'GET' && pathname === '/api/state') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(coordinationService.getSnapshot()));
    }

    // Receptor nativo de Hooks de Claude Code CLI (SubagentStart, SubagentStop, PreToolUse, Stop)
    if (req.method === 'POST' && pathname === '/api/claude/hook') {
      try {
        const body = await parseBody(req);
        const result = coordinationService.handleClaudeHookEvent(body);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify(result));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    }

    // Instalar hooks automáticamente en <WORKSPACE_ROOT>/.claude/settings.local.json
    if (req.method === 'POST' && pathname === '/api/claude/install-hooks') {
      try {
        const settingsPath = claudeBridge.installWorkspaceHooks();
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: true, settingsPath }));
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    }

    if (req.method === 'POST' && pathname === '/api/office/party') {
      try {
        const body = await parseBody(req);
        const partyMode = coordinationService.setPartyMode(body.enabled);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: true, partyMode }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    }

    if (req.method === 'POST' && pathname.startsWith('/api/agents/') && pathname.endsWith('/status')) {
      const agentId = decodeURIComponent(pathname.replace('/api/agents/', '').replace('/status', ''));
      try {
        const body = await parseBody(req);
        const agent = coordinationService.setAgentStatus(agentId, body);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: true, agent }));
      } catch (err) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    }

    if (req.method === 'POST' && pathname === '/api/providers/select') {
      try {
        const body = await parseBody(req);
        const entities = await coordinationService.switchProvider(body.providerId);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: true, activeProvider: coordinationService.activeProviderId, entities }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    }

    if (req.method === 'POST' && pathname === '/api/providers/register') {
      try {
        const body = await parseBody(req);
        const created = coordinationService.registerCustomProvider(body);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: true, provider: created }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    }

    if (req.method === 'POST' && pathname === '/api/providers/reload') {
      const entities = await coordinationService.syncActiveProviderAgents();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ ok: true, entities }));
    }

    if (req.method === 'POST' && pathname === '/api/humans/connect') {
      try {
        const body = await parseBody(req);
        const human = coordinationService.upsertHuman(body);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: true, human }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    }

    if (req.method === 'PATCH' && pathname.startsWith('/api/humans/')) {
      const userId = decodeURIComponent(pathname.replace('/api/humans/', ''));
      try {
        const body = await parseBody(req);
        const human = coordinationService.upsertHuman({ ...body, userId });
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: true, human }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    }

    if (req.method === 'DELETE' && pathname.startsWith('/api/humans/')) {
      const userId = decodeURIComponent(pathname.replace('/api/humans/', ''));
      const removed = coordinationService.removeEntity(userId);
      res.writeHead(removed ? 200 : 404, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ ok: removed, userId }));
    }

    if (req.method === 'POST' && pathname === '/api/review/refactor') {
      try {
        const body = await parseBody(req);
        const plan = coordinationService.triggerCrossModelReview(body);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: true, reviewPlan: plan }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ ok: false, error: err.message }));
      }
    }

    if (req.method === 'POST' && pathname === '/api/docker/refresh') {
      const containers = dockerBridge ? await dockerBridge.syncNow() : [];
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ ok: true, count: containers.length, containers }));
    }

    const safePath = pathname === '/' ? '/index.html' : pathname;
    const filePath = path.join(publicDir, path.normalize(safePath).replace(/^(\.\.[\/\\])+/, ''));
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      return fs.createReadStream(filePath).pipe(res);
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: false, error: 'Ruta no encontrada' }));
  });
}

module.exports = { createWebAppServer };
