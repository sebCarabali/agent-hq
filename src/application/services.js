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
    this.ephemeralSequence = 0;
    this.entities = new Map();
    // Dentro de constructor({ providerRegistry, eventBus, reviewerService, workspaceRoot })
    this.dockerAvailable = true;
    this.dockerError = null;
    this.dockerStatsAvailable = true;
    this.dockerStatsError = null;
    this.baseServices = [
      { id: 'web-4545', name: 'AgentHQ Web & API', source: 'local', detail: 'localhost:4545', port: '4545', status: 'healthy' },
      { id: 'claude-hooks', name: 'Claude Hooks & JSONL', source: 'claude', detail: 'POST /api/claude/hook', port: '4545', status: 'healthy' },
      { id: 'local-ollama', name: 'Ollama Local', source: 'local', detail: 'localhost:11434', port: '11434', status: 'healthy' }
    ];
    this.services = [...this.baseServices];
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
      services: this.services,
      dockerAvailable: this.dockerAvailable,
      dockerError: this.dockerError,
      dockerStatsAvailable: this.dockerStatsAvailable,
      dockerStatsError: this.dockerStatsError
    };
  }

  syncDockerServices(
    dockerContainers = [],
    dockerAvailable = true,
    dockerStatsAvailable = true,
    dockerError = null,
    dockerStatsError = null
  ) {
    this.dockerAvailable = dockerAvailable;
    this.dockerError = dockerError;
    this.dockerStatsAvailable = dockerStatsAvailable;
    this.dockerStatsError = dockerStatsError;
    this.services = [...this.baseServices, ...dockerContainers];
    this.eventBus.publish({
      type: 'SERVICES_UPDATED',
      dockerAvailable: this.dockerAvailable,
      dockerError: this.dockerError,
      dockerStatsAvailable: this.dockerStatsAvailable,
      dockerStatsError: this.dockerStatsError,
      services: this.services
    });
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

  findEntityByAgentType(rawAgentType, { excludeActiveRuns = false, activeOnly = false } = {}) {
    if (!rawAgentType) return null;
    const cleaned = String(rawAgentType).trim().split(':').pop().toLowerCase();
    const activeEntityIds = excludeActiveRuns ? new Set(this.activeRunMap.values()) : null;
    for (const ent of this.entities.values()) {
      if (ent.kind === 'human') continue;
      if (activeEntityIds && (activeEntityIds.has(ent.id) || ent.status !== 'idle')) continue;
      if (activeOnly && ent.status !== 'working' && ent.status !== 'active') continue;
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
      const normalizedName = String(rawType || 'subagent').trim().split(':').pop() || 'subagent';
      let target = agentRunId && this.activeRunMap.has(agentRunId)
        ? this.entities.get(this.activeRunMap.get(agentRunId))
        : null;
      if (!target) {
        target = this.findEntityByAgentType(normalizedName, { excludeActiveRuns: true });
      }

      if (!target) {
        const safeType = normalizedName.toLowerCase().replace(/[^a-z0-9_-]+/g, '-') || 'subagent';
        const safeRunId = String(agentRunId || 'untracked').replace(/[^a-zA-Z0-9_-]+/g, '-');
        const dynamicId = `claude-ephemeral-${safeType}-${safeRunId}-${this.ephemeralSequence++}`;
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
        target = this.findEntityByAgentType(rawType, { activeOnly: true }) || this.findEntityByAgentType(rawType);
      }
      // Si es el agente principal de Claude sin subagente explícito, refleja actividad en 'dev' o el primer agente Claude
      if (!target) {
        target = this.findEntityByAgentType('dev', { activeOnly: true })
          || this.findEntityByAgentType('dev')
          || [...this.entities.values()].find((e) => e.provider === 'claude');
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
        target = this.findEntityByAgentType(rawType, { activeOnly: true }) || this.findEntityByAgentType(rawType);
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

  setAgentStatus(agentId, { status, task, bubble, floor } = {}) {
    const entity = this.entities.get(agentId);
    if (!entity) {
      throw new Error(`Agente no encontrado: ${agentId}`);
    }

    if (floor !== undefined) {
      const floorZones = { 1: 'f1_dev', 2: 'f2_work', 3: 'f3_auditorium' };
      entity.moveTo(floor, floorZones[floor] || entity.zoneId);
    }

    const hasStatusUpdate = status !== undefined || task !== undefined || bubble !== undefined;
    if (hasStatusUpdate || floor === undefined) {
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
    }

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
