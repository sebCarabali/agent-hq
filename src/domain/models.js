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
