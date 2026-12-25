/* Clase 3 — Módulo 2: agentes, subagentes, roster real y delegación */
(window.ATLAS_SLIDES = window.ATLAS_SLIDES || []).push(
  {
    kicker: "03 · Agentes",
    titulo: "Qué es un agente en OpenCode",
    lead: "Un agente es un rol configurado: instrucciones + modelo + herramientas + permisos. No es solo un modelo con un nombre lindo.",
    minutos: "40–55",
    html: `
      <div class="grid-4">
        <div class="card">
          <div class="card-number">01</div>
          <h3>Instrucciones</h3>
          <p>El cuerpo del archivo Markdown define misión, alcance, método y formato de respuesta.</p>
        </div>
        <div class="card">
          <div class="card-number">02</div>
          <h3>Modelo</h3>
          <p>Cada agente declara qué modelo usa. Puede ser de nube o local.</p>
        </div>
        <div class="card">
          <div class="card-number">03</div>
          <h3>Herramientas</h3>
          <p>Lectura, búsqueda, shell, edición o delegación. Están sujetas a permisos.</p>
        </div>
        <div class="card">
          <div class="card-number">04</div>
          <h3>Límites</h3>
          <p><code>mode</code>, <code>steps</code> y reglas <code>allow</code>, <code>ask</code> o <code>deny</code> acotan hasta dónde puede llegar.</p>
        </div>
      </div>
      <div class="callout mt-2">
        <span class="callout-label">Diferencia clave</span>
        <p>Dos agentes pueden usar el mismo modelo y comportarse distinto: cambian el rol, el contexto que reciben, las herramientas habilitadas y los límites. La especialización es una decisión de diseño, no un efecto automático del modelo.</p>
      </div>
    `,
    notas: "Preguntar al grupo: ¿es lo mismo un agente que un modelo? No. El modelo es capacidad de inferencia; el agente es el rol configurado que usa esa capacidad con instrucciones y permisos. Remarcar que cambiar solo el nombre de un agente no cambia su comportamiento; hay que cambiar sus instrucciones y límites."
  },
  {
    kicker: "03 · Anatomía",
    titulo: "Cómo se ve un archivo de agente",
    lead: "Es un Markdown con un encabezado YAML y un cuerpo de instrucciones.",
    minutos: "40–55",
    html: `
      <div class="split">
        <div>
          <div class="code-block">---
description: Auditor senior independiente de ciberseguridad...
mode: subagent
model: ollama/qwen3.5:9b
steps: 8
permissions:
  - action: edit
    resource: "*"
    effect: deny
  - action: subagent
    resource: "*"
    effect: deny
---

Sos el AUDITOR TÉCNICO INDEPENDIENTE del equipo.</div>
          <p class="small mt-1">Ejemplo abreviado y sanitizado del archivo real <code>~/.config/opencode/agents/security-architecture-auditor.md</code>.</p>
        </div>
        <div>
          <div class="card mb-1">
            <h3>Frontmatter</h3>
            <ul class="clean">
              <li><strong><code>description</code>:</strong> cuándo conviene usarlo.</li>
              <li><strong><code>mode</code>:</strong> <code>primary</code>, <code>subagent</code> o <code>all</code>.</li>
              <li><strong><code>model</code>:</strong> proveedor/modelo.</li>
              <li><strong><code>steps</code>:</strong> tope de pasos del agente.</li>
              <li><strong><code>permissions</code>:</strong> reglas del agente.</li>
            </ul>
          </div>
          <div class="card">
            <h3>Cuerpo</h3>
            <p>La misión, el método, las preguntas que debe hacer, el formato de respuesta y las prohibiciones.</p>
          </div>
        </div>
      </div>
    `,
    notas: "No pedir que memoricen YAML. Mostrar que el mismo patrón se repite: identidad y límites arriba, comportamiento abajo. El cuerpo es texto en español; los alumnos no programadores pueden mejorarlo con claridad y criterio."
  },
  {
    kicker: "03 · Roster real",
    titulo: "Los ocho agentes de esta instalación",
    lead: "Verificado con <code>opencode debug agents</code>: un Manager principal y siete especialistas.",
    minutos: "40–55",
    html: `
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Agente</th><th>Modo</th><th>Modelo</th><th>Steps</th><th>Rol</th></tr>
          </thead>
          <tbody>
            <tr><th><code>manager-ti</code></th><td><code>primary</code></td><td><code>opencode/deepseek-v4.1-flash-free</code></td><td>30</td><td>Dirección técnica, investigación y coordinación.</td></tr>
            <tr><th><code>backend-specialist</code></th><td><code>subagent</code></td><td><code>ollama/qwen3.5:9b</code></td><td>8</td><td>Backend, APIs, servicios y lógica de negocio.</td></tr>
            <tr><th><code>frontend-specialist</code></th><td><code>subagent</code></td><td><code>ollama/qwen3.5:9b</code></td><td>8</td><td>Frontend, React, CSS e interfaces.</td></tr>
            <tr><th><code>dba-specialist</code></th><td><code>subagent</code></td><td><code>ollama/qwen3.5:9b</code></td><td>8</td><td>SQL, NoSQL, integridad y rendimiento.</td></tr>
            <tr><th><code>devops-specialist</code></th><td><code>subagent</code></td><td><code>ollama/qwen3.5:9b</code></td><td>8</td><td>Linux, redes, Docker, CI/CD, CCTV y FFmpeg.</td></tr>
            <tr><th><code>qa-specialist</code></th><td><code>subagent</code></td><td><code>ollama/qwen3.5:9b</code></td><td>8</td><td>Pruebas funcionales, integración y regresión.</td></tr>
            <tr><th><code>security-architecture-auditor</code></th><td><code>subagent</code></td><td><code>ollama/qwen3.5:9b</code></td><td>8</td><td>Auditoría de seguridad, arquitectura y riesgos.</td></tr>
            <tr><th><code>ux-ui-designer</code></th><td><code>subagent</code></td><td><code>ollama/qwen3.5:9b</code></td><td>8</td><td>Experiencia, usabilidad, accesibilidad y sistemas visuales.</td></tr>
          </tbody>
        </table>
      </div>
    `,
    notas: "Los alumnos no necesitan memorizar los IDs, pero sí entender que cada uno tiene un rol acotado. Dos observaciones: todos los especialistas comparten modelo local y se diferencian por instrucciones y permisos; el Manager tiene más pasos porque planifica, delega y consolida. Aclarar que OpenCode también trae agentes integrados además de estos ocho personalizados."
  },
  {
    kicker: "03 · Delegación",
    titulo: "Manager y subagentes",
    lead: "El Manager no resuelve todo solo: deriva partes acotadas a especialistas y luego contrasta lo que vuelve.",
    minutos: "40–55",
    html: `
      <div class="flow stack mb-1">
        <div class="flow-node fill"><strong>Manager</strong><span>entiende el objetivo, planifica y reparte tareas</span></div>
        <div class="flow-arrow">↓</div>
        <div class="flow-node"><strong>Subagente</strong><span>sesión hija con contexto propio · trabaja en segundo plano</span></div>
        <div class="flow-arrow">↓</div>
        <div class="flow-node"><strong>Evidencia</strong><span>rutas, archivos, hallazgos, riesgos, límites</span></div>
        <div class="flow-arrow">↓</div>
        <div class="flow-node fill"><strong>Manager</strong><span>contrasta, pide segunda revisión y consolida</span></div>
      </div>
      <div class="grid-3 mt-2">
        <div class="card"><h3>Contexto propio</h3><p>Cada subagente arranca con el pedido que recibe; no hereda automáticamente toda la conversación del Manager.</p></div>
        <div class="card"><h3>Profundidad 1</h3><p><code>subagent_depth: 1</code>: el Manager puede delegar; los especialistas no pueden volver a delegar.</p></div>
        <div class="card"><h3>Secuencial</h3><p>En una GPU local de 12 GB se delega de a un especialista por vez para no saturar la VRAM.</p></div>
      </div>
    `,
    notas: "Remarcar que el subagente no adivina el contexto del Manager: si la tarea no está bien definida, el resultado vuelve pobre. Por eso el prompt de delegación debe incluir objetivo, alcance, rutas, preguntas y entregable. El Manager mantiene la responsabilidad final."
  },
  {
    kicker: "03 · Práctica de lectura",
    titulo: "Quién puede hacer qué",
    minutos: "40–55",
    html: `
      <div class="split">
        <div>
          <div class="card mb-1">
            <h3>Manager</h3>
            <p>Puede delegar solo a los siete especialistas declarados. El permiso global <code>subagent</code> se restringe con una regla <code>deny</code> y luego se habilitan, uno por uno, los siete nombres.</p>
          </div>
          <div class="card">
            <h3>Especialistas</h3>
            <p>Todos tienen <code>edit: deny</code> y <code>subagent: deny</code>. Es decir: no editan archivos directamente y no pueden crear otros subagentes.</p>
          </div>
        </div>
        <div class="callout">
          <span class="callout-label">Para conversar</span>
          <p>Si un especialista <code>edit: deny</code> no puede guardar cambios, ¿entonces para qué sirve?</p>
          <p class="small">Para analizar, diagnosticar, proponer y entregar evidencia al Manager. En la Clase 4 se define un modo auditoría aún más estricto y un mecanismo de autorización para recién después pensar en cambios.</p>
        </div>
      </div>
    `,
    notas: "Preguntar al grupo y escuchar hipótesis. La respuesta clave: un agente de solo lectura sirve para auditar con bajo riesgo y para separar el diagnóstico de la acción. El cambio siempre requiere autorización explícita; la configuración no debe habilitar escrituras por comodidad."
  }
);
