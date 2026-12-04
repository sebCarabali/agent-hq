# AgentHQ Web Office (Despliegue Web Local-First)

Aplicación web sin dependencias externas (Node.js puro) para visualizar y coordinar:
- **Agentes definidos en `.claude/agents/*.md` o `.json`** con actualización automática mediante `fs.watch`.
- **Definiciones de agentes personalizados de GitHub Copilot en `.github/agents/*.agent.md`**, con actualización automática mientras Copilot esté seleccionado. La actividad de ejecución de Copilot no se sincroniza en vivo.
- **Proveedores extensibles (`Claude`, `GitHub Copilot`, `Gemini`, `ChatGPT` y personalizados)** aplicables desde el selector web o `POST /api/providers/register`.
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
