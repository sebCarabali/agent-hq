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
  dockerAvailable: true,
  dockerError: null,
  dockerStatsAvailable: true,
  dockerStatsError: null,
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
  const nameCounts = new Map();
  ents.filter((entity) => entity.kind !== 'human').forEach((entity) => {
    const key = `${entity.provider || ''}:${String(entity.name || '').trim().toLowerCase()}`;
    nameCounts.set(key, (nameCounts.get(key) || 0) + 1);
  });
  document.getElementById('entCount').textContent = ents.length;

  list.innerHTML = ents.map((e) => {
    const style = (window.ROLE_STYLES || {})[String(e.name || '').toLowerCase()] || {};
    const color = e.appearance?.shirt || style.shirt || '#f59e0b';
    const isHuman = e.kind === 'human';
    const countKey = `${e.provider || ''}:${String(e.name || '').trim().toLowerCase()}`;
    const agentCount = nameCounts.get(countKey) || 1;
    const isReview = e.status === 'reviewing';
    const isWorking = e.status === 'working' || e.status === 'active';
    const statusClass = isWorking ? 'working' : 'idle';

    return `
      <div class="agent-card ${statusClass} ${e.id === appState.selectedEntityId ? 'selected' : ''}" onclick="focusEntity('${e.id}', ${e.floor})">
        <div style="flex:1;min-width:0;">
          <div>
            <span class="dot" style="background:${color};"></span><strong>${e.name}</strong>
            ${!isHuman && agentCount > 1 ? `<span class="agent-count">×${agentCount}</span>` : ''}
          </div>
          <div style="font-size:11px;color:#a69eb0;margin-top:2px;line-height:1.3;">${e.role}</div>
          <div style="font-size:10px;color:#787185;margin-top:2px;">${e.task}</div>
        </div>
        <div class="agent-actions" onclick="event.stopPropagation()">
          ${isHuman
            ? `<span class="badge human">Piso ${e.floor}</span>`
            : `<select class="floor-select" aria-label="Mover ${e.name} a otro piso" title="Cambiar de piso" onchange="moveAgentToFloor('${e.id}', Number(this.value))">
                ${[1, 2, 3].map((floor) => `<option value="${floor}" ${Number(e.floor) === floor ? 'selected' : ''}>Piso ${floor}</option>`).join('')}
              </select>`}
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

async function moveAgentToFloor(agentId, floor) {
  const response = await fetch(`/api/agents/${encodeURIComponent(agentId)}/status`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ floor })
  });
  const result = await response.json();
  if (!response.ok || !result.ok) {
    alert(result.error || `No se pudo mover el agente al piso ${floor}.`);
    return;
  }
  setFloor(floor);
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
      appState.dockerAvailable = msg.dockerAvailable !== false;
      appState.dockerError = msg.dockerError || null;
      appState.dockerStatsAvailable = msg.dockerStatsAvailable !== false;
      appState.dockerStatsError = msg.dockerStatsError || null;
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
    if (msg.type === 'SERVICES_UPDATED') {
      appState.services = msg.services || [];
      appState.dockerAvailable = msg.dockerAvailable !== false;
      appState.dockerError = msg.dockerError || null;
      appState.dockerStatsAvailable = msg.dockerStatsAvailable !== false;
      appState.dockerStatsError = msg.dockerStatsError || null;
      renderServices();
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
