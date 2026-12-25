/* Clase 4 — Módulo 2: configuración de ATLAS-MANAGER, especialistas y permisos */
(window.ATLAS_SLIDES = window.ATLAS_SLIDES || []).push(
  {
    kicker: "02 · Manager",
    titulo: "Especificación de ATLAS-MANAGER",
    lead: "Un agente principal que coordina, exige evidencia y no ejecuta cambios. Su identidad está en el archivo, no en la memoria del modelo.",
    minutos: "25–40",
    html: `
      <div class="split">
        <div>
          <div class="code-block">---
description: Coordinador de auditoría técnica en solo lectura...
mode: primary
model: opencode/deepseek-v4.1-flash-free
steps: 30
permissions:
  - action: edit
    resource: "*"
    effect: deny
  - action: subagent
    resource: "*"
    effect: deny
  # luego habilita cada especialista declarado
---</div>
          <p class="small mt-1">Fragmento de ejemplo para la carpeta de práctica. No se aplica a la configuración global.</p>
        </div>
        <div>
          <div class="card mb-1">
            <h3>Identidad</h3>
            <p><code>atlas-manager</code> · modo <code>primary</code> · modelo DeepSeek configurado · 30 pasos.</p>
          </div>
          <div class="card mb-1">
            <h3>Misión</h3>
            <p>Comprender el objetivo, inspeccionar el proyecto, delegar preguntas acotadas, contrastar respuestas y entregar un informe verificable.</p>
          </div>
          <div class="card">
            <h3>Regla de oro</h3>
            <p>No modificar nada. Si falta autorización, pedirla. Si falta evidencia, declararlo.</p>
          </div>
        </div>
      </div>
    `,
    notas: "Aclarar que los 30 pasos y el modelo son los mismos del Manager real de la instalación; lo nuevo es el nombre y el encuadre de auditoría. El archivo de práctica debe incluir las instrucciones completas del cuerpo, no solo el frontmatter: misión, alcance, protocolo de delegación, manejo de fallas y formato de informe."
  },
  {
    kicker: "02 · Especialistas",
    titulo: "Configuración base de un especialista",
    lead: "Los especialistas son subagentes de solo lectura: analizan, diagnostican y proponen, pero no editan ni delegan.",
    minutos: "25–40",
    html: `
      <div class="split">
        <div>
          <div class="code-block">---
description: Especialista backend en APIs, servicios y lógica...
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
---</div>
          <p class="small mt-1">Patrón reproducible para los cinco roles núcleo y los dos opcionales.</p>
        </div>
        <div class="card">
          <h3>Qué cambia entre roles</h3>
          <ul class="clean">
            <li>La descripción y las instrucciones del cuerpo.</li>
            <li>Las preguntas que debe hacerse y el formato de hallazgos.</li>
            <li>Las áreas que debe revisar y las que debe declarar fuera de alcance.</li>
          </ul>
          <h3 class="mt-1">Qué se mantiene</h3>
          <ul class="clean">
            <li>Modelo local y 8 pasos.</li>
            <li><code>edit: deny</code> y <code>subagent: deny</code>.</li>
            <li>Obligación de citar archivos, rutas y evidencia.</li>
          </ul>
        </div>
      </div>
    `,
    notas: "El objetivo es mostrar que no hace falta un modelo distinto por rol. La especialización se construye con instrucciones específicas y límites claros. Recordar que el modelo local `qwen3.5:9b` tiene registro de `tool_calls` reales en el equipo; en la clase se verifica con una prueba antes de confiar en el agente."
  },
  {
    kicker: "02 · Controles",
    titulo: "Matriz de permisos para modo auditoría",
    lead: "Propuesta para el proyecto final: más estricta que la configuración global actual, especialmente en edición y secretos.",
    minutos: "40–55",
    html: `
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Acción</th><th>Manager</th><th>Especialistas</th><th>Razón</th></tr>
          </thead>
          <tbody>
            <tr><th><code>read</code>, <code>glob</code>, <code>grep</code></th><td><code>allow</code></td><td><code>allow</code></td><td>Inspección sin riesgo de escritura.</td></tr>
            <tr><th><code>edit</code></th><td><code>deny</code></td><td><code>deny</code></td><td>Separar auditoría de implementación.</td></tr>
            <tr><th><code>shell</code> (solo lectura)</th><td><code>allow</code> con lista blanca</td><td><code>allow</code> con lista blanca</td><td>Diagnóstico acotado; comandos destructivos en <code>deny</code>.</td></tr>
            <tr><th><code>shell</code> (no listado)</th><td><code>ask</code></td><td><code>ask</code></td><td>Nada se ejecuta sin confirmación.</td></tr>
            <tr><th>Archivos <code>.env</code> y secretos</th><td><code>deny</code> / <code>ask</code> explícito</td><td><code>deny</code></td><td>No exponer credenciales; <code>.env.example</code> puede permanecer <code>allow</code>.</td></tr>
            <tr><th><code>subagent</code></th><td>Solo especialistas declarados</td><td><code>deny</code></td><td>Evitar delegaciones no controladas.</td></tr>
            <tr><th><code>external_directory</code></th><td>Acotado al proyecto auditado</td><td>Acotado al proyecto auditado</td><td>No recorrer carpetas personales sin autorización.</td></tr>
            <tr><th><code>webfetch</code>, <code>websearch</code></th><td><code>ask</code></td><td><code>ask</code></td><td>Evitar enviar datos del proyecto a servicios externos sin permiso.</td></tr>
          </tbody>
        </table>
      </div>
    `,
    notas: "Esta matriz es una propuesta de diseño, no la configuración actual. Se diferencia del global en que `edit` pasa a `deny` y las consultas externas quedan en `ask`. Si un alumno pregunta cómo se autoriza un cambio, la respuesta es: en una sesión posterior, con un agente de implementación y autorización explícita, no aflojando los permisos de auditoría."
  },
  {
    kicker: "02 · Archivo completo",
    titulo: "Qué debe decir el cuerpo del Manager",
    minutos: "40–55",
    html: `
      <div class="grid-2">
        <div class="card">
          <h3>Secciones mínimas</h3>
          <ol class="steps">
            <li>Identidad y misión.</li>
            <li>Alcance permitido: solo lectura del proyecto indicado.</li>
            <li>Reglas de autorización: nada de cambios sin permiso explícito.</li>
            <li>Protocolo de delegación: objetivo, alcance, rutas, preguntas y entregable.</li>
            <li>Evidencia obligatoria y formato del informe.</li>
            <li>Manejo de fallas y límites no verificados.</li>
          </ol>
        </div>
        <div class="card accent">
          <h3>Frases que no pueden faltar</h3>
          <ul class="clean">
            <li>“No afirmes haber leído un archivo si no recibiste su contenido.”</li>
            <li>“Diferenciá hecho comprobado, hipótesis y no verificado.”</li>
            <li>“No simules delegaciones ni resultados.”</li>
            <li>“Si un especialista falla, registralo y reintentá una vez con una tarea más pequeña.”</li>
            <li>“No expongas secretos, credenciales ni contenido de <code>.env</code>.”</li>
          </ul>
        </div>
      </div>
    `,
    notas: "Estas frases son las que evitan que un agente 'invente' trabajo. Pedir a los alumnos que elijan dos y expliquen qué error previenen. Vincular con el incidente del modelo que devolvía JSON como texto: sin evidencia real, no se puede hablar de lectura."
  },
  {
    kicker: "02 · Entorno de prueba",
    titulo: "Dónde se configura sin tocar lo global",
    lead: "OpenCode permite agentes a nivel proyecto. La carpeta de práctica del curso es el lugar seguro para experimentar.",
    minutos: "40–55",
    html: `
      <div class="split">
        <div>
          <div class="code-block">proyecto-final/
├── AGENTS.md
├── .opencode/
│   └── agents/
│       ├── atlas-manager.md
│       ├── backend-specialist.md
│       ├── frontend-specialist.md
│       ├── dba-specialist.md
│       ├── qa-specialist.md
│       ├── security-architecture-auditor.md
│       ├── devops-specialist.md      # opcional
│       └── ux-ui-designer.md         # opcional
└── README.md</div>
        </div>
        <div class="card">
          <h3>Qué no se toca</h3>
          <ul class="clean">
            <li><code>~/.config/opencode/opencode.json</code></li>
            <li><code>~/.config/opencode/AGENTS.md</code></li>
            <li><code>~/.config/opencode/agents/</code></li>
            <li>Los proyectos existentes del equipo.</li>
          </ul>
          <p class="small">Toda prueba se hace dentro de la carpeta del curso, con un proyecto de ejemplo o en modo lectura.</p>
        </div>
      </div>
    `,
    notas: "Mostrar la diferencia entre una configuración global que afecta a todo el usuario y una configuración de proyecto que solo aplica a esa carpeta. Si alguien pregunta si OpenCode toma automáticamente los agentes de `.opencode/agents/`, responder que sí, a nivel de ese proyecto; por eso se trabaja en una carpeta aislada y no en un repositorio real."
  }
);
