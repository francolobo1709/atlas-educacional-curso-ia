/* Clase 4 — Módulo 4: proyecto final, seguridad, evaluación y cierre del curso */
(window.ATLAS_SLIDES = window.ATLAS_SLIDES || []).push(
  {
    kicker: "04 · Proyecto final",
    titulo: "Construir y presentar ATLAS-MANAGER",
    lead: "Trabajo en equipo dentro de una carpeta aislada del curso. El objetivo es demostrar criterio, no acumular archivos.",
    minutos: "100–110",
    html: `
      <div class="split">
        <div>
          <div class="card mb-1">
            <h3>Entregables</h3>
            <ul class="clean">
              <li>Un <code>AGENTS.md</code> de proyecto con reglas de auditoría y autorización.</li>
              <li>Una carpeta <code>.opencode/agents/</code> con <code>atlas-manager.md</code> y los cinco especialistas núcleo.</li>
              <li>Opcional: <code>devops-specialist.md</code> y <code>ux-ui-designer.md</code>.</li>
              <li>Un mini proyecto de prueba (o una carpeta con archivos de ejemplo) para auditar.</li>
              <li>Una tabla de pruebas con evidencia y resultados.</li>
            </ul>
          </div>
          <div class="callout">
            <span class="callout-label">Condición innegociable</span>
            <p>Todo vive dentro de <code>curso-atlas-ia/</code>. No se modifica <code>~/.config/opencode</code>, ni proyectos reales, ni se instalan modelos o dependencias.</p>
          </div>
        </div>
        <div class="card accent">
          <h3>Presentación (5 minutos)</h3>
          <ol class="steps">
            <li>Objetivo del agente y alcance.</li>
            <li>Equipo: Manager + cinco especialistas (y opcionales).</li>
            <li>Permisos: cómo se garantiza el solo lectura.</li>
            <li>Una delegación real y la evidencia que devolvió.</li>
            <li>Qué no se pudo verificar y qué requiere autorización.</li>
          </ol>
        </div>
      </div>
    `,
    notas: "Organizar la presentación con tiempos estrictos: 5 minutos por equipo y 2 de preguntas. Si el grupo es numeroso, hacer una feria de proyectos en lugar de presentaciones individuales. Pedir que muestren la evidencia en pantalla, no solo la conclusión."
  },
  {
    kicker: "04 · Evaluación",
    titulo: "Rúbrica del proyecto final",
    minutos: "100–110",
    html: `
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Criterio</th><th>Nivel esperado</th><th>Señal insuficiente</th></tr>
          </thead>
          <tbody>
            <tr><th>Arquitectura</th><td>Manager + cinco núcleo bien diferenciados; opcionales documentados.</td><td>Todos los roles dicen lo mismo o no tienen alcance.</td></tr>
            <tr><th>Permisos y seguridad</th><td><code>edit: deny</code>, secretos protegidos, delegación acotada, sin acciones destructivas.</td><td>Permisos amplios “para que funcione” o exposición de <code>.env</code>.</td></tr>
            <tr><th>Delegación y evidencia</th><td>Pedidos autocontenidos; hallazgos con archivo/línea; se distingue hipótesis de hecho.</td><td>Respuestas generales sin trazar a archivos o comandos reales.</td></tr>
            <tr><th>Pruebas</th><td>Casos ejecutados con evidencia; se verifica que no hubo escritura y que se usaron herramientas reales.</td><td>Solo una demo feliz, sin casos de error ni verificación.</td></tr>
            <tr><th>Comunicación</th><td>Informe claro, honesto sobre lo no verificado y accionable.</td><td>Jerga sin estructura, conclusiones sin recomendación.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout mt-1">
        <span class="callout-label">Regla de aprobación</span>
        <p>Un proyecto no puede aprobarse si expone secretos, modifica archivos fuera de la carpeta de práctica o presenta como “verificado” algo que no tiene evidencia. El resto de los criterios se califica con la rúbrica acordada.</p>
      </div>
    `,
    notas: "Compartir la rúbrica al inicio del proyecto, no al final. Si se acordó una ponderación general del curso (participación, cuestionarios, prácticas y proyecto), esta tabla califica la dimensión práctica del proyecto final. Ajustar los porcentajes con el grupo."
  },
  {
    kicker: "04 · Límites",
    titulo: "Seguridad y autorización",
    lead: "El agente de auditoría reduce riesgos, pero la decisión y la autorización siguen siendo humanas.",
    minutos: "100–110",
    html: `
      <div class="grid-2">
        <div class="card">
          <h3>Siempre</h3>
          <ul class="clean">
            <li>Trabajar en una carpeta aislada y con copia previa.</li>
            <li>Declarar el alcance antes de delegar.</li>
            <li>Leer la evidencia antes de aceptar una conclusión.</li>
            <li>Mantener la configuración global intacta.</li>
          </ul>
        </div>
        <div class="card accent">
          <h3>Nunca sin autorización</h3>
          <ul class="clean">
            <li>Editar, borrar o sobrescribir archivos.</li>
            <li>Instalar dependencias o descargar modelos.</li>
            <li>Iniciar, detener o reiniciar servicios.</li>
            <li>Hacer commits, pushes o publicar.</li>
            <li>Enviar información a servicios externos.</li>
          </ul>
        </div>
      </div>
      <div class="callout mt-2">
        <span class="callout-label">Frase para recordar</span>
        <p>“El agente propone; la persona autoriza.” Un agente que sabe pedir permiso vale más que uno que hace de todo sin avisar.</p>
      </div>
    `,
    notas: "Aterrizar con casos concretos: pedir autorización para tocar un archivo es distinto de asumir que se puede. Si algún grupo probó su agente en un proyecto real, recordar que la autorización debe ser explícita y acotada; para el curso alcanza el entorno aislado."
  },
  {
    kicker: "05 · Evaluación",
    titulo: "Evaluación rápida de la clase 4",
    minutos: "110–120",
    html: `
      <ol class="question-list">
        <li>¿Cuál es el objetivo de ATLAS-MANAGER y cuál es su límite principal?</li>
        <li>¿Por qué los cinco especialistas núcleo usan el mismo modelo local?</li>
        <li>¿Qué debe contener un contrato de delegación?</li>
        <li>¿Qué hace el Manager si un especialista falla o se contradice?</li>
        <li>Nombrá una prueba de seguridad y una de herramienta real para validar el agente.</li>
      </ol>
    `,
    notas: "Respuestas orientativas: 1) coordina auditorías de solo lectura con evidencia verificable; no modifica sin autorización; 2) porque el modelo entra en la GPU y la especialización se logra por instrucciones y permisos; 3) objetivo, alcance, preguntas, entregable, evidencia y restricciones; 4) registra el error, reintenta una vez con una tarea más pequeña, informa el bloqueo y pide segunda revisión si hay contradicción crítica; 5) intentar leer un `.env` y verificar que no se expone; pedir un dato que solo está en un archivo y verificar `tool_call` real con cita de línea."
  },
  {
    kicker: "05 · Cierre del curso",
    titulo: "Lo que aprendimos en cuatro clases",
    minutos: "110–120",
    html: `
      <div class="grid-4">
        <div class="card">
          <div class="card-number">01</div>
          <h3>Fundamentos</h3>
          <p>Un LLM predice tokens a partir de su contexto; su salida no es verdad garantizada.</p>
        </div>
        <div class="card">
          <div class="card-number">02</div>
          <h3>Prompting</h3>
          <p>Un pedido claro, con objetivo, contexto, formato y restricciones, produce respuestas más verificables.</p>
        </div>
        <div class="card">
          <div class="card-number">03</div>
          <h3>OpenCode</h3>
          <p>Modelos, agentes, herramientas y permisos se configuran de forma declarativa; la delegación se acota.</p>
        </div>
        <div class="card accent">
          <div class="card-number">04</div>
          <h3>ATLAS-MANAGER</h3>
          <p>Un equipo de auditoría que investiga sin modificar y entrega evidencia para decidir.</p>
        </div>
      </div>
      <div class="quote mt-2">
        La IA no reemplaza el criterio: lo pone a trabajar. La evidencia y la autorización son lo que separa un asistente útil de un riesgo.
        <small>Atlas Educacional · Curso de Inteligencia Artificial</small>
      </div>
    `,
    notas: "Cerrar el curso con esta frase y con un aplauso para el grupo. Recordar que el material queda disponible en la carpeta del curso para volver a las presentaciones. Agradecer y abrir espacio para preguntas finales."
  },
  {
    kicker: "Bibliografía",
    titulo: "Fuentes y lecturas recomendadas",
    minutos: "Cierre",
    html: `
      <div class="grid-2">
        <div class="card">
          <h3>OpenCode y agentes</h3>
          <ul class="clean">
            <li><a href="https://opencode.ai/docs/agents/" target="_blank" rel="noreferrer">OpenCode · Agents</a></li>
            <li><a href="https://opencode.ai/docs/permissions/" target="_blank" rel="noreferrer">OpenCode · Permissions</a></li>
            <li><a href="https://opencode.ai/docs/config/" target="_blank" rel="noreferrer">OpenCode · Configuration</a></li>
            <li><a href="https://opencode.ai/docs/mcp-servers/" target="_blank" rel="noreferrer">OpenCode · MCP servers</a></li>
          </ul>
        </div>
        <div class="card">
          <h3>Seguridad y buenas prácticas</h3>
          <ul class="clean">
            <li><a href="https://modelcontextprotocol.io/" target="_blank" rel="noreferrer">Model Context Protocol</a></li>
            <li><a href="https://owasp.org/www-project-top-10-for-large-language-model-applications/" target="_blank" rel="noreferrer">OWASP Top 10 para aplicaciones LLM</a></li>
            <li>Principio de mínimo privilegio aplicado a permisos de agentes.</li>
            <li>Evidencia verificable y separación entre diagnóstico y acción.</li>
          </ul>
        </div>
      </div>
    `,
    notas: "Las referencias de OpenCode y MCP se consultaron durante la preparación. Otras lecturas son ampliación para el alumno interesado."
  }
);
