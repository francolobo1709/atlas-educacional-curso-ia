// Diapositivas adicionales de la Clase 2: completan los módulos académicos,
// la clasificación guiada, la actividad integradora final y el checkpoint.
// Los campos siguen el contrato de buildClass.js y de los componentes React.

export const extraSlides = [
  {
    after: 4,
    layout: "content",
    kicker: "01 · Módulo 01 — Anatomía",
    title: "Pregunta vs. instrucción",
    lead: "No todo pedido busca lo mismo: saber si estás consultando o dando una orden define cómo responde el modelo.",
    duration: "10–25",
    notes:
      "Mostrar que una pregunta abierta deja que el modelo elija extensión y tono. Una instrucción estructura el resultado y permite evaluarlo.",
    html: `
      <div class="split split-even">
        <div class="card">
          <h3>Pregunta</h3>
          <p><strong>Definición:</strong> Busca obtener información o aclarar un concepto abierto.</p>
          <div class="code-block">¿Qué es la ventana de contexto en un LLM?</div>
          <p class="mt-1"><strong>Riesgo:</strong> El modelo elige por su cuenta la extensión, el tono y el nivel técnico.</p>
        </div>
        <div class="card accent">
          <h3>Instrucción</h3>
          <p><strong>Definición:</strong> Especifica una tarea concreta, sus límites y el resultado esperado.</p>
          <div class="code-block">Explicá qué es la ventana de contexto para alumnos sin programación, en 3 viñetas y con una analogía cotidiana.</div>
          <p class="mt-1"><strong>Aplicación:</strong> Ideal para producir entregables comparables y reutilizables.</p>
        </div>
      </div>
    `,
    objective: "Distinguir entre una pregunta abierta y una instrucción estructurada.",
    how: "Mostrá cómo una misma duda se vuelve mucho más controlable cuando se transforma en instrucción.",
    example: "Convertir «¿Cómo funciona el correo electrónico?» en una instrucción con público y formato.",
    question: "¿En qué caso una pregunta simple alcanza y en cuál conviene una instrucción?",
    expected: "Pregunta simple para exploración rápida; instrucción cuando el resultado debe cumplir criterios específicos.",
    transition: "Ahora veamos la comparación directa entre un prompt vago y uno estructurado."
  },
  {
    after: 7,
    layout: "classify",
    kicker: "02 · Comprobación",
    title: "¿Qué recurso pediría?",
    lead: "Para cada situación, elegí el recurso que mejor reduce la ambigüedad. Probá y recibí retroalimentación.",
    duration: "25–40",
    notes:
      "Pedí que justifiquen la elección. El objetivo no es memorizar nombres, sino asociar cada recurso con un problema concreto de claridad.",
    objective: "Asociar situaciones concretas con técnicas de prompting adecuadas.",
    transition: "Con los recursos claros, veamos una plantilla base para reutilizar.",
    classify: {
      instruction: "Elegí el recurso más adecuado para cada situación.",
      buckets: ["Zero-shot", "Few-shot", "Descomposición", "Delimitadores", "Salida estructurada"],
      items: [
        {
          text: "Pedir una receta simple y conocida, sin ejemplos previos.",
          bucket: "Zero-shot",
          explanation: "La tarea es simple y bien definida; un pedido claro alcanza.",
          hint: "No hace falta agregar ejemplos ni dividir la tarea."
        },
        {
          text: "Conseguir que el modelo copie exactamente el formato de una ficha de producto usando dos ejemplos.",
          bucket: "Few-shot",
          explanation: "Los ejemplos muestran el patrón de entrada y salida esperado.",
          hint: "Los ejemplos son la pista principal."
        },
        {
          text: "Resolver un trabajo con cinco etapas: investigación, esquema, redacción, revisión y cierre.",
          bucket: "Descomposición",
          explanation: "Dividir en pasos verificables reduce omisiones y facilita la revisión.",
          hint: "La tarea tiene muchas partes encadenadas."
        },
        {
          text: "Separar instrucciones, datos del proyecto y formato esperado con etiquetas como OBJETIVO y CONTEXTO.",
          bucket: "Delimitadores",
          explanation: "Las etiquetas evitan confundir instrucciones con datos.",
          hint: "El problema es distinguir qué es orden y qué es insumo."
        },
        {
          text: "Obtener una tabla con columnas fijas: hallazgo, evidencia, riesgo y recomendación.",
          bucket: "Salida estructurada",
          explanation: "Un formato fijo hace comparable y comprobable la respuesta.",
          hint: "Lo que se pide es una forma exacta de devolver la respuesta."
        }
      ],
      closing: "No hay una técnica universal: hay una técnica adecuada al problema de claridad que tenés enfrente."
    }
  },
  {
    after: 10,
    layout: "content",
    kicker: "03 · Módulo 03 — Contexto y RAG",
    title: "Embeddings y búsqueda semántica",
    lead: "Explicación introductoria de cómo un sistema RAG encuentra fragmentos relevantes aunque no compartan las mismas palabras exactas.",
    duration: "40–55",
    notes:
      "Evitá fórmulas matemáticas: usá la metáfora de un mapa donde las ideas parecidas viven cerca. Aclarar que cercanía semántica no equivale a verdad.",
    html: `
      <div class="grid-3">
        <div class="card">
          <h3>1. Embedding</h3>
          <p>Representación numérica (vector) del significado de un texto. Textos con ideas similares quedan cerca en ese espacio numérico.</p>
        </div>
        <div class="card">
          <h3>2. Búsqueda semántica</h3>
          <p>Compara el significado de la pregunta contra los fragmentos guardados, no solo coincidencias literales de palabras.</p>
        </div>
        <div class="card accent">
          <h3>3. Límite clave</h3>
          <p>Cercanía semántica no significa veracidad. Un fragmento desactualizado o mal redactado también puede resultar muy «cercano».</p>
        </div>
      </div>
      <div class="callout mt-1">
        <span class="callout-label">Ejemplo sencillo</span>
        <p>Si preguntás «¿Cómo cancelo mi suscripción?» y el manual dice «Baja del servicio», la búsqueda semántica los conecta por significado.</p>
      </div>
    `,
    objective: "Comprender a nivel introductorio qué son los embeddings y la búsqueda semántica dentro de RAG.",
    how: "Usá la analogía del mapa de ideas: los textos con significado parecido quedan cerca, aunque no compartan las mismas palabras.",
    example: "Comparar búsqueda por palabra exacta (Ctrl+F) frente a búsqueda por significado.",
    question: "¿Por qué Ctrl+F no alcanza en una base documental grande?",
    expected: "Porque el usuario y el documento suelen usar sinónimos distintos para referirse al mismo concepto.",
    transition: "Veamos ahora cómo encajan Contexto, RAG, Herramientas y MCP en una tabla comparativa."
  },
  {
    after: 12,
    layout: "content",
    kicker: "03 · Módulo 03 — Seguridad",
    title: "Seguridad y permisos en herramientas y MCP",
    lead: "Cuando un modelo deja de solo responder y puede consultar datos o ejecutar acciones, los permisos pasan a ser obligatorios.",
    duration: "55–70",
    notes:
      "Conectar con las Clases 3 y 4: esta distinción es la base de seguridad de OpenCode y ATLAS-MANAGER. Consultar no es lo mismo que ejecutar.",
    html: `
      <div class="grid-2">
        <div class="card">
          <h3>Consultar información (solo lectura)</h3>
          <ul class="clean">
            <li>Leer un documento o buscar en un manual.</li>
            <li>No modifica archivos ni envía mensajes externos.</li>
            <li>Riesgo principal: exponer datos sensibles si no se filtran.</li>
          </ul>
        </div>
        <div class="card" style="border-top-color:#9b2c2c">
          <h3>Ejecutar acciones (escritura / efecto)</h3>
          <ul class="clean">
            <li>Editar archivos, ejecutar comandos o llamar APIs externas.</li>
            <li>Requiere autorización humana explícita y registro de cambios.</li>
            <li>Riesgo principal: borrados accidentales o acciones irreversibles.</li>
          </ul>
        </div>
      </div>
      <div class="callout mt-1">
        <span class="callout-label">Regla de Atlas Educacional</span>
        <p>Todo agente comienza en modo de solo lectura y solicita permiso antes de modificar archivos o ejecutar acciones externas.</p>
      </div>
    `,
    objective: "Diferenciar operaciones de consulta y de ejecución, y aplicar el principio de mínimo privilegio.",
    how: "Conectar con las Clases 3 y 4: esta regla es la base de seguridad de OpenCode y ATLAS-MANAGER.",
    example: "Un asistente que resume un PDF frente a uno que borra archivos de una carpeta.",
    question: "¿Por qué nunca conviene darle permiso de escritura total a un agente sin supervisión?",
    expected: "Porque una instrucción ambigua o un error de interpretación puede producir cambios irreversibles.",
    transition: "Veamos un caso real de MCP conectado a documentación oficial: Context7."
  },
  {
    after: 15,
    layout: "classify",
    kicker: "04 · Módulo 04 — Verificación",
    title: "Clasificar: hecho, inferencia, hipótesis o desconocido",
    lead: "Antes de aceptar una respuesta de IA, separá qué está comprobado, qué se deduce y qué no tiene evidencia.",
    duration: "70–85",
    notes:
      "Pedí que justifiquen cada elección indicando qué evidencia faltaría para convertir una hipótesis en hecho. Una respuesta de IA suele mezclar las cuatro categorías con el mismo tono seguro.",
    objective: "Distinguir entre hechos, inferencias, hipótesis y datos desconocidos al auditar respuestas de IA.",
    transition: "Ahora veamos la demostración comparativa en vivo.",
    classify: {
      instruction: "Asigná cada enunciado a la categoría que corresponda según su respaldo.",
      buckets: ["Hecho comprobado", "Inferencia", "Hipótesis", "Dato desconocido"],
      items: [
        {
          text: "«El archivo src/app/buildClass.js exporta la función buildClass.»",
          bucket: "Hecho comprobado",
          explanation: "Se puede verificar directamente leyendo el archivo y su exportación.",
          hint: "Hay una fuente concreta que se puede abrir y comprobar."
        },
        {
          text: "«Como el prompt no pide formato, probablemente la respuesta salga en párrafos largos.»",
          bucket: "Inferencia",
          explanation: "Es una conclusión razonable a partir de un dato, pero no una comprobación directa.",
          hint: "Se deduce de una pista, aunque todavía no se verificó."
        },
        {
          text: "«Quizás agregar dos ejemplos few-shot reduzca los errores de formato en este lote.»",
          bucket: "Hipótesis",
          explanation: "Es una predicción a probar con un experimento controlado.",
          hint: "Propone una prueba que todavía no se realizó."
        },
        {
          text: "«La versión exacta de una librería interna no publicada en el repositorio.»",
          bucket: "Dato desconocido",
          explanation: "No hay evidencia disponible en las fuentes consultadas; debe declararse no verificado.",
          hint: "No hay fuente accesible para responderlo."
        }
      ],
      closing: "Clasificar obliga a separar evidencia, deducción y conjetura. Si no hay respaldo, se declara como dato desconocido o no verificado."
    }
  },
  {
    after: 17,
    layout: "activity",
    kicker: "06 · Actividad integradora final",
    title: "Diseño de un prompt profesional para atención al cliente",
    duration: "95–110",
    notes:
      "La versión de clase está acotada a 15 minutos para mantener el total de 120 minutos. Si se asigna como trabajo autónomo, puede ampliarse a 25 minutos. El asistente no puede inventar precios, fechas ni políticas: debe derivar lo que no esté en la base.",
    objective:
      "Diseñar, justificar y validar un prompt profesional listo para un escenario real de atención al cliente.",
    how: "Proyectá la consigna completa, confirmá el tiempo y recordá que el asistente no puede inventar precios ni fechas. Leé los criterios antes de que empiecen.",
    example: "Mostrar cómo se separa la base de conocimiento (contexto) de las reglas de respuesta (instrucciones) y de la derivación a un humano.",
    question: "¿Qué consulta de un estudiante obligaría al asistente a derivar el caso a una persona?",
    expected: "Reclamos administrativos, excepciones de pago, datos personales o cualquier dato ausente en la base de conocimiento.",
    transition: "Al terminar la puesta en común, cerramos con el checkpoint rápido de la Clase 2.",
    activity: {
      tag: "Actividad integradora · 15 min",
      goal: "Diseñar el prompt completo de un asistente de atención al cliente para una institución educativa, justificar cada componente y explicar cómo se verificarían sus respuestas.",
      duration: "15 minutos · en parejas o tríos (versión de clase; ampliable a 25 min como trabajo autónomo)",
      materials: [
        "Consigna impresa o proyectada",
        "Plantilla de seis partes",
        "Rúbrica de evaluación de respuestas",
        "Base de conocimiento breve o ejemplos de consultas"
      ],
      steps: [
        "Definan el alcance del asistente: inscripciones, horarios y certificados.",
        "Redacten el prompt con rol, objetivo, contexto, instrucciones, restricciones y criterio de éxito.",
        "Agreguen delimitadores claros, una cláusula contra alucinaciones y una regla de derivación a humano.",
        "Expliquen cómo verificarían las respuestas con los cinco criterios de la rúbrica y compartan el diseño."
      ],
      deliverable:
        "Prompt final estructurado, justificación de cada componente y técnica elegida, plan de verificación con rúbrica y un ejemplo de consulta que debe derivarse a una persona.",
      criteria: [
        "Estructura completa: rol, objetivo, contexto, instrucciones, restricciones y criterio de éxito.",
        "Uso adecuado de delimitadores o ejemplos few-shot para asegurar un formato uniforme.",
        "Regla explícita de no inventar fechas, aranceles ni políticas.",
        "Plan de verificación concreto con los cinco criterios de la rúbrica."
      ],
      rubric: [
        { criterion: "Anatomía del prompt", indicator: "Las seis partes están presentes o se justifica su omisión." },
        { criterion: "Control de formato", indicator: "Usa delimitadores, ejemplos o salida estructurada de forma coherente." },
        { criterion: "Seguridad y límites", indicator: "Prohíbe inventar datos y define cuándo derivar a una persona." },
        { criterion: "Verificación", indicator: "Explica cómo evaluar relevancia, precisión, evidencia, claridad y formato." }
      ],
      defend: [
        "¿Qué técnica eligieron y por qué resolvería el problema de claridad de esta tarea?",
        "¿Qué consulta concreta obliga a derivar a un humano y por qué?",
        "¿Cómo comprobarían que el asistente no inventó un arancel o una fecha?"
      ],
      note: "Actividad de diseño en papel o archivo de notas. No se modifica configuración ni archivos del proyecto."
    }
  },
  {
    after: 18,
    layout: "quiz",
    kicker: "07 · Checkpoint rápido",
    title: "Checkpoint rápido — Clase 2",
    lead: "Cuatro preguntas breves para confirmar los conceptos clave antes del cierre.",
    duration: "115–120",
    notes:
      "Usar este checkpoint como cierre rápido: votación a mano alzada antes de revelar la respuesta. Si hay respuestas divididas, pedir que defiendan ambas opciones con los conceptos de la clase.",
    objective: "Validar de manera interactiva los conceptos centrales de anatomía, técnicas, RAG/MCP y verificación.",
    transition: "Pasamos al resumen final de la Clase 2.",
    quiz: {
      introTitle: "Checkpoint rápido — Clase 2",
      intro: "Cuatro preguntas breves para confirmar restricciones, few-shot, RAG y herramientas en MCP.",
      badge: "Checkpoint · 4 preguntas",
      questions: [
        {
          question: "¿Qué componente del prompt indica explícitamente qué NO debe hacer el modelo (por ejemplo, no inventar fuentes)?",
          options: ["Rol", "Contexto", "Restricciones", "Formato"],
          answer: 2,
          explanation: "Las restricciones fijan los límites de lo aceptable: qué no hacer, qué no inventar y hasta dónde llegar."
        },
        {
          question: "¿Cuándo conviene elegir la técnica few-shot por encima de zero-shot?",
          options: [
            "Cuando necesitás un formato, tono o patrón de salida muy específico.",
            "Cuando querés reducir al mínimo el texto del prompt.",
            "Cuando no conocés el objetivo de la tarea.",
            "Siempre, sin importar la complejidad."
          ],
          answer: 0,
          explanation: "Few-shot muestra con ejemplos el patrón esperado. Si la tarea es simple y no necesita un formato exacto, zero-shot puede alcanzar."
        },
        {
          question: "¿Cuál es la función principal de RAG?",
          options: [
            "Reentrenar los pesos internos del modelo en cada pregunta.",
            "Recuperar fragmentos relevantes de una fuente y entregarlos como contexto antes de generar.",
            "Eliminar por completo la necesidad de verificar respuestas.",
            "Reemplazar los permisos de las herramientas."
          ],
          answer: 1,
          explanation: "RAG recupera fragmentos y los agrega al contexto. No reentrena al modelo ni elimina la verificación humana."
        },
        {
          question: "En MCP, ¿qué diferencia a una herramienta (tool) de un recurso (resource)?",
          options: [
            "Son sinónimos exactos.",
            "Una tool ejecuta una acción o consulta parametrizada; un resource expone contenido consultable.",
            "Un resource solo funciona sin conexión a internet.",
            "Una tool nunca requiere permisos."
          ],
          answer: 1,
          explanation: "Las tools realizan acciones o consultas con parámetros; los resources exponen contenido que el cliente puede leer. Ambos pasan por controles de permiso."
        }
      ]
    }
  }
];

export default extraSlides;
