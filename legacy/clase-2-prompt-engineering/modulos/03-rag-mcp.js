/* Clase 2 — Módulo 3: RAG, herramientas y MCP */
(window.ATLAS_SLIDES = window.ATLAS_SLIDES || []).push(
  {
    kicker: "03 · Fuentes externas",
    titulo: "RAG: recuperar antes de generar",
    lead: "RAG (Retrieval-Augmented Generation) busca información en una fuente y se la entrega al modelo como contexto para que responda.",
    minutos: "50–65",
    html: `
      <div class="flow mb-1">
        <div class="flow-node"><strong>Consulta</strong><span>pregunta del usuario</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node"><strong>Recuperador</strong><span>busca fragmentos relevantes</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node"><strong>Contexto</strong><span>fragmentos + pregunta</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node fill"><strong>Generador</strong><span>responde con esa evidencia</span></div>
      </div>
      <div class="grid-2 mt-2">
        <div class="card">
          <h3>Qué resuelve</h3>
          <p>Permite responder con información que el modelo no vio durante su entrenamiento o que está en documentos privados.</p>
        </div>
        <div class="card">
          <h3>Qué no resuelve</h3>
          <p>Si la búsqueda trae fragmentos irrelevantes o desactualizados, la respuesta también puede fallar. RAG no elimina la necesidad de verificar.</p>
        </div>
      </div>
    `,
    notas: "Aclarar que RAG no es sinónimo de memoria del modelo. Es una arquitectura: primero recuperar, luego generar. En el curso no se implementa un vector store; se explica el concepto y se contrasta con herramientas y MCP."
  },
  {
    kicker: "03 · Diferencias",
    titulo: "Contexto, RAG y herramientas",
    minutos: "50–65",
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Mecanismo</th><th>Qué hace</th><th>Ejemplo</th><th>Límite principal</th></tr></thead>
          <tbody>
            <tr><th>Contexto</th><td>Información incluida directamente en el prompt.</td><td>Pegar un fragmento de un documento.</td><td>Ocupa ventana de contexto; puede quedar desactualizado.</td></tr>
            <tr><th>RAG</th><td>Recupera fragmentos de una fuente y los agrega al contexto.</td><td>Buscar en una base de manuales.</td><td>Depende de la calidad de la búsqueda y de los documentos.</td></tr>
            <tr><th>Herramienta</th><td>El modelo invoca una función o sistema externo.</td><td>Leer un archivo, consultar una API, ejecutar una búsqueda.</td><td>Requiere permisos, conexión y control de errores.</td></tr>
            <tr><th>MCP</th><td>Protocolo estándar para exponer herramientas y datos a clientes de IA.</td><td>Context7 para consultar documentación oficial.</td><td>Depende del servidor MCP y de su disponibilidad.</td></tr>
          </tbody>
        </table>
      </div>
    `,
    notas: "Insistir en que son mecanismos complementarios. Un agente puede usar contexto, RAG y herramientas en la misma tarea. Lo importante es saber qué información vio el modelo y con qué evidencia respondió."
  },
  {
    kicker: "03 · MCP",
    titulo: "Model Context Protocol",
    lead: "MCP define cómo una aplicación de IA se conecta con servidores que ofrecen herramientas, recursos y prompts.",
    minutos: "50–65",
    html: `
      <div class="flow mb-1">
        <div class="flow-node"><strong>Cliente de IA</strong><span>OpenCode</span></div>
        <div class="flow-arrow">⇄</div>
        <div class="flow-node"><strong>Servidor MCP</strong><span>expone capacidades</span></div>
        <div class="flow-arrow">⇄</div>
        <div class="flow-node fill"><strong>Fuente o servicio</strong><span>documentación, archivos, APIs</span></div>
      </div>
      <div class="grid-3 mt-2">
        <div class="card"><h3>Herramientas</h3><p>Acciones que el modelo puede invocar, con parámetros y resultado.</p></div>
        <div class="card"><h3>Recursos</h3><p>Contenido consultable, como documentos o datos de referencia.</p></div>
        <div class="card"><h3>Prompts</h3><p>Plantillas reutilizables que el servidor puede ofrecer.</p></div>
      </div>
    `,
    notas: "No hace falta memorizar la especificación. Lo esencial: MCP es un estándar de conexión; OpenCode configura servidores MCP en su archivo de configuración. La Clase 3 muestra la configuración real de Context7."
  },
  {
    kicker: "03 · Caso real",
    titulo: "Context7 en esta instalación",
    minutos: "50–65",
    html: `
      <div class="split">
        <div>
          <div class="card mb-1">
            <h3>Configuración</h3>
            <p>OpenCode tiene configurado un servidor MCP remoto llamado <code>context7</code> apuntando a <code>https://mcp.context7.com/mcp</code>.</p>
            <p class="small">Verificación realizada: <code>opencode mcp list</code> devolvió <code>✓ context7 connected</code>.</p>
          </div>
          <div class="card">
            <h3>Para qué sirve</h3>
            <p>Consultar documentación actualizada de bibliotecas, marcos y herramientas antes de responder o escribir código.</p>
          </div>
        </div>
        <div class="callout">
          <span class="callout-label">Flujo típico</span>
          <ol class="steps">
            <li>El agente identifica que necesita documentación.</li>
            <li>Resuelve el identificador de la biblioteca.</li>
            <li>Consulta la documentación relevante.</li>
            <li>Responde citando la fuente o la versión consultada.</li>
          </ol>
        </div>
      </div>
    `,
    notas: "Si el proyector permite, mostrar `opencode mcp list` en vivo. Si no, usar la salida verificada en la investigación. Aclarar que Context7 es un ejemplo concreto de MCP; no es el único servidor posible."
  }
);
