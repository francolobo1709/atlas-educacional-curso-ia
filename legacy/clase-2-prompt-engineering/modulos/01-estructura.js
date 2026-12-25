/* Clase 2 — Módulo 1: estructura del prompt */
(window.ATLAS_SLIDES = window.ATLAS_SLIDES || []).push(
  {
    tipo: "cover",
    kicker: "Clase 2 · 120 minutos",
    titulo: "Prompt Engineering",
    subtitulo: "Cómo convertir una intención en instrucciones claras, verificables y reproducibles.",
    meta: "ATLAS EDUCACIONAL · Curso de Inteligencia Artificial",
    minutos: "Clase 2 de 4",
    notas: "Abrir con una pregunta: ¿por qué dos personas obtienen respuestas distintas del mismo modelo? La respuesta está, en gran parte, en el prompt, el contexto y la verificación."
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
          <h3>Estructurar</h3>
          <p>Armar un prompt con rol, objetivo, contexto, restricciones, formato y criterio de éxito.</p>
        </div>
        <div class="card">
          <div class="card-number">02</div>
          <h3>Elegir técnica</h3>
          <p>Decidir cuándo usar ejemplos, descomposición, delimitadores o salida estructurada.</p>
        </div>
        <div class="card">
          <div class="card-number">03</div>
          <h3>Diferenciar fuentes</h3>
          <p>Distinguir contexto, RAG, herramientas y MCP.</p>
        </div>
        <div class="card">
          <div class="card-number">04</div>
          <h3>Evaluar</h3>
          <p>Revisar una respuesta con rúbrica y detectar afirmaciones sin evidencia.</p>
        </div>
      </div>
    `,
    notas: "Vincular cada objetivo con la práctica final: cada alumno va a reescribir un prompt y evaluar la respuesta con una rúbrica."
  },
  {
    kicker: "00 · Puente",
    titulo: "De la clase 1 a la clase 2",
    lead: "Si un LLM genera la continuación más probable de su contexto, entonces el contexto y las instrucciones son parte del resultado.",
    minutos: "00–10",
    html: `
      <div class="grid-3">
        <div class="card">
          <h3>Lo que vimos</h3>
          <p>El modelo predice tokens a partir de lo que ve. No adivina la intención completa si no está escrita.</p>
        </div>
        <div class="card">
          <h3>Lo que cambia</h3>
          <p>Un prompt estructurado reduce la ambigüedad y hace que la respuesta sea verificable.</p>
        </div>
        <div class="card accent">
          <h3>La regla</h3>
          <p>Si el pedido es ambiguo, la respuesta también lo será. La precisión empieza en la consigna.</p>
        </div>
      </div>
    `,
    notas: "Preguntar: ¿qué le faltó al pedido ‘explicame IA’ para ser un buen prompt?Anotar respuestas y usarlas como insumo para la siguiente diapositiva."
  },
  {
    kicker: "01 · Anatomía",
    titulo: "Las seis partes de un prompt",
    lead: "No todas son obligatorias, pero las tareas importantes mejoran cuando están explícitas.",
    minutos: "10–30",
    html: `
      <div class="grid-3">
        <div class="card"><div class="card-number">01</div><h3>Rol</h3><p>¿Desde qué perspectiva responde? <em>Ej.: auditor técnico, docente, analista.</em></p></div>
        <div class="card"><div class="card-number">02</div><h3>Objetivo</h3><p>¿Qué resultado concreto se busca? <em>Ej.: comparar dos opciones y justificar.</em></p></div>
        <div class="card"><div class="card-number">03</div><h3>Contexto</h3><p>¿Qué información necesita? <em>Ej.: público, proyecto, restricciones.</em></p></div>
        <div class="card"><div class="card-number">04</div><h3>Instrucciones</h3><p>¿Qué pasos o formato debe seguir? <em>Ej.: listar primero, luego recomendar.</em></p></div>
        <div class="card"><div class="card-number">05</div><h3>Restricciones</h3><p>¿Qué no debe hacer? <em>Ej.: no inventar fuentes, no modificar archivos.</em></p></div>
        <div class="card"><div class="card-number">06</div><h3>Criterio de éxito</h3><p>¿Cómo sabemos que está bien? <em>Ej.: cada afirmación con evidencia.</em></p></div>
      </div>
    `,
    notas: "Explicar que el orden importa menos que la claridad. Recomendar separar secciones con títulos o delimitadores. No hace falta usar los seis siempre; en una pregunta simple alcanza con objetivo y formato."
  },
  {
    kicker: "01 · Comparación",
    titulo: "Prompt vago vs. prompt estructurado",
    minutos: "10–30",
    html: `
      <div class="split-even">
        <div class="card" style="border-top-color:#8a1c1c">
          <h3>Vago</h3>
          <div class="code-block">Explicame RAG.</div>
          <ul class="clean mt-1">
            <li>No define destinatario.</li>
            <li>No define extensión ni formato.</li>
            <li>No pide ejemplo ni verificación.</li>
          </ul>
        </div>
        <div class="card">
          <h3>Estructurado</h3>
          <div class="code-block">Actuá como docente de un curso introductorio de IA.
Explicá RAG para estudiantes sin programación.
Usá 3 partes: qué es, cómo funciona, cuándo conviene.
Incluí un ejemplo concreto y una advertencia sobre límites.
Máximo 180 palabras. No inventes fuentes.</div>
          <ul class="clean mt-1">
            <li>Rol, objetivo, público y formato.</li>
            <li>Estructura y límite de extensión.</li>
            <li>Restricción de veracidad.</li>
          </ul>
        </div>
      </div>
    `,
    notas: "Proyectar solo la columna izquierda primero y pedir al grupo que la mejore. Después mostrar la columna derecha y comparar. Señalar que el prompt estructurado no garantiza verdad, pero hace más fácil detectar si la respuesta cumple."
  }
);
