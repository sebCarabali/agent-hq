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
const { DockerTelemetryBridge } = require('./src/infrastructure/providers/dockerTelemetry');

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

  const copilotAgentsDir = path.join(WORKSPACE_ROOT, '.github', 'agents');
  if (fs.existsSync(copilotAgentsDir)) {
    fs.watch(copilotAgentsDir, { persistent: false }, async () => {
      if (coordinationService.activeProviderId === 'copilot') {
        await coordinationService.syncActiveProviderAgents();
      }
    });
  }

  const dockerBridge = new DockerTelemetryBridge({
    coordinationService,
    pollIntervalMs: 4000
  });
  dockerBridge.start();

  const server = createWebAppServer({
    coordinationService,
    claudeBridge,
    dockerBridge,
    publicDir: path.join(__dirname, 'public')
  });

  server.listen(PORT, '127.0.0.1', () => {
    const url = `http://127.0.0.1:${PORT}`;
    console.log('====================================================');
    console.log(`🏢 AgentHQ Pixel Office Web: ${url}`);
    console.log(`📂 Workspace .claude/agents: ${claudeAgentsDir}`);
    console.log(`🤖 GitHub Copilot agents:    ${copilotAgentsDir}`);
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
