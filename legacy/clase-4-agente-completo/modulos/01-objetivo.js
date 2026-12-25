/* Clase 4 — Módulo 1: objetivo, arquitectura y equipo de ATLAS-MANAGER */
(window.ATLAS_SLIDES = window.ATLAS_SLIDES || []).push(
  {
    tipo: "cover",
    kicker: "Clase 4 · 120 minutos",
    titulo: "ATLAS-MANAGER",
    subtitulo: "Diseño paso a paso de un agente coordinador con equipo especialista, permisos de auditoría y evidencia verificable.",
    meta: "ATLAS EDUCACIONAL · Curso de Inteligencia Artificial",
    minutos: "Clase 4 de 4",
    notas: "Abrir la última clase con el encuadre: hoy pasamos de leer la configuración a diseñar una propia. Todo el diseño se prueba en una carpeta aislada del curso; no se toca la configuración global de OpenCode ni proyectos existentes."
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
          <h3>Definir el objetivo</h3>
          <p>Delimitar qué problema resuelve ATLAS-MANAGER y qué queda expresamente fuera de su alcance.</p>
        </div>
        <div class="card">
          <div class="card-number">02</div>
          <h3>Diseñar el equipo</h3>
          <p>Configurar el Manager y los especialistas con roles, modelos y pasos justificados.</p>
        </div>
        <div class="card">
          <div class="card-number">03</div>
          <h3>Establecer controles</h3>
          <p>Definir permisos de auditoría, delegación acotada y reglas de protección de secretos.</p>
        </div>
        <div class="card">
          <div class="card-number">04</div>
          <h3>Probar y entregar</h3>
          <p>Diseñar pruebas, rúbricas y un informe con secciones de evidencia, riesgos y autorización.</p>
        </div>
      </div>
    `,
    notas: "Leer los objetivos y aclarar que la evaluación final no es que el agente 'suene inteligente', sino que su diseño sea seguro, trazable y útil para un docente que no conoce el historial."
  },
  {
    kicker: "00 · Hoja de ruta",
    titulo: "Mapa de los 120 minutos",
    minutos: "00–10",
    html: `
      <div class="timeline two-col">
        <div class="timeline-item"><span class="year">00–10</span><p>Objetivo y alcance de ATLAS-MANAGER.</p></div>
        <div class="timeline-item"><span class="year">10–25</span><p>Arquitectura del equipo y roles.</p></div>
        <div class="timeline-item"><span class="year">25–40</span><p>Manager y especialistas: configuración.</p></div>
        <div class="timeline-item"><span class="year">40–55</span><p>Modelos, herramientas y permisos.</p></div>
        <div class="timeline-item"><span class="year">55–70</span><p>Contrato de delegación y reporte.</p></div>
        <div class="timeline-item"><span class="year">70–85</span><p>Pruebas, validación y manejo de fallas.</p></div>
        <div class="timeline-item"><span class="year">85–100</span><p>Auditoría, seguridad y autorización.</p></div>
        <div class="timeline-item"><span class="year">100–110</span><p>Proyecto final y presentación.</p></div>
        <div class="timeline-item"><span class="year">110–120</span><p>Evaluación, resumen y cierre del curso.</p></div>
      </div>
    `,
    notas: "Mostrar que la clase tiene dos mitades: diseño (objetivo, equipo, permisos) y puesta a prueba (delegación, evidencia, proyecto final). Si el grupo viene atrasado, acortar la teoría de arquitectura y conservar el proyecto final."
  },
  {
    kicker: "01 · Definición",
    titulo: "¿Qué es ATLAS-MANAGER?",
    lead: "Un Manager de auditoría técnica que coordina especialistas para analizar un proyecto real sin modificarlo y entrega un informe con evidencia verificable.",
    minutos: "10–25",
    html: `
      <div class="grid-2">
        <div class="card">
          <h3>Qué sí hace</h3>
          <ul class="clean">
            <li>Recibe un objetivo y un alcance del usuario.</li>
            <li>Explora el proyecto con herramientas de solo lectura.</li>
            <li>Delega preguntas concretas a los especialistas.</li>
            <li>Contrasta respuestas y pide segunda revisión en hallazgos críticos.</li>
            <li>Entrega un informe con comprobado, diagnóstico y propuesta.</li>
          </ul>
        </div>
        <div class="card accent">
          <h3>Qué no hace sin autorización</h3>
          <ul class="clean">
            <li>Crear, editar o borrar archivos.</li>
            <li>Instalar dependencias o cambiar configuraciones.</li>
            <li>Ejecutar scripts que modifiquen datos.</li>
            <li>Iniciar, detener o reiniciar servicios.</li>
            <li>Hacer commits, pushes o publicar aplicaciones.</li>
            <li>Leer secretos, tokens o archivos <code>.env</code>.</li>
          </ul>
        </div>
      </div>
    `,
    notas: "Hacer énfasis en la asimetría: investigar mucho, modificar nada. La autorización explícita separa diagnóstico de acción. Si un alumno propone 'que también arregle los bugs', responder que primero se diseña el modo auditoría y que un modo implementación sería otra configuración con autorización específica."
  },
  {
    kicker: "01 · Arquitectura",
    titulo: "El equipo en funcionamiento",
    minutos: "10–25",
    html: `
      <div class="flow stack mb-1">
        <div class="flow-node fill"><strong>Usuario</strong><span>objetivo + alcance + autorización</span></div>
        <div class="flow-arrow">↓</div>
        <div class="flow-node fill"><strong>ATLAS-MANAGER</strong><span>primary · DeepSeek · steps 30 · organiza y consolida</span></div>
        <div class="flow-arrow">↓</div>
        <div class="flow">
          <div class="flow-node"><strong>Backend</strong><span>APIs y lógica</span></div>
          <div class="flow-arrow">·</div>
          <div class="flow-node"><strong>Frontend</strong><span>interfaz y web</span></div>
          <div class="flow-arrow">·</div>
          <div class="flow-node"><strong>DBA</strong><span>datos y consultas</span></div>
          <div class="flow-arrow">·</div>
          <div class="flow-node"><strong>QA</strong><span>pruebas y regresión</span></div>
          <div class="flow-arrow">·</div>
          <div class="flow-node"><strong>Seguridad</strong><span>arquitectura y riesgos</span></div>
        </div>
        <div class="flow-arrow">↓</div>
        <div class="flow-node"><strong>Informe final</strong><span>comprobado · diagnóstico · propuesta · riesgos · autorización · resultado</span></div>
      </div>
      <p class="small">Cada especialista trabaja con su propio contexto y devuelve evidencia; el Manager no reemplaza el juicio del usuario ni ejecuta cambios por iniciativa propia.</p>
    `,
    notas: "Este es el diagrama central de la clase: que los alumnos lo copien. Señalar que el Manager tiene que consolidar, no copiar y pegar respuestas. Si dos especialistas se contradicen, el Manager lo hace explícito y pide segunda revisión."
  },
  {
    kicker: "01 · Equipo",
    titulo: "Cinco especialistas núcleo y dos opcionales",
    lead: "Diseño recomendado: cubre el mínimo obligatorio y documenta los dos roles restantes como ampliación.",
    minutos: "10–25",
    html: `
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Rol</th><th>Carácter</th><th>Responsabilidad principal</th><th>Modelo propuesto</th></tr>
          </thead>
          <tbody>
            <tr><th>Backend</th><td>Núcleo</td><td>Servicios, APIs, lógica y manejo de errores.</td><td><code>ollama/qwen3.5:9b</code></td></tr>
            <tr><th>Frontend</th><td>Núcleo</td><td>Interfaz, accesibilidad, estado y experiencia web.</td><td><code>ollama/qwen3.5:9b</code></td></tr>
            <tr><th>Bases de datos</th><td>Núcleo</td><td>Modelado, integridad, consultas e índices.</td><td><code>ollama/qwen3.5:9b</code></td></tr>
            <tr><th>QA</th><td>Núcleo</td><td>Casos de prueba, regresión, integración y evidencia.</td><td><code>ollama/qwen3.5:9b</code></td></tr>
            <tr><th>Seguridad y arquitectura</th><td>Núcleo</td><td>Riesgos, amenazas, controles y revisión independiente.</td><td><code>ollama/qwen3.5:9b</code></td></tr>
            <tr><th>DevOps</th><td>Opcional</td><td>Linux, Docker, CI/CD, redes e infraestructura.</td><td><code>ollama/qwen3.5:9b</code></td></tr>
            <tr><th>UX/UI</th><td>Opcional</td><td>Usabilidad, accesibilidad y sistema visual.</td><td><code>ollama/qwen3.5:9b</code></td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout mt-1">
        <span class="callout-label">Por qué compartir modelo</span>
        <p>Todos los especialistas comparten <code>qwen3.5:9b</code>: entra en la GPU de 12 GB y tiene registro de <code>tool_calls</code> reales. La especialización se logra con instrucciones, alcance y permisos, no solo cambiando de modelo.</p>
      </div>
    `,
    notas: "Aclarar que el mínimo obligatorio son cinco roles. Los otros dos (DevOps y UX/UI) ya existen en la instalación real del curso, por eso se dejan documentados como ampliación opcional: el equipo base funciona sin ellos y se pueden activar si el proyecto lo requiere. Si el grupo es grande, repartir roles para el taller."
  }
);
