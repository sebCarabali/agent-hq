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
