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

class CopilotAgentFolderProvider extends AgentProviderStrategy {
  constructor() {
    super({
      id: 'copilot',
      label: 'GitHub Copilot (.github/agents)',
      accentColor: '#8b5cf6',
      defaultFloor: 1
    });
  }

  parseAgentFile(filePath, index) {
    const raw = fs.readFileSync(filePath, 'utf8');
    const fileName = path.basename(filePath);
    const baseName = fileName.replace(/\.agent\.md$/i, '').replace(/\.md$/i, '');
    const safeId = baseName.toLowerCase().replace(/[^a-z0-9_-]+/g, '-') || `agent-${index + 1}`;
    let name = baseName;
    let role = 'Agente personalizado de GitHub Copilot';
    const frontmatter = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);

    if (frontmatter) {
      for (const line of frontmatter[1].split(/\r?\n/)) {
        const match = line.match(/^\s*([\w-]+)\s*:\s*(.*?)\s*$/);
        if (!match) continue;
        const key = match[1].toLowerCase();
        const value = match[2].replace(/^["']|["']$/g, '');
        if (key === 'name' && value) name = value;
        if ((key === 'description' || key === 'role') && value && value !== '>' && value !== '|') {
          role = value;
        }
      }
    }

    const stations = [
      { x: 160, y: 192 }, { x: 340, y: 192 }, { x: 520, y: 192 },
      { x: 160, y: 472 }, { x: 340, y: 472 }, { x: 520, y: 472 }
    ];
    const station = stations[index % stations.length];
    const palette = ['#8b5cf6', '#6366f1', '#a855f7', '#7c3aed'];

    return new OfficeEntity({
      id: `copilot-file-${safeId}-${index}`,
      kind: 'provider-agent',
      provider: 'copilot',
      name,
      role,
      floor: 1,
      zoneId: index % 2 === 0 ? 'f1_arch' : 'f1_dev',
      status: 'idle',
      task: `En espera · .github/agents/${fileName}`,
      bubble: `☕ ${name}`,
      x: station.x,
      y: station.y,
      appearance: {
        skin: '#f1c27d',
        hair: '#1e293b',
        shirt: palette[index % palette.length],
        glasses: index % 2 === 1
      }
    });
  }

  async loadAgents({ workspaceRoot } = {}) {
    const candidateDirs = [
      workspaceRoot ? path.join(workspaceRoot, '.github', 'agents') : null,
      path.join(process.cwd(), '.github', 'agents')
    ].filter(Boolean);

    for (const dir of candidateDirs) {
      if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) continue;
      const files = fs.readdirSync(dir)
        .filter((file) => file.toLowerCase().endsWith('.agent.md') || file.toLowerCase().endsWith('.md'))
        .sort();
      if (files.length > 0) {
        return files.map((file, index) => this.parseAgentFile(path.join(dir, file), index));
      }
    }

    return [];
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
    this.register(new CopilotAgentFolderProvider());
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
  CopilotAgentFolderProvider,
  GenericExtensibleProvider,
  AgentProviderRegistry
};
