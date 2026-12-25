/* Clase 3 — Módulo 4: MCP, práctica, evaluación y cierre */
(window.ATLAS_SLIDES = window.ATLAS_SLIDES || []).push(
  {
    kicker: "06 · MCP",
    titulo: "MCP y Context7 en esta instalación",
    lead: "MCP es el estándar que permite conectar un cliente de IA con servidores que ofrecen herramientas, datos y documentación.",
    minutos: "85–95",
    html: `
      <div class="split">
        <div>
          <div class="flow mb-1">
            <div class="flow-node fill"><strong>OpenCode</strong><span>cliente</span></div>
            <div class="flow-arrow">⇄</div>
            <div class="flow-node"><strong>MCP</strong><span>protocolo</span></div>
            <div class="flow-arrow">⇄</div>
            <div class="flow-node"><strong>Context7</strong><span>documentación actualizada</span></div>
          </div>
          <div class="card">
            <h3>Configuración verificada</h3>
            <ul class="clean">
              <li>Tipo: <code>remote</code></li>
              <li>URL: <code>https://mcp.context7.com/mcp</code></li>
              <li>Timeout de ejecución: <code>120000 ms</code></li>
              <li>Estado devuelto por <code>opencode mcp list</code>: <strong>conectado</strong></li>
            </ul>
          </div>
        </div>
        <div class="callout">
          <span class="callout-label">Para qué se usa</span>
          <p>Antes de responder sobre una biblioteca o escribir una configuración, el agente consulta documentación actualizada en lugar de confiar solo en su entrenamiento.</p>
          <p class="small">Context7 no reemplaza la verificación local: sigue siendo necesario contrastar con la versión y el archivo reales del proyecto.</p>
        </div>
      </div>
    `,
    notas: "El comando `opencode mcp list` devolvió `✓ context7 connected` en la verificación de la investigación. Si el aula no tiene internet, Context7 puede no responder; el contenido de la clase no depende de que la demo funcione en línea. Mostrar la configuración como ejemplo de MCP, no como el único servidor posible."
  },
  {
    kicker: "07 · Demostración",
    titulo: "Ver la instalación sin tocar nada",
    lead: "Comandos de solo lectura para comprobar versiones, agentes, modelos y MCP.",
    minutos: "95–110",
    html: `
      <div class="split">
        <div>
          <div class="terminal">opencode --version
# → opencode v2.4.5

ollama list
# → qwen3.5:9b · llama3.1:latest · qwen2.5-coder:latest

opencode mcp list
# → ✓ context7 connected

opencode debug agents
# → agentes reconocidos: manager-ti + 7 especialistas</div>
          <p class="small mt-1">Salida de ejemplo basada en la verificación de esta instalación. En el aula puede variar la fecha o el orden; lo importante es leer la evidencia.</p>
        </div>
        <div class="card">
          <h3>Qué observar</h3>
          <ul class="clean">
            <li>¿El Manager aparece como <code>primary</code>?</li>
            <li>¿Los especialistas usan <code>qwen3.5:9b</code>?</li>
            <li>¿Los <code>steps</code> coinciden con lo estudiado?</li>
            <li>¿Context7 figura conectado?</li>
            <li>¿Se muestra algún dato sensible? (No debe mostrarse.)</li>
          </ul>
        </div>
      </div>
      <div class="callout mt-1">
        <span class="callout-label">Regla de la demo</span>
        <p>No se ejecutan comandos que modifiquen archivos, servicios, modelos ni configuración. Si un comando pide confirmación, se elige cancelar.</p>
      </div>
    `,
    notas: "Ejecutar los comandos tal cual y leer la salida en voz alta con el grupo. Si `opencode debug agents` devuelve mucho texto, filtrar por los ocho agentes personalizados. No mostrar claves ni archivos de entorno. Cerrar la demo preguntando qué otra cosa les gustaría verificar sin cambiar nada."
  },
  {
    kicker: "08 · Actividad práctica",
    titulo: "Matriz de roles, modelos y permisos",
    minutos: "95–110",
    html: `
      <div class="activity">
        <span class="time">15 minutos · en parejas</span>
        <ol class="steps">
          <li>Abran (o reciban impreso) el resumen de los ocho agentes de la instalación.</li>
          <li>Completen la matriz: agente, modo, modelo, pasos, qué tiene prohibido y para qué sirve.</li>
          <li>Marquen con una estrella los dos agentes que usarían para auditar este curso y justifiquen por qué.</li>
          <li>Escriban una pregunta que le harían al Manager para que delegue en un especialista.</li>
        </ol>
      </div>
      <div class="table-wrap mt-1">
        <table>
          <thead><tr><th>Agente</th><th>Modo</th><th>Modelo</th><th>Restricción clave</th><th>Uso</th></tr></thead>
          <tbody>
            <tr><td><code>manager-ti</code></td><td>primary</td><td>DeepSeek free</td><td>Delega solo a 7 especialistas</td><td>Coordinar</td></tr>
            <tr><td><code>backend-specialist</code></td><td>subagent</td><td>qwen3.5:9b</td><td><code>edit: deny</code> · <code>subagent: deny</code></td><td>APIs y servicios</td></tr>
            <tr><td><code>security-architecture-auditor</code></td><td>subagent</td><td>qwen3.5:9b</td><td><code>edit: deny</code> · <code>subagent: deny</code></td><td>Riesgos y controles</td></tr>
          </tbody>
        </table>
      </div>
    `,
    notas: "Recorrer los grupos y pedir una justificación basada en función y permisos, no en simpatía por el nombre. La respuesta esperada destaca que los agentes son de solo lectura y que el Manager coordina. Si hay tiempo, pedir que compartan la pregunta de delegación y mejorarla entre todos."
  },
  {
    kicker: "09 · Evaluación",
    titulo: "Evaluación rápida de la clase 3",
    minutos: "110–120",
    html: `
      <ol class="question-list">
        <li>¿Cuál es la diferencia entre un modelo y un agente de OpenCode?</li>
        <li>¿Qué significa que en los permisos gane la “última regla coincidente”?</li>
        <li>¿Por qué los especialistas tienen <code>edit: deny</code> y qué pueden hacer igual?</li>
        <li>¿Qué es un subagente y por qué recibe contexto propio?</li>
        <li>¿Qué aporta MCP y cómo se verifica que un servidor está conectado?</li>
      </ol>
    `,
    notas: "Respuestas orientativas: 1) el modelo es la capacidad de inferencia; el agente es el rol configurado con instrucciones, modelo, herramientas y límites; 2) las reglas se evalúan en orden y la última que coincide decide el efecto; 3) se busca evitar cambios no autorizados; pueden leer, analizar, diagnosticar y proponer con evidencia; 4) es un agente hijo que trabaja en una sesión aparte con el pedido que recibe, sin heredar toda la conversación; 5) permite conectar herramientas y datos externos mediante un protocolo estándar; se verifica con `opencode mcp list`."
  },
  {
    kicker: "10 · Cierre",
    titulo: "Resumen de la clase 3",
    minutos: "110–120",
    html: `
      <div class="grid-2">
        <div class="card accent">
          <h3>Cinco ideas para llevar</h3>
          <ul class="clean">
            <li>OpenCode orquesta modelos, herramientas, permisos y sesiones.</li>
            <li>Un agente es un rol configurado; el modelo es solo una parte.</li>
            <li>El Manager delega en especialistas y conserva la responsabilidad final.</li>
            <li>Los permisos son reglas ordenadas: la última coincidencia decide.</li>
            <li>MCP conecta documentación y herramientas externas; Context7 está configurado y conectado.</li>
          </ul>
        </div>
        <div class="card">
          <h3>Próxima clase</h3>
          <p><strong>Agente completo ATLAS-MANAGER:</strong> vamos a diseñar el objetivo, el equipo, los permisos de auditoría, el contrato de delegación y las pruebas.</p>
          <p class="small mt-1">Traer una idea de proyecto o sistema que les gustaría auditar sin modificarlo.</p>
        </div>
      </div>
    `,
    notas: "Cerrar conectando con el proyecto final: en la próxima clase se aplica todo lo aprendido para diseñar ATLAS-MANAGER en una carpeta aislada, sin tocar la configuración global. Pedir que cada alumno piense un proyecto de ejemplo para auditar."
  },
  {
    kicker: "Bibliografía",
    titulo: "Fuentes y lecturas recomendadas",
    minutos: "Cierre",
    html: `
      <div class="grid-2">
        <div class="card">
          <h3>Documentación oficial</h3>
          <ul class="clean">
            <li><a href="https://opencode.ai/docs/agents/" target="_blank" rel="noreferrer">OpenCode · Agents</a></li>
            <li><a href="https://opencode.ai/docs/permissions/" target="_blank" rel="noreferrer">OpenCode · Permissions</a></li>
            <li><a href="https://opencode.ai/docs/mcp-servers/" target="_blank" rel="noreferrer">OpenCode · MCP servers</a></li>
            <li><a href="https://opencode.ai/docs/providers/" target="_blank" rel="noreferrer">OpenCode · Providers</a></li>
            <li><a href="https://opencode.ai/docs/config/" target="_blank" rel="noreferrer">OpenCode · Config</a></li>
          </ul>
        </div>
        <div class="card">
          <h3>Herramientas y estándares</h3>
          <ul class="clean">
            <li><a href="https://docs.ollama.com/" target="_blank" rel="noreferrer">Ollama · Documentación oficial</a></li>
            <li><a href="https://modelcontextprotocol.io/" target="_blank" rel="noreferrer">Model Context Protocol</a></li>
            <li><a href="https://context7.com/" target="_blank" rel="noreferrer">Context7</a></li>
            <li>Consulta del historial local: <code>~/.config/opencode/agents/manager-ti.md</code> y backups de migración.</li>
          </ul>
        </div>
      </div>
    `,
    notas: "Indicar que la documentación citada se consultó para esta clase. Las URLs pueden cambiar; lo importante es entender los conceptos y verificar siempre la versión instalada."
  }
);
