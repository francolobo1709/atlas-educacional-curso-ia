/* Clase 1 — Módulo 2: historia y conceptos fundamentales */
(window.ATLAS_SLIDES = window.ATLAS_SLIDES || []).push(
  {
    kicker: "01 · Marco teórico",
    titulo: "Historia y evolución de la IA",
    lead: "La inteligencia artificial no empezó con ChatGPT. Es una idea con más de setenta años de preguntas, métodos y cambios de enfoque.",
    minutos: "10–30",
    html: `
      <div class="timeline two-col">
        <div class="timeline-item"><span class="year">1950</span><p>Alan Turing propone el “juego de la imitación”: ¿puede una máquina conversar de forma indistinguible?</p></div>
        <div class="timeline-item"><span class="year">1956</span><p>Conferencia de Dartmouth: nace el término “inteligencia artificial”.</p></div>
        <div class="timeline-item"><span class="year">1980s</span><p>Sistemas expertos: reglas escritas por especialistas para dominios acotados.</p></div>
        <div class="timeline-item"><span class="year">1990s–2000s</span><p>Machine learning estadístico: los sistemas aprenden patrones a partir de datos.</p></div>
        <div class="timeline-item"><span class="year">2012</span><p>AlexNet muestra el poder de las redes neuronales profundas con imágenes.</p></div>
        <div class="timeline-item"><span class="year">2017</span><p>“Attention Is All You Need”: la arquitectura Transformer cambia el procesamiento del lenguaje.</p></div>
        <div class="timeline-item"><span class="year">2020–2022</span><p>Modelos de lenguaje a gran escala y asistentes conversacionales masivos.</p></div>
        <div class="timeline-item"><span class="year">2024–hoy</span><p>Expansión de agentes, protocolos de herramientas como MCP y uso profesional de modelos locales.</p></div>
      </div>
    `,
    notas: "No es una clase de historia: la línea de tiempo sirve para mostrar tres giros: del razonamiento simbólico a los datos, de los datos a las redes profundas y de los modelos a los agentes. Preguntar al grupo qué hito reconoce."
  },
  {
    kicker: "01 · Definiciones",
    titulo: "IA, Machine Learning y Deep Learning",
    lead: "Son círculos que se contienen. Deep Learning es una técnica dentro de Machine Learning; LLM es una aplicación de Deep Learning.",
    minutos: "10–30",
    html: `
      <div class="split">
        <div class="layers">
          <div class="layer ai">Inteligencia Artificial<span>sistemas que realizan tareas asociadas a la inteligencia</span></div>
          <div class="layer ml">Machine Learning<span>aprendizaje a partir de datos</span></div>
          <div class="layer dl">Deep Learning<span>redes neuronales profundas</span></div>
          <div class="layer llm">LLM<span>modelos de lenguaje grandes</span></div>
        </div>
        <div>
          <div class="card mb-1">
            <h3>La clave</h3>
            <p>En programación clásica, una persona escribe reglas. En machine learning, el sistema ajusta parámetros a partir de ejemplos.</p>
          </div>
          <div class="card">
            <h3>Para recordar</h3>
            <ul class="clean">
              <li><strong>IA:</strong> el campo más amplio.</li>
              <li><strong>ML:</strong> una forma de construir IA.</li>
              <li><strong>DL:</strong> ML con redes de muchas capas.</li>
              <li><strong>LLM:</strong> modelo profundo entrenado con grandes volúmenes de texto.</li>
            </ul>
          </div>
        </div>
      </div>
    `,
    notas: "Insistir en que todo LLM es deep learning, todo deep learning es machine learning y todo machine learning es IA, pero no al revés. Pedir un ejemplo de IA que no sea LLM (por ejemplo, un sistema de recomendación o un detector de spam)."
  },
  {
    kicker: "01 · Definiciones",
    titulo: "Definiciones técnicas mínimas",
    minutos: "10–30",
    html: `
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Término</th><th>Definición operativa</th><th>Ejemplo</th></tr>
          </thead>
          <tbody>
            <tr><th>Inteligencia artificial</th><td>Disciplina que construye sistemas para realizar tareas que requieren capacidades asociadas a la inteligencia humana.</td><td>Un asistente que responde preguntas.</td></tr>
            <tr><th>Machine Learning</th><td>Conjunto de métodos que mejoran su desempeño a partir de datos, sin programar cada caso.</td><td>Clasificar correos como spam o no spam.</td></tr>
            <tr><th>Deep Learning</th><td>Machine Learning basado en redes neuronales con muchas capas y gran capacidad de representación.</td><td>Reconocer objetos en una imagen.</td></tr>
            <tr><th>Red neuronal</th><td>Modelo matemático inspirado en conexiones entre neuronas: recibe entradas, las pondera y produce salidas.</td><td>Predecir una probabilidad a partir de datos.</td></tr>
            <tr><th>LLM</th><td>Modelo de lenguaje grande entrenado para predecir y generar texto.</td><td>Responder una consigna o resumir un documento.</td></tr>
          </tbody>
        </table>
      </div>
    `,
    notas: "Leer solo la primera columna y pedir al grupo que explique con sus palabras antes de mostrar la definición. Aclarar que las definiciones son operativas, no filosóficas."
  },
  {
    kicker: "01 · Modelos de lenguaje",
    titulo: "¿Qué es un LLM?",
    lead: "Un LLM es un modelo entrenado para predecir el siguiente token de una secuencia. No es una base de datos ni un buscador.",
    minutos: "10–30",
    html: `
      <div class="split">
        <div>
          <div class="card mb-1">
            <h3>Lo que sí hace</h3>
            <ul class="clean">
              <li>Genera texto plausible a partir de un contexto.</li>
              <li>Resume, transforma, clasifica y responde consignas.</li>
              <li>Puede usar herramientas si el sistema lo permite.</li>
            </ul>
          </div>
          <div class="card">
            <h3>Lo que no hace por sí solo</h3>
            <ul class="clean">
              <li>No “recuerda” hechos fuera de su contexto actual.</li>
              <li>No garantiza verdad.</li>
              <li>No consulta una base de datos salvo que se conecte una herramienta.</li>
            </ul>
          </div>
        </div>
        <div class="callout">
          <span class="callout-label">Idea central</span>
          <p class="quote">Un LLM no busca la respuesta correcta: genera la continuación más probable del contexto que recibe.</p>
        </div>
      </div>
    `,
    notas: "Usar la analogía del autocompletar: el modelo no tiene una tabla de verdades; estima qué token sigue según el contexto. Esto explica tanto su utilidad como sus alucinaciones. No confundir con búsqueda en internet."
  }
);
