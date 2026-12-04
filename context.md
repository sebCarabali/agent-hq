This file is a merged representation of a subset of the codebase, containing files not matching ignore patterns, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of a subset of the repository's contents that is considered the most important context.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching these patterns are excluded: node_modules/**, dist/**, build/**, .git/**, *.lock, package-lock.json
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
````
public/
  css/
    styles.css
  js/
    app.js
    renderer.js
  index.html
src/
  application/
    services.js
  domain/
    models.js
  infrastructure/
    providers/
      claudeTelemetry.js
      registry.js
    server/
      webServer.js
package.json
README.md
server.js
````

# Files

## File: public/css/styles.css
````css
:root {
  --bg: #141218;
  --panel: #1e1b24;
  --subtle: #16131c;
  --border: #332d3d;
  --text: #f5f3f7;
  --muted: #a69eb0;
  --amber: #f59e0b;
  --emerald: #10b981;
  --sky: #38bdf8;
  --violet: #a78bfa;
  --pink: #ec4899;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: var(--bg);
  color: var(--text);
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

header {
  background: #1b1822;
  border-bottom: 1px solid var(--border);
  padding: 8px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  z-index: 10;
  transition: box-shadow 0.35s ease, border-color 0.35s ease;
}

body.party-active header {
  border-bottom-color: var(--pink);
  box-shadow: 0 0 24px rgba(236, 72, 153, 0.35);
}

.brand {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
}

.brand-icon {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  background: linear-gradient(135deg, #d97706, #f59e0b);
  color: #141218;
  font-weight: 900;
  display: grid;
  place-items: center;
  font-size: 15px;
  flex-shrink: 0;
}

.brand-title {
  font-weight: 700;
  font-size: 13px;
}

.brand-sub {
  font-size: 10px;
  color: var(--muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 250px;
}

.pill {
  font-size: 11px;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 999px;
  background: #121017;
  border: 1px solid var(--border);
  white-space: nowrap;
}

.controls {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

select,
input,
button {
  background: #121017;
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 5px 9px;
  font-size: 11px;
  font-weight: 600;
  transition: all 0.15s ease;
}

select,
button {
  cursor: pointer;
}

input {
  cursor: text;
}

button:hover,
select:hover {
  border-color: var(--amber);
  background: #241f2d;
}

button.primary {
  background: #d97706;
  border-color: #f59e0b;
  color: #141218;
  font-weight: 700;
}

button.primary:hover {
  background: #f59e0b;
}

button.review {
  background: rgba(167, 139, 250, 0.16);
  border-color: #a78bfa;
  color: #ede9fe;
}

button.human {
  background: rgba(16, 185, 129, 0.16);
  border-color: #34d399;
  color: #d1fae5;
}

button.hook-btn {
  background: rgba(245, 158, 11, 0.16);
  border-color: #fbbf24;
  color: #fef3c7;
}

button.hook-btn.installed {
  background: rgba(16, 185, 129, 0.16);
  border-color: #34d399;
  color: #a7f3d0;
}

button.party {
  background: rgba(236, 72, 153, 0.16);
  border-color: #f472b6;
  color: #fce7f3;
}

button.party.active {
  background: linear-gradient(90deg, #ec4899, #8b5cf6, #f59e0b);
  border-color: #fff;
  color: #fff;
  animation: partyPulse 1.2s infinite alternate;
}

@keyframes partyPulse {
  from { box-shadow: 0 0 6px rgba(236, 72, 153, 0.5); transform: scale(1); }
  to   { box-shadow: 0 0 16px rgba(245, 158, 11, 0.85); transform: scale(1.03); }
}

.floor-tabs {
  display: inline-flex;
  background: #121017;
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 2px;
  gap: 2px;
}

.floor-tab {
  border: none;
  background: transparent;
  color: var(--muted);
  padding: 4px 9px;
  border-radius: 4px;
  font-size: 11px;
}

.floor-tab.active {
  background: #2b2536;
  color: #fff;
  box-shadow: inset 0 0 0 1px var(--amber);
}

.main {
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 365px;
  overflow: hidden;
}

.stage {
  position: relative;
  background: #18151d;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

canvas {
  width: 100%;
  height: 100%;
  display: block;
  image-rendering: pixelated;
}

.hud-bar {
  position: absolute;
  bottom: 10px;
  left: 12px;
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  pointer-events: none;
}

.hud-tag {
  background: rgba(20, 18, 24, 0.9);
  border: 1px solid #3c3547;
  padding: 4px 9px;
  border-radius: 5px;
  font-size: 11px;
  color: #e2dce8;
}

aside {
  background: var(--panel);
  border-left: 1px solid var(--border);
  padding: 10px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

aside::-webkit-scrollbar {
  width: 5px;
}

aside::-webkit-scrollbar-thumb {
  background: #3b3447;
  border-radius: 3px;
}

.card {
  background: var(--subtle);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 9px 10px;
  font-size: 12px;
}

.card-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 7px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--muted);
  font-weight: 700;
}

.claude-sync-banner {
  background: #1a1624;
  border: 1px solid #38304a;
  border-radius: 6px;
  padding: 7px 9px;
  font-size: 11px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.agent-card {
  padding: 8px;
  margin-bottom: 6px;
  border-radius: 6px;
  background: #1e1a26;
  border: 1px solid #2d2738;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 6px;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}

.agent-card:hover,
.agent-card.selected {
  border-color: var(--amber);
  background: #272232;
}

.agent-card.working {
  border-left: 3px solid var(--emerald);
  background: #1b2426;
}

.agent-card.idle {
  border-left: 3px solid #64748b;
  opacity: 0.88;
}

.dot {
  width: 9px;
  height: 9px;
  border-radius: 2px;
  display: inline-block;
  margin-right: 5px;
}

.agent-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.mini-btn {
  padding: 2px 7px;
  font-size: 10px;
  border-radius: 4px;
}

.mini-btn.active-work {
  background: rgba(16, 185, 129, 0.22);
  border-color: #34d399;
  color: #a7f3d0;
}

.badge {
  font-size: 10px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 999px;
  background: #2a2436;
  color: var(--amber);
  border: 1px solid #3f3652;
  white-space: nowrap;
}

.badge.human {
  color: #34d399;
  border-color: rgba(52, 211, 153, 0.4);
}

.badge.review {
  color: #c4b5fd;
  border-color: rgba(167, 139, 250, 0.4);
}

pre {
  white-space: pre-wrap;
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  font-size: 11px;
  line-height: 1.4;
  color: #dcd6e4;
  background: #0f0d13;
  padding: 8px;
  border-radius: 6px;
  border: 1px solid var(--border);
  max-height: 155px;
  overflow-y: auto;
}

.inline-form {
  display: flex;
  gap: 5px;
  margin-bottom: 7px;
}

.inline-form input {
  flex: 1;
  min-width: 0;
}

.svc-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5px;
}

.svc-box {
  background: #1e1a26;
  border: 1px solid #2d2738;
  border-radius: 5px;
  padding: 5px 7px;
  font-size: 10px;
}

@media (max-width: 960px) {
  .main {
    grid-template-columns: 1fr;
    grid-template-rows: 58vh 1fr;
  }
  aside {
    border-left: none;
    border-top: 1px solid var(--border);
  }
}
````

## File: public/js/app.js
````javascript
// Client Application Controller: SSE, Claude Live Hooks Sync, Party Mode & Cross-Model Reviewer

const FLOOR_TEXTS = {
  1: '1F · Estudio de Ingeniería (.claude/agents), Sala de Reuniones y Breakroom',
  2: '2F · Estaciones Humanas (API REST), Pair Programming y Lounge',
  3: '3F · Sala de Servidores (Racks LED) y Auditorio'
};

const appState = {
  currentFloor: 1,
  selectedEntityId: null,
  activeProvider: 'claude',
  partyMode: false,
  claudeLiveStatus: {
    connected: false,
    hooksInstalled: false,
    lastSummary: 'Esperando actividad de Claude Code CLI...'
  },
  entities: [],
  providers: [],
  services: [],
  workspaceRoot: ''
};

const canvas = document.getElementById('canvas');
const renderer = new window.OfficePixelRenderer(canvas);

function startRenderLoop() {
  function tick(now) {
    renderer.renderFrame(now, appState, appState.currentFloor, appState.selectedEntityId);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function setFloor(num) {
  appState.currentFloor = Number(num);
  document.getElementById('hudFloorLabel').textContent = FLOOR_TEXTS[appState.currentFloor] || '';
  document.querySelectorAll('.floor-tab').forEach((el) => {
    el.classList.toggle('active', Number(el.dataset.floor) === appState.currentFloor);
  });
}

function syncClaudeTelemetryUI() {
  const meta = appState.claudeLiveStatus || {};
  const installBtn = document.getElementById('installHooksBtn');
  const summaryEl = document.getElementById('claudeLiveSummary');
  if (installBtn) {
    installBtn.classList.toggle('installed', Boolean(meta.hooksInstalled));
    installBtn.textContent = meta.hooksInstalled ? '🪝 Hooks Claude Activos' : '🪝 Conectar Hooks Claude';
  }
  if (summaryEl) {
    summaryEl.textContent = meta.lastSummary || 'Esperando actividad de Claude Code CLI...';
  }
}

function syncPartyModeUI() {
  const btn = document.getElementById('partyModeBtn');
  const active = Boolean(appState.partyMode);
  document.body.classList.toggle('party-active', active);
  btn.classList.toggle('active', active);
  btn.textContent = active ? '🎉 Party ON (Sala Reunión)' : '🎉 Party Mode';
  if (active && appState.currentFloor !== 1) {
    setFloor(1);
  }
}

function syncProviderDropdown() {
  const sel = document.getElementById('providerSelect');
  if (appState.providers && appState.providers.length > 0) {
    sel.innerHTML = appState.providers.map((p) => `<option value="${p.id}">${p.label}</option>`).join('');
  }
  sel.value = appState.activeProvider || 'claude';
  document.getElementById('activeProviderPill').textContent = (appState.activeProvider || 'claude').toUpperCase();
}

function renderServices() {
  const grid = document.getElementById('servicesGrid');
  grid.innerHTML = (appState.services || []).map((s) => `
    <div class="svc-box">
      <div style="display:flex;justify-content:space-between;">
        <strong>${s.name}</strong>
        <span style="color:#34d399;">●</span>
      </div>
      <div style="color:#a69eb0;margin-top:2px;">${s.detail}</div>
    </div>
  `).join('');
}

function renderSidebar() {
  const list = document.getElementById('entityList');
  const ents = appState.entities || [];
  document.getElementById('entCount').textContent = ents.length;

  list.innerHTML = ents.map((e) => {
    const style = (window.ROLE_STYLES || {})[String(e.name || '').toLowerCase()] || {};
    const color = e.appearance?.shirt || style.shirt || '#f59e0b';
    const isHuman = e.kind === 'human';
    const isReview = e.status === 'reviewing';
    const isWorking = e.status === 'working' || e.status === 'active';
    const statusClass = isWorking ? 'working' : 'idle';

    return `
      <div class="agent-card ${statusClass} ${e.id === appState.selectedEntityId ? 'selected' : ''}" onclick="focusEntity('${e.id}', ${e.floor})">
        <div style="flex:1;min-width:0;">
          <div><span class="dot" style="background:${color};"></span><strong>${e.name}</strong></div>
          <div style="font-size:11px;color:#a69eb0;margin-top:2px;line-height:1.3;">${e.role}</div>
          <div style="font-size:10px;color:#787185;margin-top:2px;">${e.task}</div>
        </div>
        <div class="agent-actions" onclick="event.stopPropagation()">
          <span class="badge ${isHuman ? 'human' : (isReview ? 'review' : '')}">Piso ${e.floor}</span>
          ${!isHuman ? `
            <button class="mini-btn ${isWorking ? 'active-work' : ''}" onclick="toggleAgentWork('${e.id}', '${isWorking ? 'idle' : 'working'}')">
              ${isWorking ? '💻 Trabajando' : '☕ En espera'}
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function focusEntity(id, floor) {
  appState.selectedEntityId = id;
  setFloor(floor);
  renderSidebar();
}

async function installClaudeHooks() {
  const resp = await fetch('/api/claude/install-hooks', { method: 'POST' });
  const data = await resp.json();
  if (data.ok) {
    appState.claudeLiveStatus.hooksInstalled = true;
    appState.claudeLiveStatus.lastSummary = `Hooks instalados en ${data.settingsPath}`;
    syncClaudeTelemetryUI();
  }
}

async function toggleAgentWork(agentId, nextStatus) {
  await fetch(`/api/agents/${encodeURIComponent(agentId)}/status`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: nextStatus })
  });
}

async function togglePartyMode() {
  await fetch('/api/office/party', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ enabled: !appState.partyMode })
  });
}

async function switchProvider(providerId) {
  await fetch('/api/providers/select', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ providerId })
  });
}

async function reloadProviders() {
  await fetch('/api/providers/reload', { method: 'POST' });
}

async function registerCustomProvider() {
  const id = document.getElementById('customProviderId').value.trim();
  const label = document.getElementById('customProviderLabel').value.trim() || id;
  if (!id) return;
  await fetch('/api/providers/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, label, defaultFloor: 1, defaultZone: 'f1_dev' })
  });
  document.getElementById('customProviderId').value = '';
  document.getElementById('customProviderLabel').value = '';
  await switchProvider(id.toLowerCase());
}

async function connectDemoHuman() {
  await fetch('/api/humans/connect', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userId: 'human-sebastian',
      name: 'Sebastian (API)',
      role: 'Lead Engineer · xviewver',
      floor: 1,
      zone: 'f1_dev',
      activity: 'Supervisando slices de xviewver',
      bubble: '🟢 Online · API'
    })
  });
  setFloor(1);
}

async function requestCrossModelReview() {
  const reviewerModel = document.getElementById('reviewerModelInput').value.trim() || 'gemini-reviewer';
  const resp = await fetch('/api/review/refactor', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      reviewerModel,
      targetSummary: `Workspace: ${appState.workspaceRoot} · Proveedor: ${appState.activeProvider}`,
      designPatterns: ['Strategy', 'Factory/Registry', 'Observer', 'Clean/Hexagonal'],
      solidFocus: ['SRP', 'OCP', 'LSP', 'ISP', 'DIP']
    })
  });
  const data = await resp.json();
  if (data.ok && data.reviewPlan) {
    document.getElementById('reviewOutput').textContent = data.reviewPlan.prompt;
    setFloor(1);
  }
}

canvas.addEventListener('click', (ev) => {
  const rect = canvas.getBoundingClientRect();
  const cx = (ev.clientX - rect.left) * (canvas.width / rect.width);
  const cy = (ev.clientY - rect.top) * (canvas.height / rect.height);
  const floorEntities = (appState.entities || []).filter((e) => e.floor === appState.currentFloor);
  for (const ent of floorEntities) {
    if (Math.abs(cx - (ent._renderX || 0)) < 22 && Math.abs(cy - (ent._renderY || 0)) < 34) {
      appState.selectedEntityId = ent.id;
      renderSidebar();
      break;
    }
  }
});

function connectSSE() {
  const es = new EventSource('/events');
  es.onopen = () => {
    document.getElementById('connBadge').textContent = '● Live :4545';
    document.getElementById('connBadge').style.color = '#34d399';
  };
  es.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.type === 'SNAPSHOT') {
      appState.entities = msg.entities || [];
      appState.activeProvider = msg.activeProvider || 'claude';
      appState.providers = msg.providers || [];
      appState.services = msg.services || [];
      appState.partyMode = Boolean(msg.partyMode);
      if (msg.claudeLiveStatus) {
        appState.claudeLiveStatus = msg.claudeLiveStatus;
      }
      if (msg.workspaceRoot) {
        appState.workspaceRoot = msg.workspaceRoot;
        document.getElementById('workspaceBadge').textContent = msg.workspaceRoot;
      }
      syncProviderDropdown();
      syncPartyModeUI();
      syncClaudeTelemetryUI();
      renderServices();
    } else if (msg.type === 'CLAUDE_TELEMETRY_UPDATED' && msg.claudeLiveStatus) {
      appState.claudeLiveStatus = msg.claudeLiveStatus;
      syncClaudeTelemetryUI();
    } else if (msg.type === 'PARTY_MODE_CHANGED') {
      appState.partyMode = Boolean(msg.partyMode);
      syncPartyModeUI();
    } else if (msg.type === 'PROVIDER_SYNCED') {
      appState.entities = msg.entities || [];
      appState.activeProvider = msg.activeProvider;
      if (msg.providers) appState.providers = msg.providers;
      syncProviderDropdown();
    } else if (msg.type === 'PROVIDERS_UPDATED') {
      appState.providers = msg.providers || [];
      syncProviderDropdown();
    } else if (msg.type === 'ENTITY_UPSERT' && msg.entity) {
      const idx = appState.entities.findIndex((x) => x.id === msg.entity.id);
      if (idx >= 0) appState.entities[idx] = msg.entity;
      else appState.entities.push(msg.entity);
    } else if (msg.type === 'ENTITY_REMOVE') {
      appState.entities = appState.entities.filter((x) => x.id !== msg.entityId);
    } else if (msg.type === 'CROSS_MODEL_REVIEW' && msg.entity) {
      const idx = appState.entities.findIndex((x) => x.id === msg.entity.id);
      if (idx >= 0) appState.entities[idx] = msg.entity;
      else appState.entities.push(msg.entity);
      if (msg.reviewPlan) {
        document.getElementById('reviewOutput').textContent = msg.reviewPlan.prompt;
      }
    }
    renderSidebar();
  };
  es.onerror = () => {
    document.getElementById('connBadge').textContent = '● Reconectando...';
    document.getElementById('connBadge').style.color = '#fbbf24';
  };
}

startRenderLoop();
connectSSE();
````

## File: public/js/renderer.js
````javascript
// Pixel-Art Office Canvas Renderer & Character Animation Engine

const ROLE_STYLES = {
  architect: { shirt: '#d97706', hair: '#292524', skin: '#f1c27d', glasses: true, icon: '📐' },
  dba:       { shirt: '#0d9488', hair: '#1e293b', skin: '#e0ac69', glasses: true, icon: '🗄️' },
  dev:       { shirt: '#2563eb', hair: '#451a03', skin: '#ffdbac', glasses: false, icon: '💻' },
  pm:        { shirt: '#e11d48', hair: '#1c1917', skin: '#e0ac69', glasses: false, icon: '📋' },
  test:      { shirt: '#16a34a', hair: '#7c2d12', skin: '#c68642', glasses: true, icon: '🧪' },
  ux:        { shirt: '#9333ea', hair: '#312e81', skin: '#f1c27d', glasses: false, icon: '🎨' }
};

const WORK_DESK_SLOTS = [
  { x: 160, y: 192 },
  { x: 340, y: 192 },
  { x: 520, y: 192 },
  { x: 160, y: 472 },
  { x: 340, y: 472 },
  { x: 520, y: 472 }
];

const MEETING_ROOM_SLOTS = [
  { x: 765, y: 125 },
  { x: 855, y: 122 },
  { x: 945, y: 125 },
  { x: 765, y: 292 },
  { x: 855, y: 295 },
  { x: 945, y: 292 },
  { x: 718, y: 208 },
  { x: 992, y: 208 }
];

const IDLE_BREAKROOM_SLOTS = [
  { x: 735, y: 465 },
  { x: 815, y: 465 },
  { x: 760, y: 540 },
  { x: 840, y: 540 },
  { x: 920, y: 555 },
  { x: 975, y: 465 }
];

const PARTY_QUOTES = [
  '🎉 ¡Party Mode!',
  '🥳 ¡Sprint completado!',
  '🍕 ¡Reunión festiva!',
  '✨ ¡Código limpio!',
  '🎵 ¡A celebrar equipo!',
  '🚀 ¡Deploy exitoso!'
];

class OfficePixelRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.actorStates = new Map();
    this.particles = [];
    this.lastTime = performance.now();
  }

  getOrCreateActor(ent, idx, partyMode) {
    let actor = this.actorStates.get(ent.id);
    const desk = WORK_DESK_SLOTS[idx % WORK_DESK_SLOTS.length];
    const lounge = IDLE_BREAKROOM_SLOTS[idx % IDLE_BREAKROOM_SLOTS.length];

    if (!actor) {
      const startPos = ent.status === 'working' ? desk : lounge;
      actor = {
        x: startPos.x,
        y: startPos.y,
        targetX: startPos.x,
        targetY: startPos.y,
        mode: ent.status === 'working' ? 'working' : 'idle',
        walkPhase: idx * 0.9
      };
      this.actorStates.set(ent.id, actor);
    }

    if (partyMode) {
      const spot = MEETING_ROOM_SLOTS[idx % MEETING_ROOM_SLOTS.length];
      actor.targetX = spot.x;
      actor.targetY = spot.y;
    } else if (ent.id && ent.id.startsWith('reviewer-')) {
      actor.targetX = 855;
      actor.targetY = 205;
    } else if (ent.status === 'idle') {
      actor.targetX = lounge.x;
      actor.targetY = lounge.y;
    } else {
      actor.targetX = desk.x;
      actor.targetY = desk.y;
    }

    return actor;
  }

  stepPhysics(dt, entities, currentFloor, partyMode) {
    const floorEntities = entities.filter((e) => e.floor === currentFloor);

    floorEntities.forEach((ent, idx) => {
      const actor = this.getOrCreateActor(ent, idx, partyMode);
      const dx = actor.targetX - actor.x;
      const dy = actor.targetY - actor.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 2.5) {
        const speed = partyMode ? 175 : 150;
        const step = Math.min(dist, speed * dt);
        actor.x += (dx / dist) * step;
        actor.y += (dy / dist) * step;
        actor.walkPhase += dt * 14;
        actor.mode = 'walking';
      } else {
        actor.x = actor.targetX;
        actor.y = actor.targetY;
        if (partyMode) {
          actor.mode = 'party';
        } else if (ent.status === 'idle') {
          actor.mode = 'idle';
        } else {
          actor.mode = 'working';
        }
      }

      if (actor.mode === 'working' && Math.random() < dt * 2.6) {
        const glyphs = ['<>', '01', '⚡', '{}', '✓'];
        this.particles.push({
          x: actor.x + (Math.random() * 24 - 12),
          y: actor.y - 26,
          vx: (Math.random() - 0.5) * 12,
          vy: -22 - Math.random() * 14,
          life: 1.0,
          text: glyphs[Math.floor(Math.random() * glyphs.length)],
          color: '#38bdf8'
        });
      }
    });

    if (partyMode && currentFloor === 1 && Math.random() < dt * 28) {
      const colors = ['#f43f5e', '#f59e0b', '#10b981', '#38bdf8', '#a855f7', '#fde047'];
      this.particles.push({
        x: 695 + Math.random() * 320,
        y: 48,
        vx: (Math.random() - 0.5) * 35,
        vy: 42 + Math.random() * 45,
        life: 1.8,
        size: 4 + Math.random() * 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        confetti: true
      });
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  drawWoodPlanks(x, y, w, h) {
    const ctx = this.ctx;
    ctx.fillStyle = '#b6895b';
    ctx.fillRect(x, y, w, h);
    const plankH = 16;
    const plankW = 48;
    for (let py = y; py < y + h; py += plankH) {
      const row = Math.floor((py - y) / plankH);
      ctx.fillStyle = row % 2 === 0 ? '#be9163' : '#ae8052';
      ctx.fillRect(x, py, w, Math.min(plankH - 1, y + h - py));
      ctx.fillStyle = '#8c6239';
      ctx.fillRect(x, py + plankH - 1, w, 1);
      const offset = (row % 2) * 24;
      for (let px = x + offset; px < x + w; px += plankW) {
        ctx.fillRect(px, py, 1, Math.min(plankH, y + h - py));
      }
    }
  }

  drawCreamTiles(x, y, w, h, c1 = '#dfd3be', c2 = '#d3c4aa') {
    const ctx = this.ctx;
    const size = 20;
    for (let py = y; py < y + h; py += size) {
      for (let px = x; px < x + w; px += size) {
        const even = ((Math.floor(px / size) + Math.floor(py / size)) % 2) === 0;
        ctx.fillStyle = even ? c1 : c2;
        ctx.fillRect(px, py, Math.min(size, x + w - px), Math.min(size, y + h - py));
      }
    }
    ctx.strokeStyle = '#b8a68a';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, w, h);
  }

  drawOuterWalls(x, y, w, h) {
    const ctx = this.ctx;
    ctx.fillStyle = '#3b3340';
    ctx.fillRect(x - 10, y - 26, w + 20, h + 36);
    ctx.fillStyle = '#574b5e';
    ctx.fillRect(x - 10, y - 26, w + 20, 22);
    ctx.fillStyle = '#29232d';
    ctx.fillRect(x - 10, y - 4, w + 20, 4);
  }

  drawBookshelf(x, y) {
    const ctx = this.ctx;
    ctx.fillStyle = '#5c3a21';
    ctx.fillRect(x, y, 54, 42);
    ctx.fillStyle = '#3d2514';
    ctx.fillRect(x + 3, y + 4, 48, 10);
    ctx.fillRect(x + 3, y + 17, 48, 10);
    ctx.fillRect(x + 3, y + 30, 48, 9);
    const bookColors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#a855f7', '#ec4899'];
    for (let shelf = 0; shelf < 3; shelf++) {
      for (let b = 0; b < 8; b++) {
        ctx.fillStyle = bookColors[(shelf * 3 + b) % bookColors.length];
        ctx.fillRect(x + 5 + b * 5.8, y + 5 + shelf * 13, 4, 8);
      }
    }
  }

  drawPixelDesk(x, y, t, isOccupiedWorking, screenHue = '#38bdf8') {
    const ctx = this.ctx;
    ctx.fillStyle = '#27272a';
    ctx.fillRect(x - 12, y + 18, 24, 12);
    ctx.fillStyle = '#3f3f46';
    ctx.fillRect(x - 10, y + 24, 20, 8);

    ctx.fillStyle = '#6b4226';
    ctx.fillRect(x - 38, y - 2, 76, 24);
    ctx.fillStyle = '#9c663d';
    ctx.fillRect(x - 36, y - 2, 72, 18);
    ctx.fillStyle = '#3f2716';
    ctx.fillRect(x - 34, y + 22, 6, 10);
    ctx.fillRect(x + 28, y + 22, 6, 10);

    if (isOccupiedWorking) {
      ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
      ctx.fillRect(x - 24, y - 22, 48, 28);
    }

    ctx.fillStyle = '#18181b';
    ctx.fillRect(x - 16, y - 16, 32, 18);
    ctx.fillStyle = isOccupiedWorking ? screenHue : '#1e293b';
    ctx.fillRect(x - 14, y - 14, 28, 13);

    if (isOccupiedWorking) {
      ctx.fillStyle = '#0f172a';
      const step = Math.floor(t * 0.012) % 3;
      ctx.fillRect(x - 11, y - 11 + step * 2, 15, 2);
      ctx.fillRect(x - 11, y - 7 + step * 2, 21, 2);
    }

    ctx.fillStyle = '#52525b';
    ctx.fillRect(x - 4, y + 2, 8, 3);
    ctx.fillStyle = '#d4d4d8';
    ctx.fillRect(x - 12, y + 7, 22, 5);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 21, y + 4, 6, 6);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(x + 22, y + 5, 4, 2);
  }

  drawPottedPlant(x, y) {
    const ctx = this.ctx;
    ctx.fillStyle = '#b45309';
    ctx.fillRect(x - 7, y + 6, 14, 11);
    ctx.fillStyle = '#92400e';
    ctx.fillRect(x - 8, y + 4, 16, 3);
    ctx.fillStyle = '#15803d';
    ctx.fillRect(x - 10, y - 7, 20, 11);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(x - 6, y - 13, 12, 8);
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(x - 3, y - 10, 4, 4);
  }

  drawWaterCoolerAndCoffee(x, y) {
    const ctx = this.ctx;
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(x, y + 10, 18, 26);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(x + 2, y - 4, 14, 14);
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(x + 4, y - 2, 10, 6);

    ctx.fillStyle = '#78716c';
    ctx.fillRect(x + 26, y + 12, 48, 24);
    ctx.fillStyle = '#d6d3d1';
    ctx.fillRect(x + 26, y + 10, 48, 4);
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(x + 34, y, 16, 11);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(x + 46, y + 3, 2, 2);
  }

  drawFloor1(t, entities, partyMode) {
    const ctx = this.ctx;
    this.drawOuterWalls(32, 36, 996, 596);
    this.drawWoodPlanks(32, 36, 650, 596);
    this.drawWoodPlanks(682, 36, 346, 350);
    this.drawCreamTiles(682, 386, 346, 246);

    ctx.fillStyle = '#4a3f52';
    ctx.fillRect(678, 36, 8, 130);
    ctx.fillRect(678, 245, 8, 215);
    ctx.fillRect(678, 535, 8, 97);
    ctx.fillRect(682, 382, 346, 8);

    ctx.fillStyle = '#7c2d12';
    ctx.fillRect(110, 292, 460, 76);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.strokeRect(114, 296, 452, 68);

    this.drawBookshelf(52, 42);
    this.drawBookshelf(118, 42);
    this.drawBookshelf(540, 42);
    this.drawPottedPlant(48, 595);
    this.drawPottedPlant(648, 62);
    this.drawPottedPlant(648, 595);

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(250, 42, 180, 38);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.strokeRect(250, 42, 180, 38);
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(266, 52, 36, 16);
    ctx.fillStyle = '#10b981';
    ctx.fillRect(322, 52, 36, 16);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(378, 52, 36, 16);

    const hues = ['#38bdf8', '#2dd4bf', '#60a5fa', '#fb7185', '#4ade80', '#c084fc'];
    WORK_DESK_SLOTS.forEach((slot, idx) => {
      const ent = entities[idx];
      const actor = ent ? this.actorStates.get(ent.id) : null;
      const isWorkingAtDesk = Boolean(!partyMode && actor && actor.mode === 'working');
      this.drawPixelDesk(slot.x, slot.y - 17, t, isWorkingAtDesk, hues[idx % hues.length]);
    });

    ctx.fillStyle = '#78350f';
    ctx.fillRect(745, 145, 220, 125);
    ctx.fillStyle = '#92400e';
    ctx.fillRect(751, 151, 208, 113);

    const chairs = [
      [780, 128], [845, 128], [910, 128],
      [780, 276], [845, 276], [910, 276],
      [726, 195], [972, 195]
    ];
    ctx.fillStyle = '#27272a';
    chairs.forEach(([cx, cy]) => ctx.fillRect(cx, cy, 22, 14));

    ctx.fillStyle = partyMode ? '#3b0764' : '#1e1b4b';
    ctx.fillRect(745, 44, 220, 42);
    ctx.strokeStyle = partyMode ? '#f472b6' : '#a78bfa';
    ctx.strokeRect(745, 44, 220, 42);
    ctx.fillStyle = partyMode ? '#fde047' : '#ede9fe';
    ctx.font = 'bold 10px monospace';
    ctx.fillText(partyMode ? '🎉 PARTY MODE · SALA REUNIÓN' : 'SALA REUNIÓN · SOLID & REVIEW', 762, 62);
    ctx.fillStyle = partyMode ? '#f472b6' : '#34d399';
    ctx.fillText(partyMode ? '🥳 ¡TODOS LOS AGENTES REUNIDOS!' : 'SRP · OCP · LSP · ISP · DIP', 766, 77);

    if (partyMode) {
      const discoColors = [
        'rgba(236, 72, 153, 0.16)',
        'rgba(245, 158, 11, 0.16)',
        'rgba(56, 189, 248, 0.16)',
        'rgba(168, 85, 247, 0.16)'
      ];
      const cIdx = Math.floor(t * 0.004) % discoColors.length;
      ctx.fillStyle = discoColors[cIdx];
      ctx.fillRect(686, 38, 340, 344);
    }

    this.drawWaterCoolerAndCoffee(710, 402);
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(855, 495, 130, 46);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(855, 485, 130, 13);
    this.drawPottedPlant(1002, 412);
  }

  drawFloor2(t) {
    this.drawOuterWalls(32, 36, 996, 596);
    this.drawWoodPlanks(32, 36, 540, 596);
    this.drawCreamTiles(572, 36, 456, 596, '#e5dec9', '#d8ceb4');
    this.drawBookshelf(54, 42);
    this.drawPixelDesk(190, 200, t, true, '#10b981');
    this.drawPixelDesk(390, 200, t, true, '#34d399');
    this.drawPixelDesk(190, 430, t, false, '#10b981');
    this.drawPixelDesk(390, 430, t, false, '#34d399');
    this.drawWaterCoolerAndCoffee(630, 420);
    this.drawPottedPlant(996, 62);
  }

  drawFloor3(t) {
    const ctx = this.ctx;
    this.drawOuterWalls(32, 36, 996, 596);
    this.drawCreamTiles(32, 36, 470, 596, '#cbd5e1', '#94a3b8');
    this.drawWoodPlanks(502, 36, 526, 596);
    for (let r = 0; r < 4; r++) {
      const rx = 64 + r * 104;
      ctx.fillStyle = '#18181b';
      ctx.fillRect(rx, 95, 78, 220);
      for (let u = 0; u < 7; u++) {
        const uy = 110 + u * 27;
        ctx.fillStyle = '#27272a';
        ctx.fillRect(rx + 8, uy, 62, 17);
        const blink = Math.sin(t * 0.008 + r + u) > 0;
        ctx.fillStyle = blink ? '#22c55e' : '#38bdf8';
        ctx.fillRect(rx + 12, uy + 5, 5, 5);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(rx + 21, uy + 5, 5, 5);
      }
    }
    ctx.fillStyle = '#581c87';
    ctx.fillRect(555, 80, 425, 130);
    ctx.strokeStyle = '#fbbf24';
    ctx.strokeRect(555, 80, 425, 130);
    ctx.fillStyle = '#fef3c7';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('AUDITORIO · DEMOS & ARCHITECTURE', 645, 150);
  }

  drawCharacter(ent, actor, t, idx, selectedEntityId) {
    const ctx = this.ctx;
    const style = ROLE_STYLES[String(ent.name || '').toLowerCase()] || {};
    const isHuman = ent.kind === 'human';
    const isSelected = ent.id === selectedEntityId;
    const shirt = ent.appearance?.shirt || style.shirt || (isHuman ? '#10b981' : '#f59e0b');
    const skin = ent.appearance?.skin || style.skin || '#f1c27d';
    const hair = ent.appearance?.hair || style.hair || '#292524';
    const glasses = ent.appearance?.glasses ?? style.glasses ?? false;

    let bounceY = 0;
    let leftArmOffset = 0;
    let rightArmOffset = 0;
    let leftLegOffset = 0;
    let rightLegOffset = 0;

    if (actor.mode === 'walking') {
      bounceY = Math.abs(Math.sin(actor.walkPhase)) * 3;
      leftLegOffset = Math.sin(actor.walkPhase) * 3;
      rightLegOffset = -Math.sin(actor.walkPhase) * 3;
      leftArmOffset = -Math.sin(actor.walkPhase) * 2;
      rightArmOffset = Math.sin(actor.walkPhase) * 2;
    } else if (actor.mode === 'working') {
      bounceY = Math.abs(Math.sin(t * 0.012 + idx)) * 1.5;
      leftArmOffset = Math.sin(t * 0.032 + idx) * 2.5;
      rightArmOffset = -Math.sin(t * 0.032 + idx) * 2.5;
    } else if (actor.mode === 'party') {
      bounceY = Math.abs(Math.sin(t * 0.014 + idx * 1.1)) * 6;
      leftArmOffset = -8 + Math.sin(t * 0.02 + idx) * 2;
      rightArmOffset = -8 - Math.sin(t * 0.02 + idx) * 2;
    } else {
      bounceY = Math.sin(t * 0.004 + idx) * 1;
    }

    const x = Math.round(actor.x);
    const y = Math.round(actor.y - bounceY);

    ent._renderX = x;
    ent._renderY = y;

    ctx.fillStyle = 'rgba(20, 14, 10, 0.36)';
    ctx.beginPath();
    ctx.ellipse(x, Math.round(actor.y + 18), 13, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    if (isSelected) {
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 17, y - 34, 34, 54);
    }

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x - 7, y + 9 + leftLegOffset, 5, 8);
    ctx.fillRect(x + 2, y + 9 + rightLegOffset, 5, 8);

    ctx.fillStyle = shirt;
    ctx.fillRect(x - 10, y - 6, 20, 16);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x - 3, y - 6, 6, 3);

    ctx.fillStyle = skin;
    ctx.fillRect(x - 14, y - 4 + leftArmOffset, 4, 10);
    ctx.fillRect(x + 10, y - 4 + rightArmOffset, 4, 10);

    ctx.fillStyle = skin;
    ctx.fillRect(x - 9, y - 24, 18, 18);

    ctx.fillStyle = hair;
    ctx.fillRect(x - 10, y - 28, 20, 6);
    ctx.fillRect(x - 10, y - 24, 3, 8);
    ctx.fillRect(x + 7, y - 24, 3, 8);

    ctx.fillStyle = '#18181b';
    ctx.fillRect(x - 5, y - 16, 3, 3);
    ctx.fillRect(x + 2, y - 16, 3, 3);
    if (glasses) {
      ctx.strokeStyle = '#18181b';
      ctx.lineWidth = 1;
      ctx.strokeRect(x - 7, y - 18, 6, 5);
      ctx.strokeRect(x + 1, y - 18, 6, 5);
    }

    let bubbleText = ent.bubble || `${style.icon || '⚡'} ${ent.name}`;
    if (actor.mode === 'party') {
      bubbleText = PARTY_QUOTES[idx % PARTY_QUOTES.length];
    } else if (actor.mode === 'walking') {
      bubbleText = `🚶 ${ent.name}`;
    } else if (actor.mode === 'working' && ent.bubble) {
      bubbleText = ent.bubble;
    } else if (actor.mode === 'idle') {
      bubbleText = ent.bubble && ent.bubble.startsWith('✅') ? ent.bubble : `☕ ${ent.name}`;
    }

    ctx.font = 'bold 10px monospace';
    const tw = ctx.measureText(bubbleText).width;
    const bw = Math.round(tw + 14);
    const bh = 18;
    const bx = Math.round(x - bw / 2);
    const by = Math.round(y - 52);

    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(bx + 2, by + 2, bw, bh);

    ctx.fillStyle = actor.mode === 'party' ? '#fdf2f8' : '#fffbeb';
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = actor.mode === 'party' ? '#db2777' : (actor.mode === 'working' ? '#059669' : '#292524');
    ctx.lineWidth = 1.5;
    ctx.strokeRect(bx, by, bw, bh);

    ctx.fillStyle = actor.mode === 'party' ? '#fdf2f8' : '#fffbeb';
    ctx.beginPath();
    ctx.moveTo(x - 4, by + bh);
    ctx.lineTo(x + 4, by + bh);
    ctx.lineTo(x, by + bh + 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1c1917';
    ctx.fillText(bubbleText, bx + 7, by + 12);

    const nameTag = `${isHuman ? '🟢 ' : ''}${ent.name}`;
    const nw = ctx.measureText(nameTag).width;
    ctx.fillStyle = 'rgba(24, 20, 28, 0.86)';
    ctx.fillRect(x - nw / 2 - 5, Math.round(actor.y + 21), nw + 10, 14);
    ctx.fillStyle = isSelected ? '#fbbf24' : '#fafaf9';
    ctx.fillText(nameTag, x - nw / 2, Math.round(actor.y + 31));
  }

  drawParticles() {
    const ctx = this.ctx;
    for (const p of this.particles) {
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      if (p.confetti) {
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      } else {
        ctx.fillStyle = p.color;
        ctx.font = 'bold 10px monospace';
        ctx.fillText(p.text, Math.round(p.x), Math.round(p.y));
      }
    }
    ctx.globalAlpha = 1;
  }

  renderFrame(now, state, currentFloor, selectedEntityId) {
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;

    const entities = state.entities || [];
    const partyMode = Boolean(state.partyMode);
    this.stepPhysics(dt, entities, currentFloor, partyMode);

    const ctx = this.ctx;
    ctx.fillStyle = '#18151d';
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.imageSmoothingEnabled = false;

    const floorEntities = entities.filter((e) => e.floor === currentFloor);
    if (currentFloor === 1) this.drawFloor1(now, floorEntities, partyMode);
    else if (currentFloor === 2) this.drawFloor2(now);
    else this.drawFloor3(now);

    floorEntities.forEach((ent, idx) => {
      const actor = this.getOrCreateActor(ent, idx, partyMode);
      this.drawCharacter(ent, actor, now, idx, selectedEntityId);
    });

    this.drawParticles();
  }
}

window.OfficePixelRenderer = OfficePixelRenderer;
window.ROLE_STYLES = ROLE_STYLES;
````

## File: public/index.html
````html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AgentHQ · Pixel Agents Office (Claude Live)</title>
  <link rel="stylesheet" href="/css/styles.css" />
</head>
<body>
  <header>
    <div class="brand">
      <div class="brand-icon">👾</div>
      <div>
        <div class="brand-title">AgentHQ · Pixel Agents Office</div>
        <div id="workspaceBadge" class="brand-sub">Cargando proyecto...</div>
      </div>
      <span id="connBadge" class="pill" style="color:#fbbf24;">● Conectando...</span>
    </div>

    <div class="controls">
      <div class="floor-tabs">
        <button class="floor-tab active" data-floor="1" onclick="setFloor(1)">1F · Oficina Agentes</button>
        <button class="floor-tab" data-floor="2" onclick="setFloor(2)">2F · Humanos & Lounge</button>
        <button class="floor-tab" data-floor="3" onclick="setFloor(3)">3F · Servers & Auditorio</button>
      </div>

      <select id="providerSelect" onchange="switchProvider(this.value)" title="Proveedor activo de agentes">
        <option value="claude">Claude (.claude/agents)</option>
        <option value="gemini">Gemini</option>
        <option value="chatgpt">ChatGPT</option>
      </select>
      <button onclick="reloadProviders()" title="Recargar .claude/agents">↻</button>
      <button id="installHooksBtn" class="hook-btn" onclick="installClaudeHooks()" title="Instalar hooks en .claude/settings.local.json">🪝 Conectar Hooks Claude</button>
      <button id="partyModeBtn" class="party" onclick="togglePartyMode()" title="Reunir agentes en la Sala de Reunión">🎉 Party Mode</button>
      <button class="review" onclick="requestCrossModelReview()">🔍 Revisor SOLID</button>
      <button class="human" onclick="connectDemoHuman()">+ Humano API</button>
    </div>
  </header>

  <div class="main">
    <div class="stage">
      <canvas id="canvas" width="1060" height="660"></canvas>
      <div class="hud-bar">
        <div class="hud-tag" id="hudFloorLabel">1F · Estudio de Ingeniería (.claude/agents), Sala de Reuniones y Breakroom</div>
        <div class="hud-tag">Los agentes permanecen en espera hasta que Claude Code CLI los activa</div>
      </div>
    </div>

    <aside>
      <div class="card">
        <div class="card-title">
          <span>Sincronización Claude Code CLI</span>
        </div>
        <div class="claude-sync-banner">
          <div id="claudeLiveSummary" style="color:#e2dce8;">Esperando actividad de Claude Code CLI...</div>
          <div style="font-size:10px;color:#a69eb0;">
            Escucha <code>SubagentStart</code>, <code>PreToolUse</code>, <code>SubagentStop</code> y transcripciones JSONL del proyecto.
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">
          <span>Agentes en Oficina (<span id="entCount">0</span>)</span>
          <span id="activeProviderPill" class="badge">CLAUDE</span>
        </div>
        <div id="entityList"></div>
      </div>

      <div class="card">
        <div class="card-title"><span>Revisor Cruzado (SOLID + Patrones)</span></div>
        <div class="inline-form">
          <input id="reviewerModelInput" type="text" value="gemini-reviewer" placeholder="Modelo revisor" />
          <button class="review" onclick="requestCrossModelReview()">Auditar</button>
        </div>
        <pre id="reviewOutput">Pulsa "Auditar" para generar una revisión cruzada con otro modelo aplicando patrones de diseño y principios SOLID.</pre>
      </div>

      <div class="card">
        <div class="card-title"><span>Proveedores Extensibles</span></div>
        <div class="inline-form">
          <input id="customProviderId" type="text" placeholder="id (ej. ollama)" />
          <input id="customProviderLabel" type="text" placeholder="Nombre" />
        </div>
        <button class="primary" style="width:100%;" onclick="registerCustomProvider()">+ Añadir Proveedor</button>
      </div>

      <div class="card">
        <div class="card-title"><span>Servicios & Telemetría</span></div>
        <div class="svc-row" id="servicesGrid"></div>
      </div>
    </aside>
  </div>

  <script src="/js/renderer.js"></script>
  <script src="/js/app.js"></script>
</body>
</html>
````

## File: src/application/services.js
````javascript
// Application Layer: Casos de Uso, Observer (SSE), Sincronización Claude Live, Party Mode y Revisor SOLID
const path = require('path');
const { OfficeEntity } = require('../domain/models');

const TOOL_ICONS = {
  Edit: '✏️',
  MultiEdit: '✏️',
  Write: '📝',
  Read: '📖',
  Grep: '🔎',
  Glob: '📂',
  Bash: '💻',
  Task: '🚀',
  Agent: '🚀',
  WebSearch: '🌐',
  WebFetch: '🌐'
};

class TelemetryEventBus {
  constructor() {
    this.subscribers = new Set();
  }

  subscribe(res) {
    this.subscribers.add(res);
    res.on('close', () => {
      this.subscribers.delete(res);
    });
  }

  publish(payload) {
    const serialized = `data: ${JSON.stringify(payload)}\n\n`;
    for (const client of this.subscribers) {
      try {
        client.write(serialized);
      } catch (_) {
        this.subscribers.delete(client);
      }
    }
  }
}

class CrossModelReviewerService {
  constructor(providerRegistry) {
    this.providerRegistry = providerRegistry;
  }

  buildRefactorReviewPlan({ activeProviderId, reviewerModel, targetSummary, designPatterns = [], solidFocus = [] }) {
    const activeProvider = this.providerRegistry.get(activeProviderId);
    const patternsList = designPatterns.length
      ? designPatterns.join(', ')
      : 'Strategy, Factory/Registry, Observer, Repository/Adapter';
    const solidList = solidFocus.length
      ? solidFocus.join(', ')
      : 'SRP, OCP, LSP, ISP, DIP';

    const prompt = [
      `Eres un Agente Revisor independiente operando bajo el modelo "${reviewerModel}".`,
      `Audita los cambios generados con "${activeProvider ? activeProvider.label : activeProviderId}".`,
      `Contexto objetivo: ${targetSummary || 'Módulos activos del workspace'}.`,
      `Reglas de auditoría obligatorias:`,
      `1. Verifica y aplica patrones de diseño apropiados (${patternsList}).`,
      `2. Verifica y corrige violaciones a principios SOLID (${solidList}).`,
      `3. Detecta acoplamientos innecesarios, funciones monolíticas o responsabilidades mezcladas.`,
      `4. Propón un plan concreto de refactorización con contratos limpios y pruebas unitarias.`
    ].join('\n');

    return {
      reviewerModel,
      auditedProvider: activeProviderId,
      patterns: patternsList,
      solid: solidList,
      prompt
    };
  }
}

class OfficeCoordinationService {
  constructor({ providerRegistry, eventBus, reviewerService, workspaceRoot }) {
    this.providerRegistry = providerRegistry;
    this.eventBus = eventBus;
    this.reviewerService = reviewerService;
    this.workspaceRoot = workspaceRoot;
    this.activeProviderId = 'claude';
    this.reviewerModel = 'gemini-reviewer';
    this.partyMode = false;
    this.claudeLiveStatus = {
      connected: false,
      hooksInstalled: false,
      lastEventAt: null,
      lastSummary: 'Esperando actividad de Claude Code CLI...'
    };
    this.activeRunMap = new Map(); // claude agent_id -> office entityId
    this.entities = new Map();
    this.services = [
      { id: 'web-4545', name: 'AgentHQ Web & API', source: 'local', detail: 'localhost:4545', port: '4545', status: 'healthy' },
      { id: 'claude-hooks', name: 'Claude Hooks & JSONL', source: 'claude', detail: 'POST /api/claude/hook', port: '4545', status: 'healthy' },
      { id: 'docker-kafka', name: 'kafka-kraft', source: 'docker', detail: 'cp-kafka:7.6', port: '9092', status: 'healthy' },
      { id: 'local-ollama', name: 'Ollama Local', source: 'local', detail: 'localhost:11434', port: '11434', status: 'healthy' }
    ];
  }

  getSnapshot() {
    return {
      type: 'SNAPSHOT',
      workspaceRoot: this.workspaceRoot,
      activeProvider: this.activeProviderId,
      reviewerModel: this.reviewerModel,
      partyMode: this.partyMode,
      claudeLiveStatus: this.claudeLiveStatus,
      providers: this.providerRegistry.listMetadata(),
      entities: [...this.entities.values()],
      services: this.services
    };
  }

  updateClaudeTelemetryMeta(partial) {
    this.claudeLiveStatus = {
      ...this.claudeLiveStatus,
      ...partial
    };
    this.eventBus.publish({
      type: 'CLAUDE_TELEMETRY_UPDATED',
      claudeLiveStatus: this.claudeLiveStatus
    });
  }

  findEntityByAgentType(rawAgentType) {
    if (!rawAgentType) return null;
    const cleaned = String(rawAgentType).trim().split(':').pop().toLowerCase();
    for (const ent of this.entities.values()) {
      if (ent.kind === 'human') continue;
      if (ent.name.toLowerCase() === cleaned || ent.id.toLowerCase() === `claude-file-${cleaned}`) {
        return ent;
      }
    }
    return null;
  }

  handleClaudeHookEvent(payload = {}) {
    const eventName = payload.hook_event_name || payload.event || '';
    const agentRunId = payload.agent_id || payload.subagent_id || null;
    const rawType = payload.agent_type || payload.subagent_type || payload.tool_input?.subagent_type || '';
    const now = Date.now();

    this.claudeLiveStatus.connected = true;
    this.claudeLiveStatus.lastEventAt = now;

    if (eventName === 'SubagentStart' || ((eventName === 'PreToolUse') && (payload.tool_name === 'Agent' || payload.tool_name === 'Task') && rawType)) {
      const normalizedName = String(rawType || 'subagent').split(':').pop();
      let target = this.findEntityByAgentType(normalizedName);

      if (!target) {
        // Subagente dinámico de Claude (ej. Explore, Plan, general-purpose)
        const dynamicId = `claude-ephemeral-${normalizedName.toLowerCase()}`;
        target = this.entities.get(dynamicId);
        if (!target) {
          target = new OfficeEntity({
            id: dynamicId,
            kind: 'claude-ephemeral',
            provider: 'claude',
            name: normalizedName,
            role: 'Subagente dinámico Claude Code',
            floor: 1,
            zoneId: 'f1_dev',
            status: 'working',
            task: payload.tool_input?.description || `Ejecutando subagente ${normalizedName}`,
            bubble: `🚀 ${normalizedName}`,
            x: 340,
            y: 330,
            appearance: { skin: '#f1c27d', hair: '#1e293b', shirt: '#f59e0b', glasses: true }
          });
          this.entities.set(target.id, target);
        }
      }

      if (agentRunId) {
        this.activeRunMap.set(agentRunId, target.id);
      }

      const desc = payload.tool_input?.description || `Subagente activo en Claude Code`;
      target.updateTask(desc, `⚡ ${target.name}: activo`, 'working');
      this.claudeLiveStatus.lastSummary = `SubagentStart → ${target.name}`;
      this.eventBus.publish({ type: 'ENTITY_UPSERT', entity: target });
      this.eventBus.publish({ type: 'CLAUDE_TELEMETRY_UPDATED', claudeLiveStatus: this.claudeLiveStatus });
      return { ok: true, action: 'started', entity: target };
    }

    if (eventName === 'PreToolUse') {
      const toolName = payload.tool_name || 'Tool';
      const icon = TOOL_ICONS[toolName] || '⚙️';
      const fileTarget = payload.tool_input?.file_path
        ? path.basename(payload.tool_input.file_path)
        : (payload.tool_input?.command ? String(payload.tool_input.command).slice(0, 24) : '');
      const detailText = fileTarget ? `${toolName}: ${fileTarget}` : toolName;

      let target = null;
      if (agentRunId && this.activeRunMap.has(agentRunId)) {
        target = this.entities.get(this.activeRunMap.get(agentRunId));
      }
      if (!target && rawType) {
        target = this.findEntityByAgentType(rawType);
      }
      // Si es el agente principal de Claude sin subagente explícito, refleja actividad en 'dev' o el primer agente Claude
      if (!target) {
        target = this.findEntityByAgentType('dev') || [...this.entities.values()].find((e) => e.provider === 'claude');
      }

      if (target) {
        target.updateTask(`Claude ejecutando ${detailText}`, `${icon} ${target.name} · ${detailText}`, 'working');
        this.claudeLiveStatus.lastSummary = `${target.name} → ${detailText}`;
        this.eventBus.publish({ type: 'ENTITY_UPSERT', entity: target });
      }
      this.eventBus.publish({ type: 'CLAUDE_TELEMETRY_UPDATED', claudeLiveStatus: this.claudeLiveStatus });
      return { ok: true, action: 'tool_use', entity: target };
    }

    if (eventName === 'SubagentStop' || ((eventName === 'PostToolUse') && (payload.tool_name === 'Agent' || payload.tool_name === 'Task'))) {
      let target = null;
      if (agentRunId && this.activeRunMap.has(agentRunId)) {
        target = this.entities.get(this.activeRunMap.get(agentRunId));
        this.activeRunMap.delete(agentRunId);
      }
      if (!target && rawType) {
        target = this.findEntityByAgentType(rawType);
      }

      if (target) {
        if (target.kind === 'claude-ephemeral') {
          this.removeEntity(target.id);
        } else {
          target.updateTask('Tarea completada · En espera', `✅ ${target.name} · listo`, 'idle');
          this.eventBus.publish({ type: 'ENTITY_UPSERT', entity: target });
        }
        this.claudeLiveStatus.lastSummary = `SubagentStop → ${target.name}`;
      }
      this.eventBus.publish({ type: 'CLAUDE_TELEMETRY_UPDATED', claudeLiveStatus: this.claudeLiveStatus });
      return { ok: true, action: 'stopped', entity: target };
    }

    if (eventName === 'Stop' || eventName === 'SessionEnd') {
      this.activeRunMap.clear();
      for (const ent of [...this.entities.values()]) {
        if (ent.kind === 'claude-ephemeral') {
          this.removeEntity(ent.id);
        } else if (ent.provider === 'claude' && ent.status === 'working') {
          ent.updateTask('Turno de Claude finalizado · En espera', `☕ ${ent.name}`, 'idle');
          this.eventBus.publish({ type: 'ENTITY_UPSERT', entity: ent });
        }
      }
      this.claudeLiveStatus.lastSummary = `Sesión en reposo (${eventName})`;
      this.eventBus.publish({ type: 'CLAUDE_TELEMETRY_UPDATED', claudeLiveStatus: this.claudeLiveStatus });
      return { ok: true, action: 'session_idle' };
    }

    return { ok: true, action: 'ignored', eventName };
  }

  setPartyMode(enabled) {
    this.partyMode = typeof enabled === 'boolean' ? enabled : !this.partyMode;
    this.eventBus.publish({
      type: 'PARTY_MODE_CHANGED',
      partyMode: this.partyMode
    });
    return this.partyMode;
  }

  setAgentStatus(agentId, { status, task, bubble } = {}) {
    const entity = this.entities.get(agentId);
    if (!entity) {
      throw new Error(`Agente no encontrado: ${agentId}`);
    }
    const nextStatus = status || (entity.status === 'working' ? 'idle' : 'working');
    const defaultBubble = nextStatus === 'working'
      ? `💻 Trabajando (${entity.name})`
      : `☕ En espera (${entity.name})`;
    const defaultTask = nextStatus === 'working'
      ? `Ejecutando tarea en ${entity.name}`
      : 'En espera de activación desde Claude';

    entity.updateTask(
      task || defaultTask,
      bubble || defaultBubble,
      nextStatus
    );

    this.eventBus.publish({ type: 'ENTITY_UPSERT', entity });
    return entity;
  }

  async switchProvider(providerId) {
    if (!this.providerRegistry.has(providerId)) {
      throw new Error(`Proveedor desconocido: ${providerId}`);
    }
    this.activeProviderId = providerId;
    return this.syncActiveProviderAgents();
  }

  registerCustomProvider(config) {
    const created = this.providerRegistry.registerCustomProvider(config);
    this.eventBus.publish({
      type: 'PROVIDERS_UPDATED',
      providers: this.providerRegistry.listMetadata()
    });
    return created;
  }

  async syncActiveProviderAgents() {
    const provider = this.providerRegistry.get(this.activeProviderId);
    if (!provider) return [];

    for (const [key, ent] of this.entities.entries()) {
      if (ent.kind !== 'human') {
        this.entities.delete(key);
      }
    }

    const loaded = await provider.loadAgents({ workspaceRoot: this.workspaceRoot });
    for (const item of loaded) {
      const entity = item instanceof OfficeEntity ? item : new OfficeEntity(item);
      this.entities.set(entity.id, entity);
    }

    this.eventBus.publish({
      type: 'PROVIDER_SYNCED',
      activeProvider: this.activeProviderId,
      providers: this.providerRegistry.listMetadata(),
      entities: [...this.entities.values()]
    });

    return [...this.entities.values()];
  }

  upsertHuman(payload) {
    const id = payload.userId || payload.id || `human-${Date.now()}`;
    const existing = this.entities.get(id);
    if (existing && existing.kind === 'human') {
      if (payload.floor || payload.zone || payload.coords) {
        existing.moveTo(payload.floor || existing.floor, payload.zone || existing.zoneId, payload.coords || null);
      }
      existing.updateTask(
        payload.activity || payload.task || existing.task,
        payload.bubble || existing.bubble,
        payload.status || existing.status
      );
      if (payload.name) existing.name = payload.name;
      if (payload.role) existing.role = payload.role;
      this.eventBus.publish({ type: 'ENTITY_UPSERT', entity: existing });
      return existing;
    }

    const human = new OfficeEntity({
      id,
      kind: 'human',
      provider: 'human-api',
      name: payload.name || 'Usuario Humano',
      role: payload.role || 'Conectado vía API',
      floor: payload.floor || 1,
      zoneId: payload.zone || 'f1_dev',
      status: payload.status || 'working',
      task: payload.activity || payload.task || 'Conectado vía API REST',
      bubble: payload.bubble || '🟢 Online · API',
      x: payload.x || 250,
      y: payload.y || 320,
      appearance: payload.appearance || {
        skin: '#e0ac69',
        hair: '#1e293b',
        shirt: '#10b981',
        glasses: false
      }
    });

    this.entities.set(human.id, human);
    this.eventBus.publish({ type: 'ENTITY_UPSERT', entity: human });
    return human;
  }

  removeEntity(id) {
    const deleted = this.entities.delete(id);
    if (deleted) {
      this.eventBus.publish({ type: 'ENTITY_REMOVE', entityId: id });
    }
    return deleted;
  }

  triggerCrossModelReview(options = {}) {
    if (options.reviewerModel) {
      this.reviewerModel = options.reviewerModel;
    }
    const plan = this.reviewerService.buildRefactorReviewPlan({
      activeProviderId: this.activeProviderId,
      reviewerModel: this.reviewerModel,
      targetSummary: options.targetSummary,
      designPatterns: options.designPatterns,
      solidFocus: options.solidFocus
    });

    const reviewerEntity = new OfficeEntity({
      id: `reviewer-${plan.reviewerModel}`,
      kind: 'provider-agent',
      provider: this.activeProviderId,
      name: `Revisor (${plan.reviewerModel})`,
      role: `Auditor SOLID & Patrones · Revisa ${this.activeProviderId.toUpperCase()}`,
      floor: 1,
      zoneId: 'f1_warroom',
      status: 'reviewing',
      task: `Auditando SOLID y patrones en ${plan.auditedProvider}`,
      bubble: `🔍 Auditando SOLID`,
      x: 855,
      y: 205,
      appearance: {
        skin: '#f1c27d',
        hair: '#312e81',
        shirt: '#8b5cf6',
        glasses: true
      }
    });

    this.entities.set(reviewerEntity.id, reviewerEntity);
    this.eventBus.publish({
      type: 'CROSS_MODEL_REVIEW',
      entity: reviewerEntity,
      reviewPlan: plan
    });

    return plan;
  }
}

module.exports = {
  TelemetryEventBus,
  CrossModelReviewerService,
  OfficeCoordinationService
};
````

## File: src/domain/models.js
````javascript
// Domain Layer: Entidades, Value Objects y Contrato de Estrategia (SRP + OCP + ISP)

const VALID_FLOORS = Object.freeze([1, 2, 3]);
const VALID_STATUSES = Object.freeze(['working', 'idle', 'reviewing', 'online']);

class FloorNumber {
  constructor(value) {
    const num = Number(value);
    if (!VALID_FLOORS.includes(num)) {
      throw new Error(`Piso inválido: ${value}. Debe ser 1, 2 o 3.`);
    }
    this.value = num;
  }
}

class OfficeEntity {
  constructor({
    id,
    kind, // 'claude-agent' | 'claude-ephemeral' | 'provider-agent' | 'human'
    provider = 'claude',
    name,
    role = 'Agent',
    floor = 1,
    zoneId = 'f1_dev',
    status = 'idle',
    task = 'En espera de instrucción',
    bubble = '☕ En espera',
    x = 220,
    y = 260,
    appearance = null
  }) {
    if (!id || !name) {
      throw new Error('OfficeEntity requiere id y name.');
    }
    this.id = id;
    this.kind = kind;
    this.provider = provider;
    this.name = name;
    this.role = role;
    this.floor = new FloorNumber(floor).value;
    this.zoneId = zoneId;
    this.status = status;
    this.task = task;
    this.bubble = bubble;
    this.x = x;
    this.y = y;
    this.appearance = appearance || {
      skin: '#e0ac69',
      hair: '#1e293b',
      shirt: '#2563eb',
      glasses: false
    };
    this.updatedAt = Date.now();
  }

  moveTo(floor, zoneId, coords = null) {
    this.floor = new FloorNumber(floor).value;
    if (zoneId) this.zoneId = zoneId;
    if (coords && typeof coords.x === 'number' && typeof coords.y === 'number') {
      this.x = coords.x;
      this.y = coords.y;
    }
    this.updatedAt = Date.now();
  }

  updateTask(task, bubble = null, status = null) {
    if (typeof task === 'string' && task.trim()) this.task = task.trim();
    if (typeof bubble === 'string' && bubble.trim()) this.bubble = bubble.trim();
    if (typeof status === 'string' && status.trim()) this.status = status.trim();
    this.updatedAt = Date.now();
  }
}

class AgentProviderStrategy {
  constructor(config) {
    this.config = config;
  }

  get id() {
    return this.config.id;
  }

  get label() {
    return this.config.label;
  }

  // eslint-disable-next-line no-unused-vars
  async loadAgents(context) {
    throw new Error('loadAgents() debe ser implementado por la estrategia concreta.');
  }
}

module.exports = {
  VALID_FLOORS,
  VALID_STATUSES,
  FloorNumber,
  OfficeEntity,
  AgentProviderStrategy
};
````

## File: src/infrastructure/providers/claudeTelemetry.js
````javascript
// Infrastructure Adapter: Puente en tiempo real con Claude Code CLI (Hooks + ~/.claude/projects JSONL)
const fs = require('fs');
const os = require('os');
const path = require('path');

class ClaudeCodeLiveBridge {
  constructor({ workspaceRoot, port, coordinationService }) {
    this.workspaceRoot = workspaceRoot;
    this.port = port;
    this.coordinationService = coordinationService;
    this.fileOffsets = new Map();
    this.pollTimer = null;
  }

  getClaudeProjectDir() {
    const encoded = this.workspaceRoot.replace(/[^a-zA-Z0-9]/g, '-');
    return path.join(os.homedir(), '.claude', 'projects', encoded);
  }

  areHooksInstalled() {
    const settingsPath = path.join(this.workspaceRoot, '.claude', 'settings.local.json');
    if (!fs.existsSync(settingsPath)) return false;
    try {
      const parsed = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
      const serialized = JSON.stringify(parsed.hooks || {});
      return serialized.includes('/api/claude/hook');
    } catch (_) {
      return false;
    }
  }

  installWorkspaceHooks() {
    const claudeDir = path.join(this.workspaceRoot, '.claude');
    const settingsPath = path.join(claudeDir, 'settings.local.json');
    fs.mkdirSync(claudeDir, { recursive: true });

    let existing = {};
    if (fs.existsSync(settingsPath)) {
      try {
        existing = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
      } catch (_) {
        existing = {};
      }
    }

    const hookCmd = `curl -s -m 2 -X POST http://127.0.0.1:${this.port}/api/claude/hook -H "Content-Type: application/json" -d @- >/dev/null 2>&1 || true`;
    const eventsToBind = ['SubagentStart', 'SubagentStop', 'PreToolUse', 'PostToolUse', 'Stop'];

    existing.hooks = existing.hooks || {};
    for (const evName of eventsToBind) {
      const currentList = Array.isArray(existing.hooks[evName]) ? existing.hooks[evName] : [];
      const alreadyBound = currentList.some((entry) => JSON.stringify(entry).includes('/api/claude/hook'));
      if (!alreadyBound) {
        currentList.push({
          hooks: [
            {
              type: 'command',
              command: hookCmd
            }
          ]
        });
      }
      existing.hooks[evName] = currentList;
    }

    fs.writeFileSync(settingsPath, JSON.stringify(existing, null, 2), 'utf8');
    this.coordinationService.updateClaudeTelemetryMeta({
      hooksInstalled: true,
      lastSummary: `Hooks instalados en ${settingsPath}`
    });
    return settingsPath;
  }

  processJsonlLine(line) {
    if (!line || !line.trim()) return;
    let record;
    try {
      record = JSON.parse(line);
    } catch (_) {
      return;
    }

    // Detectar bloques assistant -> tool_use (Task / Agent / Edit / Bash / Read)
    const content = record?.message?.content;
    if (Array.isArray(content)) {
      for (const block of content) {
        if (block && block.type === 'tool_use') {
          const toolName = block.name;
          const input = block.input || {};
          if (toolName === 'Agent' || toolName === 'Task') {
            this.coordinationService.handleClaudeHookEvent({
              hook_event_name: 'SubagentStart',
              agent_id: block.id,
              agent_type: input.subagent_type || 'dev',
              tool_input: input
            });
          } else {
            this.coordinationService.handleClaudeHookEvent({
              hook_event_name: 'PreToolUse',
              tool_name: toolName,
              tool_input: input
            });
          }
        }
      }
    }

    // Detectar bloques user -> tool_result (fin de subagente)
    if (Array.isArray(content)) {
      for (const block of content) {
        if (block && block.type === 'tool_result' && block.tool_use_id) {
          this.coordinationService.handleClaudeHookEvent({
            hook_event_name: 'SubagentStop',
            agent_id: block.tool_use_id
          });
        }
      }
    }
  }

  scanRecentTranscripts() {
    const projectDir = this.getClaudeProjectDir();
    if (!fs.existsSync(projectDir)) return;

    const now = Date.now();
    let files = [];
    try {
      files = fs.readdirSync(projectDir)
        .filter((f) => f.endsWith('.jsonl'))
        .map((f) => path.join(projectDir, f));
    } catch (_) {
      return;
    }

    for (const filePath of files) {
      let stat;
      try {
        stat = fs.statSync(filePath);
      } catch (_) {
        continue;
      }

      const prevOffset = this.fileOffsets.get(filePath);
      if (prevOffset === undefined) {
        // Al arrancar nos posicionamos al final para leer solo eventos nuevos en vivo
        this.fileOffsets.set(filePath, stat.size);
        continue;
      }

      if (stat.size > prevOffset && (now - stat.mtimeMs) < 30000) {
        try {
          const fd = fs.openSync(filePath, 'r');
          const len = stat.size - prevOffset;
          const buf = Buffer.alloc(len);
          fs.readSync(fd, buf, 0, len, prevOffset);
          fs.closeSync(fd);
          this.fileOffsets.set(filePath, stat.size);

          const lines = buf.toString('utf8').split(/\r?\n/);
          for (const line of lines) {
            this.processJsonlLine(line);
          }
        } catch (_) {}
      }
    }
  }

  start() {
    this.coordinationService.updateClaudeTelemetryMeta({
      hooksInstalled: this.areHooksInstalled()
    });
    this.scanRecentTranscripts();
    this.pollTimer = setInterval(() => this.scanRecentTranscripts(), 1000);
  }
}

module.exports = { ClaudeCodeLiveBridge };
````

## File: src/infrastructure/providers/registry.js
````javascript
// Infrastructure Layer: Factory & Estrategias de Proveedores (OCP + SRP)
const fs = require('fs');
const path = require('path');
const { OfficeEntity, AgentProviderStrategy } = require('../../domain/models');

class ClaudeDotFolderProvider extends AgentProviderStrategy {
  constructor() {
    super({
      id: 'claude',
      label: 'Claude (.claude/agents)',
      accentColor: '#f59e0b',
      defaultFloor: 1
    });
  }

  parseAgentFile(filePath, index) {
    const raw = fs.readFileSync(filePath, 'utf8');
    const baseName = path.basename(filePath, path.extname(filePath));
    let name = baseName;
    let role = 'Agente en .claude/agents';
    let zoneId = index % 2 === 0 ? 'f1_arch' : 'f1_dev';

    if (filePath.endsWith('.json')) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed.name) name = parsed.name;
        if (parsed.description || parsed.role) role = parsed.description || parsed.role;
        if (parsed.zone) zoneId = parsed.zone;
      } catch (_) {}
    } else {
      const fmMatch = raw.match(/^---\s*\n([\s\S]*?)\n---/);
      if (fmMatch) {
        const lines = fmMatch[1].split(/\r?\n/);
        for (const line of lines) {
          const [k, ...rest] = line.split(':');
          if (!k || !rest.length) continue;
          const key = k.trim().toLowerCase();
          const val = rest.join(':').trim().replace(/^["']|["']$/g, '');
          if (key === 'name') name = val;
          if (key === 'description' || key === 'role') role = val;
          if (key === 'zone') zoneId = val;
        }
      }
    }

    const desks = [
      { x: 160, y: 192 },
      { x: 340, y: 192 },
      { x: 520, y: 192 },
      { x: 160, y: 472 },
      { x: 340, y: 472 },
      { x: 520, y: 472 }
    ];
    const coords = desks[index % desks.length];
    const palette = ['#d97706', '#0d9488', '#2563eb', '#e11d48', '#16a34a', '#9333ea'];

    return new OfficeEntity({
      id: `claude-file-${baseName}`,
      kind: 'claude-agent',
      provider: 'claude',
      name,
      role,
      floor: 1,
      zoneId,
      status: 'idle',
      task: `En espera · .claude/agents/${path.basename(filePath)}`,
      bubble: `☕ ${name}`,
      x: coords.x,
      y: coords.y,
      appearance: {
        skin: '#f1c27d',
        hair: '#292524',
        shirt: palette[index % palette.length],
        glasses: index % 2 === 0
      }
    });
  }

  async loadAgents({ workspaceRoot }) {
    const candidateDirs = [
      workspaceRoot ? path.join(workspaceRoot, '.claude', 'agents') : null,
      path.join(process.cwd(), '.claude', 'agents')
    ].filter(Boolean);

    for (const dir of candidateDirs) {
      if (fs.existsSync(dir) && fs.statSync(dir).isDirectory()) {
        const files = fs
          .readdirSync(dir)
          .filter((f) => f.endsWith('.md') || f.endsWith('.json'))
          .sort();

        if (files.length > 0) {
          return files.map((file, idx) => this.parseAgentFile(path.join(dir, file), idx));
        }
      }
    }

    return [
      new OfficeEntity({
        id: 'claude-default-architect',
        kind: 'claude-agent',
        provider: 'claude',
        name: 'architect',
        role: 'Diseño de Arquitectura & Contratos',
        floor: 1,
        zoneId: 'f1_arch',
        status: 'idle',
        task: 'En espera · architect',
        bubble: '☕ architect',
        x: 160,
        y: 192,
        appearance: { skin: '#f1c27d', hair: '#292524', shirt: '#d97706', glasses: true }
      }),
      new OfficeEntity({
        id: 'claude-default-dev',
        kind: 'claude-agent',
        provider: 'claude',
        name: 'dev',
        role: 'Implementación Full-Stack & Slices',
        floor: 1,
        zoneId: 'f1_dev',
        status: 'idle',
        task: 'En espera · dev',
        bubble: '☕ dev',
        x: 340,
        y: 192,
        appearance: { skin: '#ffdbac', hair: '#451a03', shirt: '#2563eb', glasses: false }
      })
    ];
  }
}

class GenericExtensibleProvider extends AgentProviderStrategy {
  constructor(config) {
    super(config);
  }

  async loadAgents() {
    const defaultFloor = this.config.defaultFloor || 1;
    const defaultZone = this.config.defaultZone || 'f1_dev';
    const roles = this.config.roles || [
      { idSuffix: 'planner', name: `${this.label} Planner`, role: 'Planificación y Descomposición', x: 160, y: 192 },
      { idSuffix: 'builder', name: `${this.label} Builder`, role: 'Implementación y Refactorización', x: 340, y: 192 },
      { idSuffix: 'auditor', name: `${this.label} Reviewer`, role: 'Auditoría de Patrones y SOLID', x: 520, y: 192 }
    ];

    return roles.map((r, idx) => new OfficeEntity({
      id: `${this.id}-${r.idSuffix || idx}`,
      kind: 'provider-agent',
      provider: this.id,
      name: r.name,
      role: r.role,
      floor: defaultFloor,
      zoneId: defaultZone,
      status: 'working',
      task: `Trabajando con ${this.label}`,
      bubble: `${this.config.badge || '🤖'} ${r.name}`,
      x: r.x || 160 + idx * 180,
      y: r.y || 192,
      appearance: {
        skin: '#f1c27d',
        hair: '#1e293b',
        shirt: this.config.accentColor || '#6366f1',
        glasses: idx % 2 === 1
      }
    }));
  }
}

class AgentProviderRegistry {
  constructor() {
    this.strategies = new Map();
    this.register(new ClaudeDotFolderProvider());
    this.register(new GenericExtensibleProvider({
      id: 'gemini',
      label: 'Gemini',
      accentColor: '#3b82f6',
      badge: '✦',
      defaultFloor: 1,
      defaultZone: 'f1_dev'
    }));
    this.register(new GenericExtensibleProvider({
      id: 'chatgpt',
      label: 'ChatGPT',
      accentColor: '#10b981',
      badge: '◎',
      defaultFloor: 1,
      defaultZone: 'f1_dev'
    }));
  }

  register(strategy) {
    this.strategies.set(strategy.id, strategy);
  }

  registerCustomProvider(item) {
    if (!item || !item.id) {
      throw new Error('El proveedor personalizado requiere al menos "id" y "label".');
    }
    const id = String(item.id).trim().toLowerCase();
    const strategy = new GenericExtensibleProvider({
      id,
      label: item.label || id,
      accentColor: item.accentColor || '#a855f7',
      badge: item.badge || '🧩',
      defaultFloor: Number(item.defaultFloor) || 1,
      defaultZone: item.defaultZone || 'f1_dev',
      roles: item.roles
    });
    this.register(strategy);
    return { id: strategy.id, label: strategy.label, accentColor: strategy.config.accentColor };
  }

  get(id) {
    return this.strategies.get(id);
  }

  has(id) {
    return this.strategies.has(id);
  }

  listMetadata() {
    return [...this.strategies.values()].map((s) => ({
      id: s.id,
      label: s.label,
      accentColor: s.config.accentColor
    }));
  }
}

module.exports = {
  ClaudeDotFolderProvider,
  GenericExtensibleProvider,
  AgentProviderRegistry
};
````

## File: src/infrastructure/server/webServer.js
````javascript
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

function createWebAppServer({ coordinationService, claudeBridge, publicDir }) {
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
````

## File: package.json
````json
{
  "name": "agenthq-web-office",
  "version": "1.3.0",
  "description": "Oficina virtual Pixel-Art sincronizada en tiempo real con subagentes y hooks de Claude Code CLI.",
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
````

## File: README.md
````markdown
# AgentHQ Web Office (Despliegue Web Local-First)

Aplicación web sin dependencias externas (Node.js puro) para visualizar y coordinar:
- **Agentes definidos en `.claude/agents/*.md` o `.json`** con actualización automática mediante `fs.watch`.
- **Proveedores extensibles (`Claude`, `Gemini`, `ChatGPT` y personalizados)** aplicables desde el selector web o `POST /api/providers/register`.
- **Usuarios humanos vía API REST + SSE** (`POST /api/humans/connect`, `PATCH /api/humans/:userId`, `DELETE /api/humans/:userId`).
- **Agente Revisor Cruzado (`POST /api/review/refactor`)** para auditar refactorizaciones aplicando **patrones de diseño** y **principios SOLID**.

## Cómo iniciar la página web

1. Extrae `agenthq-web-office.zip` y entra a la carpeta:
   ```bash
   unzip agenthq-web-office.zip
   cd agenthq-web
   ```
2. Arranca el servidor apuntando a tu proyecto (donde está tu carpeta `.claude/agents`):
   ```bash
   WORKSPACE_ROOT=/ruta/a/tu/proyecto node server.js --open
   ```
   *(Si omites `WORKSPACE_ROOT`, usará la carpeta actual).*
3. Abre en tu navegador: **http://127.0.0.1:4545**
````

## File: server.js
````javascript
// Composition Root (DIP)
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const { AgentProviderRegistry } = require('./src/infrastructure/providers/registry');
const { ClaudeCodeLiveBridge } = require('./src/infrastructure/providers/claudeTelemetry');
const {
  TelemetryEventBus,
  CrossModelReviewerService,
  OfficeCoordinationService
} = require('./src/application/services');
const { createWebAppServer } = require('./src/infrastructure/server/webServer');

const PORT = Number(process.env.PORT || 4545);
const WORKSPACE_ROOT = process.env.WORKSPACE_ROOT || process.cwd();

async function bootstrap() {
  const providerRegistry = new AgentProviderRegistry();
  const eventBus = new TelemetryEventBus();
  const reviewerService = new CrossModelReviewerService(providerRegistry);
  const coordinationService = new OfficeCoordinationService({
    providerRegistry,
    eventBus,
    reviewerService,
    workspaceRoot: WORKSPACE_ROOT
  });

  await coordinationService.syncActiveProviderAgents();

  const claudeBridge = new ClaudeCodeLiveBridge({
    workspaceRoot: WORKSPACE_ROOT,
    port: PORT,
    coordinationService
  });
  claudeBridge.start();

  const claudeAgentsDir = path.join(WORKSPACE_ROOT, '.claude', 'agents');
  if (fs.existsSync(claudeAgentsDir)) {
    fs.watch(claudeAgentsDir, { persistent: false }, async () => {
      if (coordinationService.activeProviderId === 'claude') {
        await coordinationService.syncActiveProviderAgents();
      }
    });
  }

  const server = createWebAppServer({
    coordinationService,
    claudeBridge,
    publicDir: path.join(__dirname, 'public')
  });

  server.listen(PORT, '127.0.0.1', () => {
    const url = `http://127.0.0.1:${PORT}`;
    console.log('====================================================');
    console.log(`🏢 AgentHQ Pixel Office Web: ${url}`);
    console.log(`📂 Workspace .claude/agents: ${claudeAgentsDir}`);
    console.log(`🪝 Claude Hooks Endpoint:    ${url}/api/claude/hook`);
    console.log('====================================================');

    if (process.argv.includes('--open')) {
      const openCmd = process.platform === 'win32'
        ? `start ${url}`
        : process.platform === 'darwin'
          ? `open ${url}`
          : `xdg-open ${url}`;
      exec(openCmd, () => {});
    }
  });
}

bootstrap().catch((err) => {
  console.error('Error iniciando AgentHQ Web:', err);
  process.exit(1);
});
````
