// Infrastructure Adapter: Monitor de contenedores Docker activos en tiempo real (SRP)
const { exec } = require('child_process');

function runDockerCommand(command) {
  return new Promise((resolve, reject) => {
    exec(command, { timeout: 2500, maxBuffer: 1024 * 1024 }, (err, stdout, stderr) => {
      if (err) {
        reject(new Error(String(stderr || err.message).trim(), { cause: err }));
        return;
      }
      resolve(stdout);
    });
  });
}

function parseDockerJsonLines(output, command) {
  return String(output)
    .split(/\r?\n/)
    .filter((line) => line.trim())
    .map((line, index) => {
      try {
        return JSON.parse(line);
      } catch (err) {
        console.error(`No se pudo interpretar la salida JSON de ${command}, línea ${index + 1}:`, err);
        return null;
      }
    })
    .filter(Boolean);
}

class DockerTelemetryBridge {
  constructor({ coordinationService, pollIntervalMs = 4000 }) {
    this.coordinationService = coordinationService;
    this.pollIntervalMs = pollIntervalMs;
    this.pollTimer = null;
    this.lastFingerprint = '';
  }

  async fetchRunningContainers() {
    const [containersResult, statsResult] = await Promise.allSettled([
      runDockerCommand('docker ps --format "{{json .}}"'),
      runDockerCommand('docker stats --no-stream --format "{{json .}}"')
    ]);

    if (containersResult.status === 'rejected') {
      return {
        available: false,
        dockerError: containersResult.reason.message,
        statsAvailable: false,
        dockerStatsError: statsResult.status === 'rejected' ? statsResult.reason.message : null,
        containers: []
      };
    }

    const statsAvailable = statsResult.status === 'fulfilled';
    const dockerStatsError = statsAvailable ? null : statsResult.reason.message;
    const stats = statsAvailable
      ? parseDockerJsonLines(statsResult.value, 'docker stats')
      : [];
    const statsById = new Map(stats.map((item) => [String(item.ID || ''), item]));

    const containers = parseDockerJsonLines(containersResult.value, 'docker ps')
      .map((raw) => {
        const containerId = String(raw.ID || '');
        const metrics = statsById.get(containerId);
        const portsMatch = String(raw.Ports || '').match(/:(\d+)->/);
        const port = portsMatch
          ? portsMatch[1]
          : (raw.Ports ? String(raw.Ports).split(',')[0] : 'internal');

        return {
          id: `docker-${containerId}`,
          containerId,
          name: raw.Names || containerId,
          image: raw.Image || 'unknown',
          source: 'docker',
          detail: `${raw.Image || 'unknown'} (${raw.Status || 'Up'})`,
          port,
          cpu: metrics?.CPUPerc || null,
          mem: metrics?.MemUsage || null,
          memPercent: metrics?.MemPerc || null,
          status: raw.State || 'running'
        };
      });

    return {
      available: true,
      dockerError: null,
      statsAvailable,
      dockerStatsError,
      containers
    };
  }

  async syncNow() {
    const { available, dockerError, statsAvailable, dockerStatsError, containers } = await this.fetchRunningContainers();
    const fingerprint = JSON.stringify({
      available,
      dockerError,
      statsAvailable,
      dockerStatsError,
      containers
    });
    if (fingerprint === this.lastFingerprint) return containers;

    this.lastFingerprint = fingerprint;
    this.coordinationService.syncDockerServices(
      containers,
      available,
      statsAvailable,
      dockerError,
      dockerStatsError
    );
    return containers;
  }

  start() {
    this.syncNow();
    this.pollTimer = setInterval(() => this.syncNow(), this.pollIntervalMs);
  }
}

module.exports = { DockerTelemetryBridge };
