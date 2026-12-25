// Migrado automáticamente desde legacy/clase-1-fundamentos/modulos
// El contenido se conserva íntegro; la capa React agrega metadatos y experiencias.
export default [
  {
    "tipo": "cover",
    "kicker": "Clase 1 · 120 minutos",
    "titulo": "Fundamentos de IA",
    "subtitulo": "De la idea de inteligencia a los modelos de lenguaje: qué son, cómo funcionan y dónde fallan.",
    "meta": "ATLAS EDUCACIONAL · Curso de Inteligencia Artificial",
    "minutos": "Clase 1 de 5",
    "notas": "Abrir la clase presentando el encuadre: curso práctico, sin exigir programación previa. La IA hace el trabajo pesado; el alumno aprende a definir objetivos, dar contexto, configurar agentes y verificar resultados. Todo el material se presenta en modo lectura; no se modifica la configuración global de OpenCode."
  },
  {
    "kicker": "00 · Apertura",
    "titulo": "Objetivos de aprendizaje",
    "lead": "Al terminar la clase vas a poder:",
    "minutos": "00–10",
    "html": "\n      <div class=\"grid-4\">\n        <div class=\"card\">\n          <div class=\"card-number\">01</div>\n          <h3>Ubicar la IA</h3>\n          <p>Distinguir inteligencia artificial, machine learning, deep learning y modelos de lenguaje.</p>\n        </div>\n        <div class=\"card\">\n          <div class=\"card-number\">02</div>\n          <h3>Explicar un LLM</h3>\n          <p>Describir qué es un token, qué es la ventana de contexto y cómo se genera una respuesta.</p>\n        </div>\n        <div class=\"card\">\n          <div class=\"card-number\">03</div>\n          <h3>Diferenciar procesos</h3>\n          <p>Separar entrenamiento de inferencia y modelos locales de modelos en la nube.</p>\n        </div>\n        <div class=\"card\">\n          <div class=\"card-number\">04</div>\n          <h3>Detectar límites</h3>\n          <p>Reconocer alucinaciones, sesgos y respuestas que necesitan verificación.</p>\n        </div>\n      </div>\n    ",
    "notas": "Leer los objetivos en voz alta y vincular cada uno con las actividades de la clase. Aclarar que no se espera que programen: se espera que comprendan conceptos y los puedan aplicar con herramientas."
  },
  {
    "kicker": "00 · Apertura",
    "titulo": "Mapa de los 120 minutos",
    "lead": "Ocho bloques con una lógica: comprender, comparar, ver y practicar.",
    "minutos": "00–10",
    "html": "\n      <div class=\"timeline two-col\">\n        <div class=\"timeline-item\"><span class=\"year\">00–10</span><p>Apertura, objetivos y diagnóstico inicial.</p></div>\n        <div class=\"timeline-item\"><span class=\"year\">10–30</span><p>Historia y evolución. IA, ML y DL.</p></div>\n        <div class=\"timeline-item\"><span class=\"year\">30–50</span><p>Redes neuronales, LLM, tokens y contexto.</p></div>\n        <div class=\"timeline-item\"><span class=\"year\">50–65</span><p>Entrenamiento, inferencia, local y nube.</p></div>\n        <div class=\"timeline-item\"><span class=\"year\">65–80</span><p>Limitaciones y alucinaciones.</p></div>\n        <div class=\"timeline-item\"><span class=\"year\">80–100</span><p>Demostración guiada con OpenCode.</p></div>\n        <div class=\"timeline-item\"><span class=\"year\">100–110</span><p>Actividad práctica individual o en parejas.</p></div>\n        <div class=\"timeline-item\"><span class=\"year\">110–120</span><p>Evaluación rápida, resumen y cierre.</p></div>\n      </div>\n    ",
    "notas": "Mostrar que la clase alterna teoría breve con demostración y práctica. Si el grupo se demora en un bloque, recortar ejemplos, no la práctica."
  },
  {
    "kicker": "00 · Diagnóstico",
    "titulo": "Antes de empezar",
    "lead": "Tres preguntas para activar ideas previas. No hay respuestas incorrectas.",
    "minutos": "00–10",
    "html": "\n      <div class=\"grid-3\">\n        <div class=\"card accent\">\n          <h3>Pregunta 1</h3>\n          <p>¿Qué es la inteligencia artificial?</p>\n        </div>\n        <div class=\"card accent\">\n          <h3>Pregunta 2</h3>\n          <p>¿Es lo mismo IA, machine learning y deep learning?</p>\n        </div>\n        <div class=\"card accent\">\n          <h3>Pregunta 3</h3>\n          <p>¿Cómo “sabe” un modelo de lenguaje lo que responde?</p>\n        </div>\n      </div>\n      <div class=\"callout mt-2\">\n        <span class=\"callout-label\">Para conversar</span>\n        <p>Anotá en el pizarrón dos o tres respuestas del grupo. Al final de la clase volvemos a ellas para comparar qué cambió.</p>\n      </div>\n    ",
    "notas": "Recoger respuestas sin corregir en este momento. Registrar en el pizarrón para retomarlas al cierre. Si el grupo es numeroso, pedir que comenten con la persona de al lado durante dos minutos."
  },
  {
    "kicker": "01 · Marco teórico",
    "titulo": "Historia y evolución de la IA",
    "lead": "La inteligencia artificial no empezó con ChatGPT. Es una idea con más de setenta años de preguntas, métodos y cambios de enfoque.",
    "minutos": "10–30",
    "html": "\n      <div class=\"timeline two-col\">\n        <div class=\"timeline-item\"><span class=\"year\">1950</span><p>Alan Turing propone el “juego de la imitación”: ¿puede una máquina conversar de forma indistinguible?</p></div>\n        <div class=\"timeline-item\"><span class=\"year\">1956</span><p>Conferencia de Dartmouth: nace el término “inteligencia artificial”.</p></div>\n        <div class=\"timeline-item\"><span class=\"year\">1980s</span><p>Sistemas expertos: reglas escritas por especialistas para dominios acotados.</p></div>\n        <div class=\"timeline-item\"><span class=\"year\">1990s–2000s</span><p>Machine learning estadístico: los sistemas aprenden patrones a partir de datos.</p></div>\n        <div class=\"timeline-item\"><span class=\"year\">2012</span><p>AlexNet muestra el poder de las redes neuronales profundas con imágenes.</p></div>\n        <div class=\"timeline-item\"><span class=\"year\">2017</span><p>“Attention Is All You Need”: la arquitectura Transformer cambia el procesamiento del lenguaje.</p></div>\n        <div class=\"timeline-item\"><span class=\"year\">2020–2022</span><p>Modelos de lenguaje a gran escala y asistentes conversacionales masivos.</p></div>\n        <div class=\"timeline-item\"><span class=\"year\">2024–hoy</span><p>Expansión de agentes, protocolos de herramientas como MCP y uso profesional de modelos locales.</p></div>\n      </div>\n    ",
    "notas": "No es una clase de historia: la línea de tiempo sirve para mostrar tres giros: del razonamiento simbólico a los datos, de los datos a las redes profundas y de los modelos a los agentes. Preguntar al grupo qué hito reconoce."
  },
  {
    "kicker": "01 · Definiciones",
    "titulo": "IA, Machine Learning y Deep Learning",
    "lead": "Son círculos que se contienen. Deep Learning es una técnica dentro de Machine Learning; LLM es una aplicación de Deep Learning.",
    "minutos": "10–30",
    "html": "\n      <div class=\"split\">\n        <div class=\"layers\">\n          <div class=\"layer ai\">Inteligencia Artificial<span>sistemas que realizan tareas asociadas a la inteligencia</span></div>\n          <div class=\"layer ml\">Machine Learning<span>aprendizaje a partir de datos</span></div>\n          <div class=\"layer dl\">Deep Learning<span>redes neuronales profundas</span></div>\n          <div class=\"layer llm\">LLM<span>modelos de lenguaje grandes</span></div>\n        </div>\n        <div>\n          <div class=\"card mb-1\">\n            <h3>La clave</h3>\n            <p>En programación clásica, una persona escribe reglas. En machine learning, el sistema ajusta parámetros a partir de ejemplos.</p>\n          </div>\n          <div class=\"card\">\n            <h3>Para recordar</h3>\n            <ul class=\"clean\">\n              <li><strong>IA:</strong> el campo más amplio.</li>\n              <li><strong>ML:</strong> una forma de construir IA.</li>\n              <li><strong>DL:</strong> ML con redes de muchas capas.</li>\n              <li><strong>LLM:</strong> modelo profundo entrenado con grandes volúmenes de texto.</li>\n            </ul>\n          </div>\n        </div>\n      </div>\n    ",
    "notas": "Insistir en que todo LLM es deep learning, todo deep learning es machine learning y todo machine learning es IA, pero no al revés. Pedir un ejemplo de IA que no sea LLM (por ejemplo, un sistema de recomendación o un detector de spam)."
  },
  {
    "kicker": "01 · Definiciones",
    "titulo": "Definiciones técnicas mínimas",
    "minutos": "10–30",
    "html": "\n      <div class=\"table-wrap\">\n        <table>\n          <thead>\n            <tr><th>Término</th><th>Definición operativa</th><th>Ejemplo</th></tr>\n          </thead>\n          <tbody>\n            <tr><th>Inteligencia artificial</th><td>Disciplina que construye sistemas para realizar tareas que requieren capacidades asociadas a la inteligencia humana.</td><td>Un asistente que responde preguntas.</td></tr>\n            <tr><th>Machine Learning</th><td>Conjunto de métodos que mejoran su desempeño a partir de datos, sin programar cada caso.</td><td>Clasificar correos como spam o no spam.</td></tr>\n            <tr><th>Deep Learning</th><td>Machine Learning basado en redes neuronales con muchas capas y gran capacidad de representación.</td><td>Reconocer objetos en una imagen.</td></tr>\n            <tr><th>Red neuronal</th><td>Modelo matemático inspirado en conexiones entre neuronas: recibe entradas, las pondera y produce salidas.</td><td>Predecir una probabilidad a partir de datos.</td></tr>\n            <tr><th>LLM</th><td>Modelo de lenguaje grande entrenado para predecir y generar texto.</td><td>Responder una consigna o resumir un documento.</td></tr>\n          </tbody>\n        </table>\n      </div>\n    ",
    "notas": "Leer solo la primera columna y pedir al grupo que explique con sus palabras antes de mostrar la definición. Aclarar que las definiciones son operativas, no filosóficas."
  },
  {
    "kicker": "01 · Modelos de lenguaje",
    "titulo": "¿Qué es un LLM?",
    "lead": "Un LLM es un modelo entrenado para predecir el siguiente token de una secuencia. No es una base de datos ni un buscador.",
    "minutos": "10–30",
    "html": "\n      <div class=\"split\">\n        <div>\n          <div class=\"card mb-1\">\n            <h3>Lo que sí hace</h3>\n            <ul class=\"clean\">\n              <li>Genera texto plausible a partir de un contexto.</li>\n              <li>Resume, transforma, clasifica y responde consignas.</li>\n              <li>Puede usar herramientas si el sistema lo permite.</li>\n            </ul>\n          </div>\n          <div class=\"card\">\n            <h3>Lo que no hace por sí solo</h3>\n            <ul class=\"clean\">\n              <li>No “recuerda” hechos fuera de su contexto actual.</li>\n              <li>No garantiza verdad.</li>\n              <li>No consulta una base de datos salvo que se conecte una herramienta.</li>\n            </ul>\n          </div>\n        </div>\n        <div class=\"callout\">\n          <span class=\"callout-label\">Idea central</span>\n          <p class=\"quote\">Un LLM no busca la respuesta correcta: genera la continuación más probable del contexto que recibe.</p>\n        </div>\n      </div>\n    ",
    "notas": "Usar la analogía del autocompletar: el modelo no tiene una tabla de verdades; estima qué token sigue según el contexto. Esto explica tanto su utilidad como sus alucinaciones. No confundir con búsqueda en internet."
  },
  {
    "kicker": "01 · Redes neuronales",
    "titulo": "Una red neuronal en simple",
    "lead": "Pensala como una fábrica de números: cada capa transforma la entrada y la pasa a la siguiente.",
    "minutos": "30–50",
    "html": "\n      <div class=\"flow mb-1\">\n        <div class=\"flow-node\"><strong>Entrada</strong><span>datos o texto</span></div>\n        <div class=\"flow-arrow\">→</div>\n        <div class=\"flow-node\"><strong>Pesos</strong><span>importancia de cada señal</span></div>\n        <div class=\"flow-arrow\">→</div>\n        <div class=\"flow-node\"><strong>Capas ocultas</strong><span>combinaciones internas</span></div>\n        <div class=\"flow-arrow\">→</div>\n        <div class=\"flow-node fill\"><strong>Salida</strong><span>una predicción o probabilidad</span></div>\n      </div>\n      <div class=\"grid-2 mt-2\">\n        <div class=\"card\">\n          <h3>Ejemplo</h3>\n          <p>Entrada: la frase “El gato duerme en el…”. La red calcula probabilidades para el siguiente token: “sofá”, “tejado”, “árbol”…</p>\n        </div>\n        <div class=\"card\">\n          <h3>Lo importante</h3>\n          <p>Los pesos se ajustan durante el entrenamiento. En la inferencia ya están fijos: el modelo solo calcula.</p>\n        </div>\n      </div>\n    ",
    "notas": "No entrar en fórmulas. La idea es que comprendan que hay muchos parámetros numéricos ajustados durante el entrenamiento y que la salida es una distribución de probabilidad sobre posibles tokens."
  },
  {
    "kicker": "01 · Procesos",
    "titulo": "Entrenamiento vs. inferencia",
    "minutos": "30–50",
    "html": "\n      <div class=\"table-wrap\">\n        <table>\n          <thead>\n            <tr><th></th><th>Entrenamiento</th><th>Inferencia</th></tr>\n          </thead>\n          <tbody>\n            <tr><th>¿Qué ocurre?</th><td>El modelo ajusta sus pesos usando grandes volúmenes de datos.</td><td>El modelo usa los pesos ya aprendidos para responder.</td></tr>\n            <tr><th>¿Cuándo?</th><td>Antes de usarlo, en un proceso costoso.</td><td>Cada vez que le hacemos una consulta.</td></tr>\n            <tr><th>¿Qué necesita?</th><td>Datos, recursos de cómputo y tiempo.</td><td>Contexto, instrucciones y, si aplica, herramientas.</td></tr>\n            <tr><th>¿Qué produce?</th><td>Un modelo con parámetros actualizados.</td><td>Una respuesta.</td></tr>\n            <tr><th>Analogía</th><td>Estudiar y practicar.</td><td>Rendir el examen.</td></tr>\n          </tbody>\n        </table>\n      </div>\n      <div class=\"callout mt-1\">\n        <span class=\"callout-label\">Para el curso</span>\n        <p>No entrenamos modelos. Usamos modelos ya entrenados y trabajamos sobre el contexto, las instrucciones y las herramientas.</p>\n      </div>\n    ",
    "notas": "Aclarar que cuando cambiamos el prompt no estamos reentrenando el modelo. Solo cambiamos la entrada. El modelo no aprende de esa conversación salvo que exista un mecanismo externo de memoria o ajuste."
  },
  {
    "kicker": "01 · Tokens y contexto",
    "titulo": "Tokens: la unidad de trabajo",
    "lead": "Un token es un fragmento de texto que el modelo procesa como unidad. No es exactamente una palabra.",
    "minutos": "30–50",
    "html": "\n      <div class=\"split\">\n        <div>\n          <p><strong>Ejemplo aproximado</strong></p>\n          <div class=\"pill-row mb-1\">\n            <span class=\"pill solid\">ATLAS</span>\n            <span class=\"pill solid\">EDUCACIONAL</span>\n            <span class=\"pill\">pro</span>\n            <span class=\"pill\">mpt</span>\n            <span class=\"pill\">eng</span>\n            <span class=\"pill\">ineering</span>\n          </div>\n          <p class=\"small\">La segmentación real depende del tokenizador de cada modelo. En español, un token puede incluir una palabra, parte de ella o signos.</p>\n        </div>\n        <div class=\"callout\">\n          <span class=\"callout-label\">Ventana de contexto</span>\n          <p>Es el máximo de tokens que el modelo puede “ver” a la vez: instrucciones del sistema, conversación, documentos y resultados de herramientas.</p>\n          <p class=\"small\">En esta instalación, OpenCode declara límites de contexto y salida para los modelos configurados. No confundir el máximo del modelo con el límite operativo elegido.</p>\n        </div>\n      </div>\n    ",
    "notas": "Aclarar que la ventana de contexto no es memoria permanente. Si la conversación crece, OpenCode puede compactar el historial. Los números exactos de configuración se ven en la Clase 3."
  },
  {
    "kicker": "01 · Generación",
    "titulo": "Cómo se genera una respuesta",
    "minutos": "30–50",
    "html": "\n      <div class=\"flow stack mb-1\">\n        <div class=\"flow-node\"><strong>1. Prompt + contexto</strong><span>instrucciones, historia, documentos</span></div>\n        <div class=\"flow-arrow\">↓</div>\n        <div class=\"flow-node\"><strong>2. Tokenización</strong><span>el texto se convierte en tokens</span></div>\n        <div class=\"flow-arrow\">↓</div>\n        <div class=\"flow-node\"><strong>3. Modelo</strong><span>calcula probabilidades para el siguiente token</span></div>\n        <div class=\"flow-arrow\">↓</div>\n        <div class=\"flow-node\"><strong>4. Selección</strong><span>se elige un token según el muestreo</span></div>\n        <div class=\"flow-arrow\">↓</div>\n        <div class=\"flow-node fill\"><strong>5. Repetición</strong><span>el token elegido se agrega y el proceso continúa</span></div>\n      </div>\n      <p class=\"small\">La temperatura y otros parámetros de muestreo modifican cuán variada es la elección. No cambian los hechos que el modelo conoce.</p>\n    ",
    "notas": "Explicar que la respuesta se construye token a token. Por eso el modelo puede ‘corregirse’ o contradecirse. La temperatura no aumenta la verdad: aumenta la variabilidad."
  },
  {
    "kicker": "02 · Entorno",
    "titulo": "Modelos locales vs. modelos en la nube",
    "minutos": "50–65",
    "html": "\n      <div class=\"table-wrap\">\n        <table>\n          <thead>\n            <tr><th>Criterio</th><th>Local (Ollama, por ejemplo)</th><th>Nube (proveedor remoto)</th></tr>\n          </thead>\n          <tbody>\n            <tr><th>Dónde corre</th><td>En este equipo o en una máquina de la red.</td><td>En servidores del proveedor.</td></tr>\n            <tr><th>Privacidad</th><td>Los datos no salen del equipo, salvo que se compartan.</td><td>Los datos se envían a un servicio externo.</td></tr>\n            <tr><th>Costo</th><td>Hardware, energía y mantenimiento.</td><td>Consumo por uso o suscripción.</td></tr>\n            <tr><th>Capacidad</th><td>Limitada por VRAM, RAM y modelo elegido.</td><td>Modelos más grandes y actualizados.</td></tr>\n            <tr><th>Conectividad</th><td>Puede funcionar sin internet.</td><td>Requiere conexión y disponibilidad del servicio.</td></tr>\n            <tr><th>Latencia</th><td>Depende de la GPU y del tamaño del modelo.</td><td>Depende de la red y del proveedor.</td></tr>\n          </tbody>\n        </table>\n      </div>\n    ",
    "notas": "Vincular con la decisión de arquitectura del proyecto: Manager en un modelo cloud configurado en OpenCode y especialistas en un modelo local de 9B. No presentar local como siempre mejor: es una decisión de recursos, privacidad y capacidad."
  },
  {
    "kicker": "02 · Entorno verificado",
    "titulo": "Lo que hay en este equipo",
    "lead": "Datos comprobados en la instalación real, sin descargar ni instalar nada.",
    "minutos": "50–65",
    "html": "\n      <div class=\"grid-3\">\n        <div class=\"card\">\n          <div class=\"card-number\">01</div>\n          <h3>OpenCode</h3>\n          <p><strong>v2.4.5</strong> · cliente de agentes con configuración global en <code>~/.config/opencode</code>.</p>\n        </div>\n        <div class=\"card\">\n          <div class=\"card-number\">02</div>\n          <h3>Ollama</h3>\n          <p><strong>0.34.2</strong> · proveedor local en <code>http://localhost:11434/v1</code>.</p>\n        </div>\n        <div class=\"card\">\n          <div class=\"card-number\">03</div>\n          <h3>GPU</h3>\n          <p>AMD Radeon RX 6700 XT · <strong>12.272 MiB</strong> de VRAM verificados. CPU de 8 hilos y 15 GiB de RAM.</p>\n        </div>\n      </div>\n      <div class=\"table-wrap mt-2\">\n        <table>\n          <thead><tr><th>Modelo local</th><th>Tamaño</th><th>Herramientas según configuración actual</th></tr></thead>\n          <tbody>\n            <tr><th><code>qwen3.5:9b</code></th><td>9B · 6.6 GB</td><td>Sí · asignado a los siete especialistas</td></tr>\n            <tr><th><code>llama3.1:latest</code></th><td>8B · 4.9 GB</td><td>Sí · disponible, sin asignación actual</td></tr>\n            <tr><th><code>qwen2.5-coder:latest</code></th><td>7.6B · 4.7 GB</td><td>No · marcado como solo chat en la configuración</td></tr>\n          </tbody>\n        </table>\n      </div>\n    ",
    "notas": "Aclarar que qwen2.5-coder:14b fue retirado del inventario y de la configuración actual. En la Clase 3 se estudia el caso completo. No entrar en detalles de cuantización salvo que pregunten."
  },
  {
    "kicker": "02 · Límites",
    "titulo": "Limitaciones y alucinaciones",
    "lead": "Un modelo puede sonar seguro y estar equivocado. La verificación forma parte del trabajo.",
    "minutos": "65–80",
    "html": "\n      <div class=\"grid-4\">\n        <div class=\"card\">\n          <h3>Alucinación</h3>\n          <p>Afirma algo falso o inventa una fuente, una ruta o una cita con apariencia convincente.</p>\n        </div>\n        <div class=\"card\">\n          <h3>Desactualización</h3>\n          <p>Su conocimiento tiene una fecha de corte. Sin herramientas, no sabe qué pasó después.</p>\n        </div>\n        <div class=\"card\">\n          <h3>Contexto limitado</h3>\n          <p>Si la información no cabe o se pierde en la compactación, el modelo puede omitirla.</p>\n        </div>\n        <div class=\"card\">\n          <h3>Sesgo y estilo</h3>\n          <p>Reproduce patrones de sus datos y puede responder de forma genérica o complaciente.</p>\n        </div>\n      </div>\n      <div class=\"callout mt-2\">\n        <span class=\"callout-label\">Regla de trabajo</span>\n        <p><strong>No aceptes una afirmación por su tono.</strong> Pedí evidencia, verificá con archivos o documentación y distinguí hecho comprobado, hipótesis y dato no verificado.</p>\n      </div>\n    ",
    "notas": "Preguntar si alguien vio una alucinación concreta. Explicar que en este curso la respuesta del modelo no es la verdad final: el valor está en el proceso de contraste con evidencia."
  },
  {
    "kicker": "03 · Demostración",
    "titulo": "OpenCode en acción",
    "lead": "Solo lectura: preguntar, pedir explicación y contrastar. No se modifican archivos.",
    "minutos": "80–100",
    "html": "\n      <div class=\"split\">\n        <div>\n          <div class=\"terminal\">opencode --version\n\nopencode run \"Explicá en 5 líneas qué es un token y dá un ejemplo en español.\"\n\nopencode run \"Enumerá 3 límites de los LLM y pedí una fuente para cada uno.\"</div>\n          <p class=\"small mt-1\">Los comandos son ejemplos de demostración. El docente decide cuáles ejecuta según el tiempo y el grupo.</p>\n        </div>\n        <div class=\"card\">\n          <h3>Qué mirar</h3>\n          <ul class=\"clean\">\n            <li>¿La explicación es clara y correcta?</li>\n            <li>¿Inventa fuentes o datos?</li>\n            <li>¿Distingue hecho de opinión?</li>\n            <li>¿Qué pasa si pedimos que cite un archivo real?</li>\n          </ul>\n        </div>\n      </div>\n    ",
    "notas": "Antes de ejecutar, advertir que se trabaja en modo consulta y que no se deben pedir cambios de archivos. Si OpenCode no está disponible en el equipo del docente, usar la captura o el ejemplo escrito y verificar con la documentación."
  },
  {
    "kicker": "04 · Actividad práctica",
    "titulo": "Detectar una respuesta dudosa",
    "minutos": "100–110",
    "html": "\n      <div class=\"activity\">\n        <span class=\"time\">10 minutos · en parejas</span>\n        <ol class=\"steps\">\n          <li>Pedile a OpenCode o al docente una explicación breve sobre “cómo funciona un LLM”.</li>\n          <li>Marcá en la respuesta: una afirmación que puedas comprobar, una que no y una que parezca inventada.</li>\n          <li>Buscá una fuente oficial o un archivo local que confirme o refute la primera afirmación.</li>\n          <li>Completá la tabla y compartí una conclusión con el grupo.</li>\n        </ol>\n      </div>\n      <div class=\"table-wrap mt-1\">\n        <table>\n          <thead><tr><th>Afirmación</th><th>¿Cómo la verifico?</th><th>Resultado</th></tr></thead>\n          <tbody>\n            <tr><td>…</td><td>Documentación oficial / archivo local</td><td>Comprobada / dudosa / refutada</td></tr>\n          </tbody>\n        </table>\n      </div>\n    ",
    "notas": "Recorrer los grupos y pedir que nombren una fuente concreta, no una impresión. Cerrar con la idea de que toda afirmación técnica debe poder rastrearse."
  },
  {
    "kicker": "05 · Evaluación",
    "titulo": "Evaluación rápida de la clase 1",
    "minutos": "110–120",
    "html": "\n      <ol class=\"question-list\">\n        <li>¿Cuál es la diferencia entre IA, Machine Learning y Deep Learning?</li>\n        <li>¿Qué es un token y por qué importa la ventana de contexto?</li>\n        <li>¿Qué cambia entre entrenamiento e inferencia?</li>\n        <li>Mencioná dos ventajas y dos límites de un modelo local.</li>\n        <li>¿Qué es una alucinación y cómo la detectarías en un caso concreto?</li>\n      </ol>\n    ",
    "notas": "Respuestas orientativas: 1) relación de inclusión, con DL como técnica de ML y ML como subcampo de IA; 2) unidad de texto procesada, límite de información visible; 3) entrenamiento ajusta pesos, inferencia usa pesos fijos; 4) privacidad y funcionamiento sin internet frente a capacidad limitada y necesidad de hardware; 5) afirmación falsa presentada con seguridad; se detecta contrastando con fuentes o archivos."
  },
  {
    "kicker": "05 · Cierre",
    "titulo": "Resumen de la clase 1",
    "minutos": "110–120",
    "html": "\n      <div class=\"grid-2\">\n        <div class=\"card accent\">\n          <h3>Cuatro ideas para llevar</h3>\n          <ul class=\"clean\">\n            <li>La IA es el campo; ML y DL son formas de construirla; LLM es un tipo de modelo profundo.</li>\n            <li>Un LLM predice el siguiente token a partir de su contexto.</li>\n            <li>Entrenar cambia pesos; inferir solo usa el modelo.</li>\n            <li>El resultado siempre debe verificarse con evidencia.</li>\n          </ul>\n        </div>\n        <div class=\"card\">\n          <h3>Próxima clase</h3>\n          <p><strong>Prompt Engineering:</strong> cómo pasar de una petición vaga a una instrucción clara, verificable y reproducible.</p>\n          <p class=\"small mt-1\">Traer una pregunta o tarea para convertir en prompt.</p>\n        </div>\n      </div>\n    ",
    "notas": "Retomar las respuestas iniciales del pizarrón y comparar con lo aprendido. Cerrar con la promesa de la Clase 2."
  },
  {
    "kicker": "Bibliografía",
    "titulo": "Fuentes y lecturas recomendadas",
    "minutos": "Cierre",
    "html": "\n      <div class=\"grid-2\">\n        <div class=\"card\">\n          <h3>Documentación y herramientas</h3>\n          <ul class=\"clean\">\n            <li><a href=\"https://opencode.ai/docs/\" target=\"_blank\" rel=\"noreferrer\">OpenCode · Documentación oficial</a></li>\n            <li><a href=\"https://docs.ollama.com/\" target=\"_blank\" rel=\"noreferrer\">Ollama · Documentación oficial</a></li>\n            <li><a href=\"https://modelcontextprotocol.io/\" target=\"_blank\" rel=\"noreferrer\">Model Context Protocol · Sitio oficial</a></li>\n          </ul>\n        </div>\n        <div class=\"card\">\n          <h3>Lecturas fundamentales</h3>\n          <ul class=\"clean\">\n            <li>Vaswani et al. (2017). <em>Attention Is All You Need</em>.</li>\n            <li>Brown et al. (2020). <em>Language Models are Few-Shot Learners</em>.</li>\n            <li>Ouyang et al. (2022). <em>Training language models to follow instructions with human feedback</em>.</li>\n          </ul>\n        </div>\n      </div>\n      <p class=\"small mt-1\">Las referencias y enlaces se amplían en el archivo <code>bibliografia.md</code> del curso.</p>\n    ",
    "notas": "Indicar que la bibliografía completa y los enlaces verificados están en el material del curso. No es necesario leer los papers para la clase; son referencia para profundizar."
  }
];
