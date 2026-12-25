/* Clase 3 — Módulo 1: OpenCode, proveedores, modelos locales y entorno */
(window.ATLAS_SLIDES = window.ATLAS_SLIDES || []).push(
  {
    tipo: "cover",
    kicker: "Clase 3 · 120 minutos",
    titulo: "OpenCode y agentes",
    subtitulo: "Qué hay detrás de la interfaz: proveedores, modelos, agentes, permisos, contexto y MCP.",
    meta: "ATLAS EDUCACIONAL · Curso de Inteligencia Artificial",
    minutos: "Clase 3 de 4",
    notas: "Abrir la clase con una idea: hasta ahora usamos la IA como usuarios; hoy miramos la cocina. Todo lo que se muestra es la configuración real de este equipo, verificada en modo solo lectura. No se modifica nada durante la clase."
  },
  {
    kicker: "00 · Apertura",
    titulo: "Objetivos de aprendizaje",
    lead: "Al terminar la clase vas a poder:",
    minutos: "00–10",
    html: `
      <div class="grid-4">
        <div class="card">
          <div class="card-number">01</div>
          <h3>Entender OpenCode</h3>
          <p>Explicar qué es un cliente de agentes y cómo conecta modelos, herramientas y permisos.</p>
        </div>
        <div class="card">
          <div class="card-number">02</div>
          <h3>Leer configuración</h3>
          <p>Ubicar los archivos globales y de proyecto donde se declaran proveedores, modelos y agentes.</p>
        </div>
        <div class="card">
          <div class="card-number">03</div>
          <h3>Diferenciar agentes</h3>
          <p>Reconocer un agente principal, un subagente, sus pasos y su alcance.</p>
        </div>
        <div class="card">
          <div class="card-number">04</div>
          <h3>Verificar permisos</h3>
          <p>Leer reglas allow/ask/deny, entender el orden y reconocer por qué hay datos protegidos.</p>
        </div>
      </div>
    `,
    notas: "Leer los objetivos y aclarar que no se espera que memoricen archivos de configuración, sino que sepan dónde mirar y qué preguntar. Cada objetivo se retoma en la práctica final."
  },
  {
    kicker: "00 · Hoja de ruta",
    titulo: "Mapa de los 120 minutos",
    lead: "Lectura de configuración real, demostración con evidencia y una práctica guiada.",
    minutos: "00–10",
    html: `
      <div class="timeline two-col">
        <div class="timeline-item"><span class="year">00–10</span><p>Repaso, objetivos y diagnóstico inicial.</p></div>
        <div class="timeline-item"><span class="year">10–25</span><p>OpenCode: qué es y cómo se configura.</p></div>
        <div class="timeline-item"><span class="year">25–40</span><p>Proveedores, modelos y Ollama local.</p></div>
        <div class="timeline-item"><span class="year">40–55</span><p>Agentes, Manager y subagentes.</p></div>
        <div class="timeline-item"><span class="year">55–70</span><p>Herramientas, permisos y delegación.</p></div>
        <div class="timeline-item"><span class="year">70–85</span><p>Contexto persistente, AGENTS.md y compactación.</p></div>
        <div class="timeline-item"><span class="year">85–95</span><p>MCP y Context7.</p></div>
        <div class="timeline-item"><span class="year">95–110</span><p>Práctica: matriz de roles, modelos y permisos.</p></div>
        <div class="timeline-item"><span class="year">110–120</span><p>Evaluación, resumen y cierre.</p></div>
      </div>
    `,
    notas: "Mostrar que la clase tiene tres tramos: entender la arquitectura, leer la configuración real y verificar con comandos de solo lectura. Si falta tiempo, acortar la exposición y conservar la práctica."
  },
  {
    kicker: "01 · Arquitectura",
    titulo: "¿Qué es OpenCode?",
    lead: "OpenCode es un cliente de agentes: el lugar donde un modelo recibe instrucciones, usa herramientas y respeta permisos.",
    minutos: "10–25",
    html: `
      <div class="flow mb-1">
        <div class="flow-node"><strong>Usuario</strong><span>objetivo y autorización</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node fill"><strong>OpenCode</strong><span>sesión, contexto y reglas</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node"><strong>Modelo</strong><span>nube o local</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node"><strong>Herramientas</strong><span>leer, buscar, ejecutar</span></div>
      </div>
      <div class="grid-3 mt-2">
        <div class="card">
          <h3>No es el modelo</h3>
          <p>El modelo genera texto y decisiones. OpenCode lo conecta con archivos, comandos, permisos y sesiones.</p>
        </div>
        <div class="card">
          <h3>Es el orquestador</h3>
          <p>Decide qué contexto entrega, qué herramientas habilita y cuándo un subagente debe trabajar.</p>
        </div>
        <div class="card accent">
          <h3>Configuración declarativa</h3>
          <p>Los proveedores, agentes y permisos están escritos en archivos que se pueden leer y versionar.</p>
        </div>
      </div>
    `,
    notas: "Usar la analogía de una consola de sonido: el modelo es la fuente, OpenCode es la consola que conecta canales, controles y límites. Preguntar: si OpenCode se cae, ¿se pierde el modelo? No; el modelo sigue existiendo, se pierde el acceso."
  },
  {
    kicker: "01 · Archivos",
    titulo: "Dos niveles de configuración",
    lead: "Una instalación puede tener reglas globales para tu usuario y reglas locales para un proyecto puntual.",
    minutos: "10–25",
    html: `
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Nivel</th><th>Dónde vive</th><th>Qué define</th><th>En este equipo</th></tr>
          </thead>
          <tbody>
            <tr><th>Global</th><td><code>~/.config/opencode/opencode.json</code></td><td>Modelo principal, proveedores, MCP, permisos globales y comandos.</td><td>Configuración activa que se usa en el curso.</td></tr>
            <tr><th>Global</th><td><code>~/.config/opencode/AGENTS.md</code></td><td>Constitución del Manager: alcance, autorización y reglas de evidencia.</td><td>Define el modo solo lectura y la autorización obligatoria.</td></tr>
            <tr><th>Global</th><td><code>~/.config/opencode/agents/*.md</code></td><td>Definición de cada agente: modo, modelo, pasos, permisos e instrucciones.</td><td><code>manager-ti</code> y siete especialistas.</td></tr>
            <tr><th>Proyecto</th><td><code>.opencode/agents/*.md</code> y <code>AGENTS.md</code></td><td>Reglas y agentes específicos de un repositorio o carpeta.</td><td>Se usarán en un entorno aislado de práctica en la Clase 4.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout mt-1">
        <span class="callout-label">Regla de convivencia</span>
        <p>Las reglas de proyecto se suman a las globales y acotan el trabajo. Si hay conflicto, se aplica la regla más restrictiva; nunca se amplían permisos por accidente.</p>
      </div>
    `,
    notas: "Aclarar que este curso NO modifica ninguno de los dos niveles. La configuración global es la fuente de verdad para las demostraciones; el nivel proyecto se usará recién en el proyecto final, en una carpeta aparte."
  },
  {
    kicker: "02 · Proveedores y modelos",
    titulo: "Qué corre en este equipo",
    lead: "Datos verificados durante la investigación, sin descargar ni instalar nada.",
    minutos: "25–40",
    html: `
      <div class="grid-3 mb-1">
        <div class="card">
          <div class="card-number">01</div>
          <h3>OpenCode</h3>
          <p><strong>v2.4.5</strong> · cliente de agentes.</p>
        </div>
        <div class="card">
          <div class="card-number">02</div>
          <h3>Ollama</h3>
          <p><strong>0.34.2</strong> · servidor local en <code>http://localhost:11434/v1</code>.</p>
        </div>
        <div class="card">
          <div class="card-number">03</div>
          <h3>Hardware</h3>
          <p>AMD Radeon RX 6700 XT · <strong>12.272 MiB</strong> de VRAM · 8 CPU lógicas · 15 GiB de RAM.</p>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Modelo</th><th>Dónde corre</th><th>Tamaño</th><th>Herramientas</th><th>Uso actual</th></tr>
          </thead>
          <tbody>
            <tr><th><code>opencode/deepseek-v4.1-flash-free</code></th><td>Nube (proveedor OpenCode)</td><td>—</td><td>Configurado para el cliente</td><td>Agente principal <code>manager-ti</code></td></tr>
            <tr><th><code>ollama/qwen3.5:9b</code></th><td>Local (Ollama)</td><td>6,6 GB</td><td>Sí · <code>tool_calls</code> verificados en el registro del equipo</td><td>Siete especialistas</td></tr>
            <tr><th><code>ollama/llama3.1:latest</code></th><td>Local (Ollama)</td><td>4,9 GB</td><td>Sí</td><td>Disponible, sin asignación actual</td></tr>
            <tr><th><code>ollama/qwen2.5-coder:latest</code></th><td>Local (Ollama)</td><td>4,7 GB</td><td>No · marcado <code>tools: false</code></td><td>Solo chat / comparación</td></tr>
          </tbody>
        </table>
      </div>
    `,
    notas: "Aclarar que la tabla de modelos se verificó con `ollama list` y la configuración real. `qwen3.5:9b` tiene registro de tool_calls verificados, pero no se reejecuta esa prueba ahora; en la Clase 4 se enseña cómo comprobarlo. La finalidad de la especialización no es solo tener modelos distintos, sino instrucciones, alcance y permisos distintos."
  },
  {
    kicker: "02 · Lección de ingeniería",
    titulo: "El caso del modelo retirado",
    lead: "Un modelo puede anunciar herramientas y, aun así, no devolver llamadas reales.",
    minutos: "25–40",
    html: `
      <div class="split">
        <div>
          <div class="card mb-1">
            <h3>Qué pasó</h3>
            <p>En la instalación previa se usó <code>qwen2.5-coder:14b</code>. El modelo anunciaba soporte de herramientas en Ollama, pero el cliente recibía el JSON como texto en lugar de <code>tool_calls</code> nativos.</p>
            <p>Por eso fue retirado y se migró a <code>qwen3.5:9b</code> como modelo local de los especialistas.</p>
          </div>
          <div class="callout">
            <span class="callout-label">Evidencia</span>
            <p>El hecho está documentado en <code>manager-ti.md</code> y en los backups de migración del proyecto. Se cita el issue histórico <strong>#19779</strong> de Ollama; esa referencia se toma del registro local y no fue verificada contra GitHub en esta sesión.</p>
          </div>
        </div>
        <div class="card accent">
          <h3>La regla para agentes</h3>
          <ul class="clean">
            <li>Que un modelo diga “tengo tools” no alcanza.</li>
            <li>La prueba es un <code>tool_call</code> real y verificable.</li>
            <li>Un texto que “simula” leer un archivo no es evidencia.</li>
            <li>Antes de confiar en un agente, hay que probar sus herramientas.</li>
          </ul>
        </div>
      </div>
    `,
    notas: "Este caso reaparece en la Clase 4: antes de aceptar el trabajo de un especialista se debe verificar que usó herramientas reales y que sus afirmaciones citan archivos o salidas reales. Enfatizar que la lección es metodológica, no una crítica a un modelo puntual."
  }
);
