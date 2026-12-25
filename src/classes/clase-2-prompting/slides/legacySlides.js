// Migrado automáticamente desde legacy/clase-2-prompt-engineering/modulos
// El contenido se conserva íntegro; la capa React agrega metadatos y experiencias.
export default [
  {
    "tipo": "cover",
    "kicker": "Clase 2 · 120 minutos",
    "titulo": "Prompt Engineering",
    "subtitulo": "Cómo convertir una intención en instrucciones claras, verificables y reproducibles.",
    "meta": "ATLAS EDUCACIONAL · Curso de Inteligencia Artificial",
    "minutos": "Clase 2 de 5",
    "notas": "Abrir con una pregunta: ¿por qué dos personas obtienen respuestas distintas del mismo modelo? La respuesta está, en gran parte, en el prompt, el contexto y la verificación."
  },
  {
    "kicker": "00 · Apertura",
    "titulo": "Objetivos de aprendizaje",
    "lead": "Al terminar la clase vas a poder:",
    "minutos": "00–10",
    "html": "\n      <div class=\"grid-4\">\n        <div class=\"card\">\n          <div class=\"card-number\">01</div>\n          <h3>Estructurar</h3>\n          <p>Armar un prompt con rol, objetivo, contexto, restricciones, formato y criterio de éxito.</p>\n        </div>\n        <div class=\"card\">\n          <div class=\"card-number\">02</div>\n          <h3>Elegir técnica</h3>\n          <p>Decidir cuándo usar ejemplos, descomposición, delimitadores o salida estructurada.</p>\n        </div>\n        <div class=\"card\">\n          <div class=\"card-number\">03</div>\n          <h3>Diferenciar fuentes</h3>\n          <p>Distinguir contexto, RAG, herramientas y MCP.</p>\n        </div>\n        <div class=\"card\">\n          <div class=\"card-number\">04</div>\n          <h3>Evaluar</h3>\n          <p>Revisar una respuesta con rúbrica y detectar afirmaciones sin evidencia.</p>\n        </div>\n      </div>\n    ",
    "notas": "Vincular cada objetivo con la práctica final: cada alumno va a reescribir un prompt y evaluar la respuesta con una rúbrica."
  },
  {
    "kicker": "00 · Puente",
    "titulo": "De la clase 1 a la clase 2",
    "lead": "Si un LLM genera la continuación más probable de su contexto, entonces el contexto y las instrucciones son parte del resultado.",
    "minutos": "00–10",
    "html": "\n      <div class=\"grid-3\">\n        <div class=\"card\">\n          <h3>Lo que vimos</h3>\n          <p>El modelo predice tokens a partir de lo que ve. No adivina la intención completa si no está escrita.</p>\n        </div>\n        <div class=\"card\">\n          <h3>Lo que cambia</h3>\n          <p>Un prompt estructurado reduce la ambigüedad y hace que la respuesta sea verificable.</p>\n        </div>\n        <div class=\"card accent\">\n          <h3>La regla</h3>\n          <p>Si el pedido es ambiguo, la respuesta también lo será. La precisión empieza en la consigna.</p>\n        </div>\n      </div>\n    ",
    "notas": "Preguntar: ¿qué le faltó al pedido ‘explicame IA’ para ser un buen prompt?Anotar respuestas y usarlas como insumo para la siguiente diapositiva."
  },
  {
    "kicker": "01 · Anatomía",
    "titulo": "Las seis partes de un prompt",
    "lead": "No todas son obligatorias, pero las tareas importantes mejoran cuando están explícitas.",
    "minutos": "10–30",
    "html": "\n      <div class=\"grid-3\">\n        <div class=\"card\"><div class=\"card-number\">01</div><h3>Rol</h3><p>¿Desde qué perspectiva responde? <em>Ej.: auditor técnico, docente, analista.</em></p></div>\n        <div class=\"card\"><div class=\"card-number\">02</div><h3>Objetivo</h3><p>¿Qué resultado concreto se busca? <em>Ej.: comparar dos opciones y justificar.</em></p></div>\n        <div class=\"card\"><div class=\"card-number\">03</div><h3>Contexto</h3><p>¿Qué información necesita? <em>Ej.: público, proyecto, restricciones.</em></p></div>\n        <div class=\"card\"><div class=\"card-number\">04</div><h3>Instrucciones</h3><p>¿Qué pasos o formato debe seguir? <em>Ej.: listar primero, luego recomendar.</em></p></div>\n        <div class=\"card\"><div class=\"card-number\">05</div><h3>Restricciones</h3><p>¿Qué no debe hacer? <em>Ej.: no inventar fuentes, no modificar archivos.</em></p></div>\n        <div class=\"card\"><div class=\"card-number\">06</div><h3>Criterio de éxito</h3><p>¿Cómo sabemos que está bien? <em>Ej.: cada afirmación con evidencia.</em></p></div>\n      </div>\n    ",
    "notas": "Explicar que el orden importa menos que la claridad. Recomendar separar secciones con títulos o delimitadores. No hace falta usar los seis siempre; en una pregunta simple alcanza con objetivo y formato."
  },
  {
    "kicker": "01 · Comparación",
    "titulo": "Prompt vago vs. prompt estructurado",
    "minutos": "10–30",
    "html": "\n      <div class=\"split-even\">\n        <div class=\"card\" style=\"border-top-color:#8a1c1c\">\n          <h3>Vago</h3>\n          <div class=\"code-block\">Explicame RAG.</div>\n          <ul class=\"clean mt-1\">\n            <li>No define destinatario.</li>\n            <li>No define extensión ni formato.</li>\n            <li>No pide ejemplo ni verificación.</li>\n          </ul>\n        </div>\n        <div class=\"card\">\n          <h3>Estructurado</h3>\n          <div class=\"code-block\">Actuá como docente de un curso introductorio de IA.\nExplicá RAG para estudiantes sin programación.\nUsá 3 partes: qué es, cómo funciona, cuándo conviene.\nIncluí un ejemplo concreto y una advertencia sobre límites.\nMáximo 180 palabras. No inventes fuentes.</div>\n          <ul class=\"clean mt-1\">\n            <li>Rol, objetivo, público y formato.</li>\n            <li>Estructura y límite de extensión.</li>\n            <li>Restricción de veracidad.</li>\n          </ul>\n        </div>\n      </div>\n    ",
    "notas": "Proyectar solo la columna izquierda primero y pedir al grupo que la mejore. Después mostrar la columna derecha y comparar. Señalar que el prompt estructurado no garantiza verdad, pero hace más fácil detectar si la respuesta cumple."
  },
  {
    "kicker": "02 · Técnicas",
    "titulo": "Cinco recursos que ordenan el trabajo",
    "lead": "No son recetas mágicas: son formas de reducir ambigüedad y hacer visible el razonamiento del pedido.",
    "minutos": "30–50",
    "html": "\n      <div class=\"grid-2\">\n        <div class=\"card\"><h3>Zero-shot</h3><p>Se pide la tarea sin ejemplos. Sirve para tareas simples y bien definidas.</p></div>\n        <div class=\"card\"><h3>Few-shot</h3><p>Se incluyen uno o dos ejemplos de entrada y salida deseada. Útil para formato o estilo.</p></div>\n        <div class=\"card\"><h3>Descomposición</h3><p>Se divide una tarea grande en pasos verificables. Reduce omisiones y facilita la revisión.</p></div>\n        <div class=\"card\"><h3>Delimitadores</h3><p>Se separan instrucciones, contexto y datos con etiquetas claras: <code>OBJETIVO</code>, <code>CONTEXTO</code>, <code>FORMATO</code>.</p></div>\n        <div class=\"card\"><h3>Salida estructurada</h3><p>Se pide una tabla, lista numerada o campos fijos. Hace comparable y comprobable la respuesta.</p></div>\n        <div class=\"card accent\"><h3>Autoevaluación</h3><p>Se pide que revise su respuesta contra una lista de criterios antes de entregarla.</p></div>\n      </div>\n    ",
    "notas": "Advertir que el autochequeo no garantiza verdad: es un control adicional. Si el modelo no tiene información, pedirle que diga ‘no verificable’ en lugar de completar."
  },
  {
    "kicker": "02 · Técnicas",
    "titulo": "¿Cuándo usar cada recurso?",
    "minutos": "30–50",
    "html": "\n      <div class=\"table-wrap\">\n        <table>\n          <thead><tr><th>Situación</th><th>Recurso recomendado</th><th>Por qué</th></tr></thead>\n          <tbody>\n            <tr><th>La tarea es simple y clara</th><td>Zero-shot bien redactado</td><td>No agrega ruido innecesario.</td></tr>\n            <tr><th>Necesitás un formato exacto</th><td>Few-shot + salida estructurada</td><td>Los ejemplos muestran el patrón esperado.</td></tr>\n            <tr><th>La tarea tiene muchas partes</th><td>Descomposición en pasos</td><td>Permite revisar cada parte por separado.</td></tr>\n            <tr><th>Hay mucho material de apoyo</th><td>Delimitadores + resumen previo</td><td>Evita confundir instrucciones con datos.</td></tr>\n            <tr><th>No podés comprobar la respuesta</th><td>Pedir supuestos, dudas y falta de evidencia</td><td>Hace explícitos los límites.</td></tr>\n          </tbody>\n        </table>\n      </div>\n      <div class=\"callout mt-1\">\n        <span class=\"callout-label\">Criterio práctico</span>\n        <p>Usá la técnica mínima que haga falta. Un prompt largo y decorado no reemplaza un objetivo claro.</p>\n      </div>\n    ",
    "notas": "Preguntar al grupo por una tarea cotidiana y elegir entre todos la técnica. Mostrar que no hay que usar todas a la vez."
  },
  {
    "kicker": "02 · Plantilla",
    "titulo": "Plantilla base reutilizable",
    "minutos": "30–50",
    "html": "\n      <div class=\"code-block\">ROL: [quién responde]\nOBJETIVO: [resultado verificable]\nCONTEXTO: [datos, público, proyecto, límites]\nINSTRUCCIONES:\n1. [primer paso]\n2. [segundo paso]\nFORMATO: [tabla / lista / secciones / extensión]\nRESTRICCIONES: [lo que no debe hacer; evidencia obligatoria]\nCRITERIO DE ÉXITO: [cómo se evalúa la respuesta]</div>\n      <div class=\"grid-3 mt-1\">\n        <div class=\"card\"><h3>Antes de enviar</h3><p>¿Se entiende el objetivo sin leer el resto?</p></div>\n        <div class=\"card\"><h3>Durante</h3><p>¿El modelo tiene el contexto necesario o debe decirlo si falta?</p></div>\n        <div class=\"card\"><h3>Después</h3><p>¿La respuesta cumple el formato y se puede verificar?</p></div>\n      </div>\n    ",
    "notas": "Esta plantilla es la base para la práctica y para los prompts de agentes de la Clase 3 y 4. Pedir a los alumnos que la copien en su cuaderno o archivo."
  },
  {
    "kicker": "02 · Errores frecuentes",
    "titulo": "Qué evitar",
    "minutos": "30–50",
    "html": "\n      <div class=\"grid-2\">\n        <div class=\"card\">\n          <h3>Errores del pedido</h3>\n          <ul class=\"clean\">\n            <li>Pedir “algo bueno” sin definir qué es bueno.</li>\n            <li>Mezclar instrucciones con datos sin separarlos.</li>\n            <li>Contradecirse: “respondé breve” y “explicá todo”.</li>\n            <li>No indicar el formato de salida.</li>\n          </ul>\n        </div>\n        <div class=\"card\">\n          <h3>Errores de verificación</h3>\n          <ul class=\"clean\">\n            <li>Creer que una respuesta extensa es más correcta.</li>\n            <li>No pedir fuentes ni distinguir lo no verificado.</li>\n            <li>Copiar sin revisar una tabla o un nombre de archivo.</li>\n            <li>Asumir que el modelo leyó un archivo que nunca recibió.</li>\n          </ul>\n        </div>\n      </div>\n    ",
    "notas": "Preguntar por experiencias con respuestas confiadas pero erróneas. Enlazar con la regla de oro del curso: sin evidencia, no se afirma."
  },
  {
    "kicker": "03 · Fuentes externas",
    "titulo": "RAG: recuperar antes de generar",
    "lead": "RAG (Retrieval-Augmented Generation) busca información en una fuente y se la entrega al modelo como contexto para que responda.",
    "minutos": "50–65",
    "html": "\n      <div class=\"flow mb-1\">\n        <div class=\"flow-node\"><strong>Consulta</strong><span>pregunta del usuario</span></div>\n        <div class=\"flow-arrow\">→</div>\n        <div class=\"flow-node\"><strong>Recuperador</strong><span>busca fragmentos relevantes</span></div>\n        <div class=\"flow-arrow\">→</div>\n        <div class=\"flow-node\"><strong>Contexto</strong><span>fragmentos + pregunta</span></div>\n        <div class=\"flow-arrow\">→</div>\n        <div class=\"flow-node fill\"><strong>Generador</strong><span>responde con esa evidencia</span></div>\n      </div>\n      <div class=\"grid-2 mt-2\">\n        <div class=\"card\">\n          <h3>Qué resuelve</h3>\n          <p>Permite responder con información que el modelo no vio durante su entrenamiento o que está en documentos privados.</p>\n        </div>\n        <div class=\"card\">\n          <h3>Qué no resuelve</h3>\n          <p>Si la búsqueda trae fragmentos irrelevantes o desactualizados, la respuesta también puede fallar. RAG no elimina la necesidad de verificar.</p>\n        </div>\n      </div>\n    ",
    "notas": "Aclarar que RAG no es sinónimo de memoria del modelo. Es una arquitectura: primero recuperar, luego generar. En el curso no se implementa un vector store; se explica el concepto y se contrasta con herramientas y MCP."
  },
  {
    "kicker": "03 · Diferencias",
    "titulo": "Contexto, RAG y herramientas",
    "minutos": "50–65",
    "html": "\n      <div class=\"table-wrap\">\n        <table>\n          <thead><tr><th>Mecanismo</th><th>Qué hace</th><th>Ejemplo</th><th>Límite principal</th></tr></thead>\n          <tbody>\n            <tr><th>Contexto</th><td>Información incluida directamente en el prompt.</td><td>Pegar un fragmento de un documento.</td><td>Ocupa ventana de contexto; puede quedar desactualizado.</td></tr>\n            <tr><th>RAG</th><td>Recupera fragmentos de una fuente y los agrega al contexto.</td><td>Buscar en una base de manuales.</td><td>Depende de la calidad de la búsqueda y de los documentos.</td></tr>\n            <tr><th>Herramienta</th><td>El modelo invoca una función o sistema externo.</td><td>Leer un archivo, consultar una API, ejecutar una búsqueda.</td><td>Requiere permisos, conexión y control de errores.</td></tr>\n            <tr><th>MCP</th><td>Protocolo estándar para exponer herramientas y datos a clientes de IA.</td><td>Context7 para consultar documentación oficial.</td><td>Depende del servidor MCP y de su disponibilidad.</td></tr>\n          </tbody>\n        </table>\n      </div>\n    ",
    "notas": "Insistir en que son mecanismos complementarios. Un agente puede usar contexto, RAG y herramientas en la misma tarea. Lo importante es saber qué información vio el modelo y con qué evidencia respondió."
  },
  {
    "kicker": "03 · MCP",
    "titulo": "Model Context Protocol",
    "lead": "MCP define cómo una aplicación de IA se conecta con servidores que ofrecen herramientas, recursos y prompts.",
    "minutos": "50–65",
    "html": "\n      <div class=\"flow mb-1\">\n        <div class=\"flow-node\"><strong>Cliente de IA</strong><span>OpenCode</span></div>\n        <div class=\"flow-arrow\">⇄</div>\n        <div class=\"flow-node\"><strong>Servidor MCP</strong><span>expone capacidades</span></div>\n        <div class=\"flow-arrow\">⇄</div>\n        <div class=\"flow-node fill\"><strong>Fuente o servicio</strong><span>documentación, archivos, APIs</span></div>\n      </div>\n      <div class=\"grid-3 mt-2\">\n        <div class=\"card\"><h3>Herramientas</h3><p>Acciones que el modelo puede invocar, con parámetros y resultado.</p></div>\n        <div class=\"card\"><h3>Recursos</h3><p>Contenido consultable, como documentos o datos de referencia.</p></div>\n        <div class=\"card\"><h3>Prompts</h3><p>Plantillas reutilizables que el servidor puede ofrecer.</p></div>\n      </div>\n    ",
    "notas": "No hace falta memorizar la especificación. Lo esencial: MCP es un estándar de conexión; OpenCode configura servidores MCP en su archivo de configuración. La Clase 3 muestra la configuración real de Context7."
  },
  {
    "kicker": "03 · Caso real",
    "titulo": "Context7 en esta instalación",
    "minutos": "50–65",
    "html": "\n      <div class=\"split\">\n        <div>\n          <div class=\"card mb-1\">\n            <h3>Configuración</h3>\n            <p>OpenCode tiene configurado un servidor MCP remoto llamado <code>context7</code> apuntando a <code>https://mcp.context7.com/mcp</code>.</p>\n            <p class=\"small\">Verificación realizada: <code>opencode mcp list</code> devolvió <code>✓ context7 connected</code>.</p>\n          </div>\n          <div class=\"card\">\n            <h3>Para qué sirve</h3>\n            <p>Consultar documentación actualizada de bibliotecas, marcos y herramientas antes de responder o escribir código.</p>\n          </div>\n        </div>\n        <div class=\"callout\">\n          <span class=\"callout-label\">Flujo típico</span>\n          <ol class=\"steps\">\n            <li>El agente identifica que necesita documentación.</li>\n            <li>Resuelve el identificador de la biblioteca.</li>\n            <li>Consulta la documentación relevante.</li>\n            <li>Responde citando la fuente o la versión consultada.</li>\n          </ol>\n        </div>\n      </div>\n    ",
    "notas": "Si el proyector permite, mostrar `opencode mcp list` en vivo. Si no, usar la salida verificada en la investigación. Aclarar que Context7 es un ejemplo concreto de MCP; no es el único servidor posible."
  },
  {
    "kicker": "04 · Evaluación",
    "titulo": "Rúbrica para evaluar una respuesta",
    "lead": "Una respuesta útil no es solo la que suena bien: debe ser pertinente, verificable y adecuada al pedido.",
    "minutos": "65–80",
    "html": "\n      <div class=\"table-wrap\">\n        <table>\n          <thead><tr><th>Criterio</th><th>Pregunta orientadora</th><th>Señal de alerta</th></tr></thead>\n          <tbody>\n            <tr><th>Relevancia</th><td>¿Responde exactamente lo pedido?</td><td>Deriva hacia otro tema o repite la consigna.</td></tr>\n            <tr><th>Precisión</th><td>¿Los conceptos y datos son correctos?</td><td>Confunde definiciones o inventa cifras.</td></tr>\n            <tr><th>Evidencia</th><td>¿Cita fuentes, archivos o pasajes verificables?</td><td>Da por cierto algo sin indicar de dónde sale.</td></tr>\n            <tr><th>Claridad</th><td>¿Se entiende sin esfuerzo?</td><td>Jerga innecesaria, frases vacías o contradicciones.</td></tr>\n            <tr><th>Formato</th><td>¿Cumple estructura y extensión pedidas?</td><td>Ignora la tabla, los pasos o el límite de palabras.</td></tr>\n          </tbody>\n        </table>\n      </div>\n    ",
    "notas": "Aplicar la rúbrica a la respuesta de la diapositiva anterior. El objetivo es que los alumnos puedan justificar una nota o una decisión, no solo opinar."
  },
  {
    "kicker": "04 · Evaluación",
    "titulo": "Señales de una respuesta frágil",
    "minutos": "65–80",
    "html": "\n      <div class=\"grid-2\">\n        <div class=\"card\">\n          <h3>Qué mirar</h3>\n          <ul class=\"clean\">\n            <li>Afirmaciones categóricas sin fuente.</li>\n            <li>Nombres de archivos, rutas o APIs que no existen.</li>\n            <li>Citas vagas: “según estudios” o “está documentado”.</li>\n            <li>Respuestas que dicen haber leído un archivo que nunca recibió.</li>\n            <li>Contradicciones internas entre párrafos.</li>\n          </ul>\n        </div>\n        <div class=\"card accent\">\n          <h3>Qué pedir siempre</h3>\n          <ul class=\"clean\">\n            <li>“Indicá qué parte es comprobada y cuál es hipótesis”.</li>\n            <li>“Citá la fuente o el archivo exacto”.</li>\n            <li>“Si no tenés evidencia, decilo expresamente”.</li>\n            <li>“Mostrá el criterio con el que evaluaste tu respuesta”.</li>\n          </ul>\n        </div>\n      </div>\n    ",
    "notas": "Estas frases se convierten en cláusulas estándar de los prompts de auditoría del proyecto final. Pedir a los alumnos que las anoten."
  },
  {
    "kicker": "05 · Demostración",
    "titulo": "Comparar prompts en OpenCode",
    "lead": "La demostración no busca una respuesta “perfecta”: busca comparar cómo cambia la calidad según la estructura del prompt.",
    "minutos": "80–100",
    "html": "\n      <div class=\"terminal\">opencode run \"Explicá RAG.\"\n\nopencode run \"Actuá como docente de IA para estudiantes sin programación. Explicá RAG en 3 partes: qué es, cómo funciona y cuándo conviene. Usá una analogía, un ejemplo y una advertencia. Máximo 180 palabras. Si afirmás algo verificable, indicá cómo comprobarlo.\"</div>\n      <div class=\"table-wrap mt-1\">\n        <table>\n          <thead><tr><th>Comparación</th><th>Prompt vago</th><th>Prompt estructurado</th></tr></thead>\n          <tbody>\n            <tr><td>Claridad</td><td>Variable, depende del modelo</td><td>Mayor y más predecible</td></tr>\n            <tr><td>Verificabilidad</td><td>Baja</td><td>Mayor: pide criterio y ejemplo</td></tr>\n            <tr><td>Uso en clase</td><td>Sirve para mostrar el problema</td><td>Sirve para practicar el método</td></tr>\n          </tbody>\n        </table>\n      </div>\n    ",
    "notas": "Ejecutar primero el prompt vago, preguntar al grupo qué le falta, y luego el estructurado. No afirmar resultados exactos antes de verlos. Si no hay conexión, usar la diapositiva como guion de comparación."
  },
  {
    "kicker": "06 · Actividad práctica",
    "titulo": "Rediseñar un prompt",
    "minutos": "100–110",
    "html": "\n      <div class=\"activity\">\n        <span class=\"time\">10 minutos · en parejas</span>\n        <ol class=\"steps\">\n          <li>Partan de este pedido: <em>“Hablame de inteligencia artificial y machine learning.”</em></li>\n          <li>Reescriban el prompt con las seis partes: rol, objetivo, contexto, instrucciones, restricciones y criterio de éxito.</li>\n          <li>Ejecútenlo en OpenCode o entréguenlo al docente.</li>\n          <li>Evalúen la respuesta con la rúbrica y propongan una mejora concreta al prompt.</li>\n        </ol>\n      </div>\n      <div class=\"callout mt-1\">\n        <span class=\"callout-label\">Entregable de la práctica</span>\n        <p>Prompt original · prompt reescrito · rúbrica breve · una mejora justificada.</p>\n      </div>\n    ",
    "notas": "Cerrar con 2 o 3 grupos que lean su prompt reescrito. Señalar mejoras concretas: agregar formato, pedir verificación, limitar extensión, separar instrucciones de datos."
  },
  {
    "kicker": "07 · Evaluación",
    "titulo": "Evaluación rápida de la clase 2",
    "minutos": "110–120",
    "html": "\n      <ol class=\"question-list\">\n        <li>¿Cuáles son las seis partes de un prompt y cuál es opcional?</li>\n        <li>¿Cuándo conviene usar few-shot y cuándo descomposición?</li>\n        <li>¿Qué diferencia hay entre RAG y una herramienta?</li>\n        <li>¿Qué es MCP y qué rol cumple Context7?</li>\n        <li>Mencioná tres señales de una respuesta que necesita verificación.</li>\n      </ol>\n    ",
    "notas": "Respuestas orientativas: 1) rol, objetivo, contexto, instrucciones, restricciones, criterio de éxito; no todas son obligatorias; 2) few-shot para formato/estilo, descomposición para tareas complejas; 3) RAG agrega información al contexto, una herramienta ejecuta una función o consulta externa; 4) protocolo de conexión con servidores de herramientas/datos; Context7 ofrece documentación actualizada; 5) afirmaciones sin fuente, citas vagas, nombres de archivos inventados, contradicciones."
  },
  {
    "kicker": "07 · Cierre",
    "titulo": "Resumen de la clase 2",
    "minutos": "110–120",
    "html": "\n      <div class=\"grid-2\">\n        <div class=\"card accent\">\n          <h3>Cuatro ideas para llevar</h3>\n          <ul class=\"clean\">\n            <li>La calidad de la respuesta empieza en la claridad del pedido.</li>\n            <li>El prompt se ordena: rol, objetivo, contexto, instrucciones, restricciones y formato.</li>\n            <li>RAG, herramientas y MCP aportan información externa; no reemplazan la verificación.</li>\n            <li>Evaluar es parte del trabajo: pedí evidencia y revisá con rúbrica.</li>\n          </ul>\n        </div>\n        <div class=\"card\">\n          <h3>Próxima clase</h3>\n          <p><strong>OpenCode y agentes:</strong> cómo se configura un agente, qué son los subagentes, cómo funcionan los permisos y cómo se conecta Context7.</p>\n          <p class=\"small mt-1\">Traer la curiosidad por ver qué hay detrás de la interfaz.</p>\n        </div>\n      </div>\n    ",
    "notas": "Cerrar con un compromiso simple: antes de la próxima clase, detectar una respuesta propia o ajena que necesite verificación y traerla como ejemplo."
  },
  {
    "kicker": "Bibliografía",
    "titulo": "Fuentes y lecturas recomendadas",
    "html": "\n      <div class=\"grid-2\">\n        <div class=\"card\">\n          <h3>Documentación y herramientas</h3>\n          <ul class=\"clean\">\n            <li><a href=\"https://opencode.ai/docs/\" target=\"_blank\" rel=\"noreferrer\">OpenCode · Documentación oficial</a></li>\n            <li><a href=\"https://modelcontextprotocol.io/\" target=\"_blank\" rel=\"noreferrer\">Model Context Protocol</a></li>\n            <li><a href=\"https://context7.com/\" target=\"_blank\" rel=\"noreferrer\">Context7 · Documentación</a></li>\n          </ul>\n        </div>\n        <div class=\"card\">\n          <h3>Lecturas fundamentales</h3>\n          <ul class=\"clean\">\n            <li>Lewis et al. (2020). <em>Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks</em>.</li>\n            <li>Wei et al. (2022). <em>Chain-of-Thought Prompting Elicits Reasoning in Large Language Models</em>.</li>\n            <li>OpenCode Docs: <em>Rules / AGENTS.md</em>.</li>\n          </ul>\n        </div>\n      </div>\n    ",
    "notas": "Recordar que Chain-of-Thought se menciona como referencia conceptual; en la práctica se pide estructura y verificación, no que el modelo exponga un razonamiento interno extenso."
  }
];
