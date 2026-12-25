/* Clase 2 — Módulo 4: evaluación, práctica y cierre */
(window.ATLAS_SLIDES = window.ATLAS_SLIDES || []).push(
  {
    kicker: "04 · Evaluación",
    titulo: "Rúbrica para evaluar una respuesta",
    lead: "Una respuesta útil no es solo la que suena bien: debe ser pertinente, verificable y adecuada al pedido.",
    minutos: "65–80",
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Criterio</th><th>Pregunta orientadora</th><th>Señal de alerta</th></tr></thead>
          <tbody>
            <tr><th>Relevancia</th><td>¿Responde exactamente lo pedido?</td><td>Deriva hacia otro tema o repite la consigna.</td></tr>
            <tr><th>Precisión</th><td>¿Los conceptos y datos son correctos?</td><td>Confunde definiciones o inventa cifras.</td></tr>
            <tr><th>Evidencia</th><td>¿Cita fuentes, archivos o pasajes verificables?</td><td>Da por cierto algo sin indicar de dónde sale.</td></tr>
            <tr><th>Claridad</th><td>¿Se entiende sin esfuerzo?</td><td>Jerga innecesaria, frases vacías o contradicciones.</td></tr>
            <tr><th>Formato</th><td>¿Cumple estructura y extensión pedidas?</td><td>Ignora la tabla, los pasos o el límite de palabras.</td></tr>
          </tbody>
        </table>
      </div>
    `,
    notas: "Aplicar la rúbrica a la respuesta de la diapositiva anterior. El objetivo es que los alumnos puedan justificar una nota o una decisión, no solo opinar."
  },
  {
    kicker: "04 · Evaluación",
    titulo: "Señales de una respuesta frágil",
    minutos: "65–80",
    html: `
      <div class="grid-2">
        <div class="card">
          <h3>Qué mirar</h3>
          <ul class="clean">
            <li>Afirmaciones categóricas sin fuente.</li>
            <li>Nombres de archivos, rutas o APIs que no existen.</li>
            <li>Citas vagas: “según estudios” o “está documentado”.</li>
            <li>Respuestas que dicen haber leído un archivo que nunca recibió.</li>
            <li>Contradicciones internas entre párrafos.</li>
          </ul>
        </div>
        <div class="card accent">
          <h3>Qué pedir siempre</h3>
          <ul class="clean">
            <li>“Indicá qué parte es comprobada y cuál es hipótesis”.</li>
            <li>“Citá la fuente o el archivo exacto”.</li>
            <li>“Si no tenés evidencia, decilo expresamente”.</li>
            <li>“Mostrá el criterio con el que evaluaste tu respuesta”.</li>
          </ul>
        </div>
      </div>
    `,
    notas: "Estas frases se convierten en cláusulas estándar de los prompts de auditoría del proyecto final. Pedir a los alumnos que las anoten."
  },
  {
    kicker: "05 · Demostración",
    titulo: "Comparar prompts en OpenCode",
    lead: "La demostración no busca una respuesta “perfecta”: busca comparar cómo cambia la calidad según la estructura del prompt.",
    minutos: "80–100",
    html: `
      <div class="terminal">opencode run "Explicá RAG."

opencode run "Actuá como docente de IA para estudiantes sin programación. Explicá RAG en 3 partes: qué es, cómo funciona y cuándo conviene. Usá una analogía, un ejemplo y una advertencia. Máximo 180 palabras. Si afirmás algo verificable, indicá cómo comprobarlo."</div>
      <div class="table-wrap mt-1">
        <table>
          <thead><tr><th>Comparación</th><th>Prompt vago</th><th>Prompt estructurado</th></tr></thead>
          <tbody>
            <tr><td>Claridad</td><td>Variable, depende del modelo</td><td>Mayor y más predecible</td></tr>
            <tr><td>Verificabilidad</td><td>Baja</td><td>Mayor: pide criterio y ejemplo</td></tr>
            <tr><td>Uso en clase</td><td>Sirve para mostrar el problema</td><td>Sirve para practicar el método</td></tr>
          </tbody>
        </table>
      </div>
    `,
    notas: "Ejecutar primero el prompt vago, preguntar al grupo qué le falta, y luego el estructurado. No afirmar resultados exactos antes de verlos. Si no hay conexión, usar la diapositiva como guion de comparación."
  },
  {
    kicker: "06 · Actividad práctica",
    titulo: "Rediseñar un prompt",
    minutos: "100–110",
    html: `
      <div class="activity">
        <span class="time">10 minutos · en parejas</span>
        <ol class="steps">
          <li>Partan de este pedido: <em>“Hablame de inteligencia artificial y machine learning.”</em></li>
          <li>Reescriban el prompt con las seis partes: rol, objetivo, contexto, instrucciones, restricciones y criterio de éxito.</li>
          <li>Ejecútenlo en OpenCode o entréguenlo al docente.</li>
          <li>Evalúen la respuesta con la rúbrica y propongan una mejora concreta al prompt.</li>
        </ol>
      </div>
      <div class="callout mt-1">
        <span class="callout-label">Entregable de la práctica</span>
        <p>Prompt original · prompt reescrito · rúbrica breve · una mejora justificada.</p>
      </div>
    `,
    notas: "Cerrar con 2 o 3 grupos que lean su prompt reescrito. Señalar mejoras concretas: agregar formato, pedir verificación, limitar extensión, separar instrucciones de datos."
  },
  {
    kicker: "07 · Evaluación",
    titulo: "Evaluación rápida de la clase 2",
    minutos: "110–120",
    html: `
      <ol class="question-list">
        <li>¿Cuáles son las seis partes de un prompt y cuál es opcional?</li>
        <li>¿Cuándo conviene usar few-shot y cuándo descomposición?</li>
        <li>¿Qué diferencia hay entre RAG y una herramienta?</li>
        <li>¿Qué es MCP y qué rol cumple Context7?</li>
        <li>Mencioná tres señales de una respuesta que necesita verificación.</li>
      </ol>
    `,
    notas: "Respuestas orientativas: 1) rol, objetivo, contexto, instrucciones, restricciones, criterio de éxito; no todas son obligatorias; 2) few-shot para formato/estilo, descomposición para tareas complejas; 3) RAG agrega información al contexto, una herramienta ejecuta una función o consulta externa; 4) protocolo de conexión con servidores de herramientas/datos; Context7 ofrece documentación actualizada; 5) afirmaciones sin fuente, citas vagas, nombres de archivos inventados, contradicciones."
  },
  {
    kicker: "07 · Cierre",
    titulo: "Resumen de la clase 2",
    minutos: "110–120",
    html: `
      <div class="grid-2">
        <div class="card accent">
          <h3>Cuatro ideas para llevar</h3>
          <ul class="clean">
            <li>La calidad de la respuesta empieza en la claridad del pedido.</li>
            <li>El prompt se ordena: rol, objetivo, contexto, instrucciones, restricciones y formato.</li>
            <li>RAG, herramientas y MCP aportan información externa; no reemplazan la verificación.</li>
            <li>Evaluar es parte del trabajo: pedí evidencia y revisá con rúbrica.</li>
          </ul>
        </div>
        <div class="card">
          <h3>Próxima clase</h3>
          <p><strong>OpenCode y agentes:</strong> cómo se configura un agente, qué son los subagentes, cómo funcionan los permisos y cómo se conecta Context7.</p>
          <p class="small mt-1">Traer la curiosidad por ver qué hay detrás de la interfaz.</p>
        </div>
      </div>
    `,
    notas: "Cerrar con un compromiso simple: antes de la próxima clase, detectar una respuesta propia o ajena que necesite verificación y traerla como ejemplo."
  },
  {
    kicker: "Bibliografía",
    titulo: "Fuentes y lecturas recomendadas",
    html: `
      <div class="grid-2">
        <div class="card">
          <h3>Documentación y herramientas</h3>
          <ul class="clean">
            <li><a href="https://opencode.ai/docs/" target="_blank" rel="noreferrer">OpenCode · Documentación oficial</a></li>
            <li><a href="https://modelcontextprotocol.io/" target="_blank" rel="noreferrer">Model Context Protocol</a></li>
            <li><a href="https://context7.com/" target="_blank" rel="noreferrer">Context7 · Documentación</a></li>
          </ul>
        </div>
        <div class="card">
          <h3>Lecturas fundamentales</h3>
          <ul class="clean">
            <li>Lewis et al. (2020). <em>Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks</em>.</li>
            <li>Wei et al. (2022). <em>Chain-of-Thought Prompting Elicits Reasoning in Large Language Models</em>.</li>
            <li>OpenCode Docs: <em>Rules / AGENTS.md</em>.</li>
          </ul>
        </div>
      </div>
    `,
    notas: "Recordar que Chain-of-Thought se menciona como referencia conceptual; en la práctica se pide estructura y verificación, no que el modelo exponga un razonamiento interno extenso."
  }
);
