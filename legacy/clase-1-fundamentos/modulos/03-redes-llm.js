/* Clase 1 — Módulo 3: redes neuronales, tokens y contexto */
(window.ATLAS_SLIDES = window.ATLAS_SLIDES || []).push(
  {
    kicker: "01 · Redes neuronales",
    titulo: "Una red neuronal en simple",
    lead: "Pensala como una fábrica de números: cada capa transforma la entrada y la pasa a la siguiente.",
    minutos: "30–50",
    html: `
      <div class="flow mb-1">
        <div class="flow-node"><strong>Entrada</strong><span>datos o texto</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node"><strong>Pesos</strong><span>importancia de cada señal</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node"><strong>Capas ocultas</strong><span>combinaciones internas</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node fill"><strong>Salida</strong><span>una predicción o probabilidad</span></div>
      </div>
      <div class="grid-2 mt-2">
        <div class="card">
          <h3>Ejemplo</h3>
          <p>Entrada: la frase “El gato duerme en el…”. La red calcula probabilidades para el siguiente token: “sofá”, “tejado”, “árbol”…</p>
        </div>
        <div class="card">
          <h3>Lo importante</h3>
          <p>Los pesos se ajustan durante el entrenamiento. En la inferencia ya están fijos: el modelo solo calcula.</p>
        </div>
      </div>
    `,
    notas: "No entrar en fórmulas. La idea es que comprendan que hay muchos parámetros numéricos ajustados durante el entrenamiento y que la salida es una distribución de probabilidad sobre posibles tokens."
  },
  {
    kicker: "01 · Procesos",
    titulo: "Entrenamiento vs. inferencia",
    minutos: "30–50",
    html: `
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th></th><th>Entrenamiento</th><th>Inferencia</th></tr>
          </thead>
          <tbody>
            <tr><th>¿Qué ocurre?</th><td>El modelo ajusta sus pesos usando grandes volúmenes de datos.</td><td>El modelo usa los pesos ya aprendidos para responder.</td></tr>
            <tr><th>¿Cuándo?</th><td>Antes de usarlo, en un proceso costoso.</td><td>Cada vez que le hacemos una consulta.</td></tr>
            <tr><th>¿Qué necesita?</th><td>Datos, recursos de cómputo y tiempo.</td><td>Contexto, instrucciones y, si aplica, herramientas.</td></tr>
            <tr><th>¿Qué produce?</th><td>Un modelo con parámetros actualizados.</td><td>Una respuesta.</td></tr>
            <tr><th>Analogía</th><td>Estudiar y practicar.</td><td>Rendir el examen.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout mt-1">
        <span class="callout-label">Para el curso</span>
        <p>No entrenamos modelos. Usamos modelos ya entrenados y trabajamos sobre el contexto, las instrucciones y las herramientas.</p>
      </div>
    `,
    notas: "Aclarar que cuando cambiamos el prompt no estamos reentrenando el modelo. Solo cambiamos la entrada. El modelo no aprende de esa conversación salvo que exista un mecanismo externo de memoria o ajuste."
  },
  {
    kicker: "01 · Tokens y contexto",
    titulo: "Tokens: la unidad de trabajo",
    lead: "Un token es un fragmento de texto que el modelo procesa como unidad. No es exactamente una palabra.",
    minutos: "30–50",
    html: `
      <div class="split">
        <div>
          <p><strong>Ejemplo aproximado</strong></p>
          <div class="pill-row mb-1">
            <span class="pill solid">ATLAS</span>
            <span class="pill solid">EDUCACIONAL</span>
            <span class="pill">pro</span>
            <span class="pill">mpt</span>
            <span class="pill">eng</span>
            <span class="pill">ineering</span>
          </div>
          <p class="small">La segmentación real depende del tokenizador de cada modelo. En español, un token puede incluir una palabra, parte de ella o signos.</p>
        </div>
        <div class="callout">
          <span class="callout-label">Ventana de contexto</span>
          <p>Es el máximo de tokens que el modelo puede “ver” a la vez: instrucciones del sistema, conversación, documentos y resultados de herramientas.</p>
          <p class="small">En esta instalación, OpenCode declara límites de contexto y salida para los modelos configurados. No confundir el máximo del modelo con el límite operativo elegido.</p>
        </div>
      </div>
    `,
    notas: "Aclarar que la ventana de contexto no es memoria permanente. Si la conversación crece, OpenCode puede compactar el historial. Los números exactos de configuración se ven en la Clase 3."
  },
  {
    kicker: "01 · Generación",
    titulo: "Cómo se genera una respuesta",
    minutos: "30–50",
    html: `
      <div class="flow stack mb-1">
        <div class="flow-node"><strong>1. Prompt + contexto</strong><span>instrucciones, historia, documentos</span></div>
        <div class="flow-arrow">↓</div>
        <div class="flow-node"><strong>2. Tokenización</strong><span>el texto se convierte en tokens</span></div>
        <div class="flow-arrow">↓</div>
        <div class="flow-node"><strong>3. Modelo</strong><span>calcula probabilidades para el siguiente token</span></div>
        <div class="flow-arrow">↓</div>
        <div class="flow-node"><strong>4. Selección</strong><span>se elige un token según el muestreo</span></div>
        <div class="flow-arrow">↓</div>
        <div class="flow-node fill"><strong>5. Repetición</strong><span>el token elegido se agrega y el proceso continúa</span></div>
      </div>
      <p class="small">La temperatura y otros parámetros de muestreo modifican cuán variada es la elección. No cambian los hechos que el modelo conoce.</p>
    `,
    notas: "Explicar que la respuesta se construye token a token. Por eso el modelo puede ‘corregirse’ o contradecirse. La temperatura no aumenta la verdad: aumenta la variabilidad."
  }
);
