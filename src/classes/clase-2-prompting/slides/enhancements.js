// Capa de enriquecimiento visual y guía docente para las 20 diapositivas base de la Clase 2.
// No modifica legacySlides.js: solo agrega fotografía, objetivos y notas para el docente.
// Los nombres de archivo son relativos a public/assets/fotos/ y los resuelve buildClass.

export const enhancements = {
  1: {
    layout: "cover",
    duration: "120 min",
    objective:
      "Encuadrar la Clase 2, conectar con los fundamentos de la Clase 1 y presentar la estructura de los módulos.",
    cover: {
      src: "c2-cover-desk.webp",
      alt: "Escritorio de trabajo con laptop, cuaderno y una taza de café.",
      meta: "ATLAS EDUCACIONAL · Curso de Inteligencia Artificial",
      index: "Clase 2 de 5"
    },
    how: "Abrí la clase en silencio un par de segundos. Planteá por qué dos personas usando el mismo modelo obtienen resultados muy distintos.",
    example: "Compará dos pedidos: «haceme un resumen» y un pedido con rol, público, límites y formato.",
    question: "¿Alguna vez recibieron una respuesta mediocre de una IA y luego se dieron cuenta de que el pedido era demasiado vago?",
    expected: "Que el grupo reconozca que la calidad de la salida depende en gran medida de la precisión de la entrada.",
    transition: "Presentá los cuatro objetivos concretos de aprendizaje de la jornada."
  },
  2: {
    duration: "00–10",
    objective: "Explicitar los cuatro resultados observables que cada estudiante deberá lograr al finalizar la clase.",
    how: "Leé los cuatro verbos en voz alta: estructurar, elegir técnica, diferenciar fuentes y evaluar respuestas.",
    example: "Mostrá que no alcanza con «saber usar un chat»: hay que diseñar la instrucción y verificar la salida.",
    question: "¿Qué diferencia hay entre redactar un prompt y evaluar una respuesta?",
    expected: "Redactar prepara la tarea; evaluar comprueba evidencia, exactitud y cumplimiento de criterios.",
    transition: "Hagamos el puente directo desde lo que aprendimos en la Clase 1."
  },
  3: {
    duration: "00–10",
    objective:
      "Conectar el funcionamiento probabilístico de los LLM (tokens y contexto) con la necesidad de redactar prompts claros.",
    how: "Recordá brevemente la Clase 1: los modelos predicen tokens según el contexto disponible, no adivinan intenciones no escritas.",
    example: "Si solo escribís «explicame IA», el modelo rellena todos los huecos con la respuesta más genérica posible.",
    question: "¿Qué le faltó al pedido «explicame IA» para convertirse en un buen prompt?",
    expected: "Público destinatario, nivel de profundidad, formato, extensión y criterio de verificación.",
    transition: "Veamos ahora las seis piezas que conforman la anatomía completa de un prompt."
  },
  4: {
    duration: "10–25",
    objective:
      "Identificar y definir las seis partes de un prompt: rol, objetivo, contexto, instrucciones, restricciones y criterio de éxito.",
    media: {
      src: "c2-anatomy-whiteboard.webp",
      alt: "Persona escribiendo y organizando notas adhesivas en una pizarra.",
      caption:
        "Un prompt es una especificación breve: ordena rol, objetivo, contexto, instrucciones, restricciones y criterio de éxito."
    },
    how: "Enfatizá que no siempre hacen falta las seis partes, pero en tareas complejas o críticas reducir ambigüedad evita errores.",
    example: "Separar claramente «qué debe hacer» (instrucciones) de «qué NO debe hacer» (restricciones, por ejemplo, no inventar fuentes).",
    question: "De las seis partes, ¿cuál suelen omitir con más frecuencia?",
    expected: "Suelen omitir el contexto y el criterio de éxito; sin ellos no se puede comprobar si la respuesta sirve.",
    transition: "Comparemos un prompt vago contra uno estructurado aplicando estas piezas."
  },
  5: {
    duration: "10–25",
    objective:
      "Comparar visualmente el impacto de un prompt vago frente a un prompt estructurado sobre una misma tarea.",
    media: {
      src: "c2-code-close.webp",
      alt: "Primer plano de código y texto en una pantalla con iluminación verde.",
      caption: "La estructura del pedido hace visible el criterio con el que se puede evaluar la respuesta."
    },
    how: "Pedí primero que miren solo la columna izquierda («Explicame RAG») y propongan mejoras antes de leer la derecha.",
    example: "Leé en voz alta la restricción «No inventes fuentes» y el límite «Máximo 180 palabras».",
    question: "¿El prompt estructurado garantiza que la respuesta sea verdadera?",
    expected: "No garantiza verdad por sí solo, pero reduce ambigüedad y vuelve verificables los errores.",
    transition: "Con la estructura clara, veamos cinco recursos que ordenan el trabajo."
  },
  6: {
    duration: "25–40",
    objective:
      "Distinguir las técnicas zero-shot, few-shot, descomposición, delimitadores, salida estructurada y autoevaluación guiada.",
    media: {
      src: "c2-sticky-planning.webp",
      alt: "Mano organizando notas adhesivas de colores en una pared.",
      caption: "Los recursos no son recetas mágicas: reducen ambigüedad y hacen visible el razonamiento del pedido."
    },
    how: "Aclarar que no son «trucos mágicos», sino herramientas de comunicación para ordenar tareas complejas.",
    example: "Usar delimitadores como OBJETIVO, CONTEXTO y DATOS evita que el modelo confunda una instrucción con el texto a analizar.",
    question: "¿Qué limitación tiene pedirle al modelo que se autoevalúe?",
    expected: "El autochequeo ayuda a detectar omisiones, pero no garantiza veracidad si el modelo carece de evidencia.",
    transition: "Veamos una tabla práctica para decidir qué técnica usar en cada situación."
  },
  7: {
    duration: "25–40",
    objective: "Seleccionar la técnica de prompting mínima y adecuada según el tipo de tarea.",
    how: "Recorré cada fila como una regla de decisión rápida antes de escribir un prompt.",
    example: "Para una tabla comparativa con columnas fijas conviene few-shot y salida estructurada.",
    question: "¿Por qué no conviene aplicar todas las técnicas a la vez en una pregunta simple?",
    expected: "Porque agrega ruido, consume ventana de contexto y puede introducir contradicciones.",
    transition: "Pongamos a prueba la elección de recursos con casos concretos."
  },
  8: {
    duration: "25–40",
    objective: "Adoptar una plantilla reutilizable de prompt con secciones delimitadas para tareas profesionales.",
    how: "Invitá a que copien la plantilla en su cuaderno o archivo de notas: la volverán a usar en las Clases 3 y 4.",
    example: "Mostrar cómo la misma estructura sirve tanto para estudiar un tema como para auditar un proyecto.",
    question: "¿Cuál de los tres controles (antes, durante, después) suelen saltear?",
    expected: "Generalmente se saltea el control «después»: verificar formato y evidencia antes de entregar.",
    transition: "Revisemos ahora los errores más frecuentes al redactar y verificar prompts."
  },
  9: {
    duration: "40–55",
    objective: "Reconocer y evitar errores de diseño de prompts y errores de verificación de respuestas.",
    media: {
      src: "c2-meeting-notes.webp",
      alt: "Personas tomando notas y revisando documentos en una mesa de trabajo.",
      caption: "La verificación es parte del pedido: fuentes, supuestos y límites deben quedar explícitos."
    },
    how: "Contrastar los dos bloques: errores que cometemos al pedir y errores que cometemos al creer la respuesta.",
    example: "Contradicción clásica: «respondé en 3 líneas y explicá todo en detalle».",
    question: "¿Por qué una respuesta muy larga y bien redactada puede ser peligrosa?",
    expected: "Porque genera falsa sensación de rigor y oculta afirmaciones sin evidencia o archivos inexistentes.",
    transition: "Pasemos a las fuentes externas: cómo darle información actualizada al modelo."
  },
  10: {
    duration: "40–55",
    objective: "Explicar el flujo de RAG (Retrieval-Augmented Generation), qué resuelve y qué no resuelve.",
    photo: {
      src: "c2-rag-book.webp",
      alt: "Libro abierto sobre una mesa con estantes de fondo.",
      title: "Recuperar antes de generar",
      text: "RAG busca información en una fuente y se la entrega al modelo como contexto para que responda con esa evidencia.",
      points: [
        "Consulta → recuperador → fragmentos relevantes → generador.",
        "Resuelve información que el modelo no vio en su entrenamiento o que está en documentos privados.",
        "No elimina la verificación: si la búsqueda trae fragmentos irrelevantes, la respuesta también puede fallar."
      ],
      cueLabel: "Para conversar",
      cue: "¿Qué pasa si el recuperador trae un documento desactualizado o poco relevante?"
    },
    how: "Recorré el diagrama de izquierda a derecha: Consulta → Recuperador → Contexto → Generador.",
    example: "Consultar el manual interno de Atlas Educacional sin tener que reentrenar el modelo.",
    question: "¿RAG reemplaza la necesidad de verificar fuentes?",
    expected: "No. Si el recuperador trae fragmentos irrelevantes o viejos, la respuesta también fallará.",
    transition: "Para no confundir conceptos, comparemos contexto, RAG, herramientas y MCP."
  },
  11: {
    duration: "40–55",
    objective: "Diferenciar con precisión cuándo se usa contexto directo, RAG, herramientas y MCP.",
    how: "Remarcar que no son excluyentes: un mismo agente puede combinar los cuatro mecanismos en una tarea.",
    example: "Pegar un párrafo (contexto), buscar en manuales (RAG), leer un archivo (herramienta) y conectar Context7 (MCP).",
    question: "¿Qué diferencia central hay entre consultar información y ejecutar una acción?",
    expected: "Consultar solo lee o recupera datos; ejecutar modifica el estado de un archivo o sistema y exige permisos.",
    transition: "MCP es el estándar que ordena la conexión con herramientas y fuentes externas."
  },
  12: {
    duration: "55–70",
    objective:
      "Comprender la arquitectura conceptual de Model Context Protocol (Host, Cliente, Servidor, Tools y Resources).",
    how: "Usar la analogía de un puerto estándar, como USB: permite conectar distintas fuentes y herramientas sin reescribir todo.",
    example: "OpenCode actúa como cliente que se conecta a un servidor MCP para usar sus herramientas y recursos.",
    question: "¿Qué diferencia hay entre una Tool y un Resource en MCP?",
    expected: "Una Tool ejecuta una acción o consulta con parámetros; un Resource expone contenido consultable.",
    transition: "Veamos un caso real de MCP en esta instalación: Context7."
  },
  13: {
    duration: "55–70",
    objective: "Analizar una integración real de MCP (Context7) para consultar documentación actualizada.",
    how: "Explicar el flujo de cuatro pasos desde que el agente detecta la necesidad hasta que cita la versión consultada.",
    example: "Si se proyecta en vivo, mostrar `opencode mcp list` confirmando el servidor conectado.",
    question: "¿Por qué conviene que el agente consulte documentación oficial en vez de responder solo de memoria?",
    expected: "Porque las librerías y APIs cambian rápido; la memoria del entrenamiento puede estar desactualizada.",
    transition: "Con las fuentes externas claras, aprendamos a evaluar la calidad de una respuesta."
  },
  14: {
    duration: "70–85",
    objective:
      "Aplicar una rúbrica de cinco criterios (relevancia, precisión, evidencia, claridad y formato) para evaluar respuestas.",
    how: "Usar la tabla como instrumento de calificación objetiva, no de opinión personal.",
    example: "Evaluar una respuesta que suena excelente pero no cumple el límite de palabras ni cita fuentes.",
    question: "Si una respuesta tiene gran claridad pero cero evidencia, ¿cómo la puntuarían?",
    expected: "Baja o inaceptable para uso profesional: la claridad no compensa la falta de evidencia.",
    transition: "Veamos ahora las señales concretas de alerta de una respuesta frágil."
  },
  15: {
    duration: "70–85",
    objective: "Detectar señales de alucinación, citas vagas, contradicciones y afirmaciones no respaldadas.",
    media: {
      src: "c2-notes-coffee.webp",
      alt: "Cuaderno, café y lentes sobre un escritorio de madera.",
      caption: "Pedir evidencia, supuestos y límites es parte de un buen pedido."
    },
    how: "Leer en voz alta la columna izquierda («Qué mirar») y convertir la derecha en cláusulas fijas de trabajo.",
    example: "Distinguir siempre entre hecho comprobado, inferencia, hipótesis y dato desconocido.",
    question: "¿Qué frase exacta agregarías al final de un prompt para evitar que el modelo invente datos?",
    expected: "«Si no tenés evidencia verificable, indicalo expresamente como no comprobable».",
    transition: "Veamos la diferencia en vivo comparando dos prompts en OpenCode."
  },
  16: {
    duration: "70–85",
    objective: "Observar en vivo cómo cambia la claridad y verificabilidad al pasar de un prompt vago a uno estructurado.",
    media: {
      src: "c2-demo-laptop-code.webp",
      alt: "Laptop mostrando código en un escritorio oscuro.",
      caption: "La demostración compara la calidad según la estructura del prompt, no busca una respuesta perfecta."
    },
    how: "Ejecutar primero el prompt vago, pedir diagnóstico al grupo y luego ejecutar el estructurado.",
    example: "Si no hay conexión, analizar la tabla comparativa como guion de observación.",
    question: "¿Qué mejorarían todavía más en el segundo prompt?",
    expected: "Ajustar audiencia, pedir fuentes explícitas o solicitar un formato tabular si hace falta comparar.",
    transition: "Ahora les toca trabajar en parejas en la actividad de rediseño."
  },
  17: {
    duration: "85–95",
    objective:
      "Rediseñar un prompt ambiguo aplicando las seis partes, ejecutarlo o documentarlo y evaluarlo con rúbrica.",
    activity: {
      tag: "Evento crítico · 10 min",
      goal: "Convertir un pedido vago en un prompt estructurado y evaluar la respuesta con una rúbrica breve.",
      duration: "10 minutos · en parejas",
      materials: ["Pedido original", "Plantilla de seis partes", "Rúbrica de evaluación", "OpenCode o el docente como ejecutor"],
      steps: [
        "Partan del pedido: “Hablame de inteligencia artificial y machine learning”.",
        "Reescriban el prompt con rol, objetivo, contexto, instrucciones, restricciones y criterio de éxito.",
        "Ejecútenlo en OpenCode o entréguenlo al docente.",
        "Evalúen la respuesta con la rúbrica y propongan una mejora concreta al prompt."
      ],
      deliverable: "Prompt original, prompt reescrito, rúbrica breve y una mejora justificada.",
      criteria: [
        "El prompt reescrito contiene las seis partes o justifica cuáles omitió.",
        "La rúbrica se aplica con evidencia de la respuesta, no con impresiones.",
        "La mejora propuesta es concreta y podría aplicarse en una nueva ejecución."
      ],
      rubric: [
        { criterion: "Estructura del prompt", indicator: "Se distinguen rol, objetivo, contexto, instrucciones, restricciones y formato." },
        { criterion: "Verificabilidad", indicator: "Pide evidencia, fuentes o criterios comprobables." },
        { criterion: "Evaluación", indicator: "Marca aciertos y fallas de la respuesta con ejemplos concretos." },
        { criterion: "Mejora", indicator: "Propone un cambio específico y explica qué problema resolvería." }
      ],
      defend: [
        "¿Qué parte del prompt tuvo más impacto en la respuesta?",
        "¿Qué afirmación de la respuesta no pudieron verificar?",
        "¿Qué cambiarían en una segunda versión del prompt?"
      ],
      note: "La práctica es de redacción y evaluación. No se modifica configuración ni archivos del proyecto.",
      image: {
        src: "c2-practice-team-laptops.webp",
        alt: "Equipo de personas trabajando con varias laptops alrededor de una mesa.",
        caption: "Comparar prompts en pareja ayuda a detectar ambigüedades."
      }
    },
    how: "Asignar 10 minutos claros, recordar los cuatro entregables y recorrer las mesas haciendo preguntas guía.",
    example: "Mostrar brevemente cómo transformar «Hablame de IA y ML» en un pedido con rol, público, límites y criterio de éxito.",
    question: "¿Qué cambio concreto en su prompt mejoró más la respuesta?",
    expected: "Una justificación ligada a contexto, restricciones, formato o verificación.",
    transition: "Cerramos con dos instancias breves de evaluación antes del cierre."
  },
  18: {
    duration: "110–115",
    objective: "Comprobar la comprensión global de los módulos de anatomía, técnicas, fuentes externas y verificación.",
    quiz: {
      introTitle: "Evaluación rápida de la clase 2",
      intro: "Cinco preguntas sobre estructura, técnicas, fuentes externas y evaluación. Cada opción recibe una explicación.",
      badge: "Evaluación interactiva · 5 preguntas",
      questions: [
        {
          question: "¿Cuál de las seis partes de un prompt suele poder omitirse en una tarea simple sin perder claridad?",
          options: ["El objetivo", "El rol", "El formato", "El contexto"],
          answer: 1,
          explanation: "En tareas simples el rol puede omitirse. En tareas importantes ayuda; el objetivo, el contexto y el formato suelen ser más críticos."
        },
        {
          question: "¿Cuándo conviene usar few-shot en lugar de descomposición?",
          options: [
            "Cuando necesitás un formato o estilo exacto y podés mostrar ejemplos.",
            "Cuando la tarea es tan larga que conviene dividirla en etapas verificables.",
            "Cuando querés que el modelo no reciba ejemplos.",
            "Cuando el problema es de conexión a internet."
          ],
          answer: 0,
          explanation: "Few-shot muestra el patrón esperado con ejemplos. Descomposición sirve cuando la tarea tiene muchas partes y conviene revisarlas por separado."
        },
        {
          question: "¿Qué diferencia hay entre RAG y una herramienta?",
          options: [
            "RAG recupera fragmentos para agregarlos al contexto; una herramienta permite invocar una función o sistema externo.",
            "RAG es un modelo de lenguaje y una herramienta es un servidor.",
            "RAG modifica los pesos del modelo; una herramienta solo lee archivos.",
            "No hay diferencia: son dos nombres para MCP."
          ],
          answer: 0,
          explanation: "RAG trabaja sobre el contexto recuperado. Una herramienta es una capacidad que el modelo puede invocar, con permisos y control de errores."
        },
        {
          question: "¿Qué es MCP y qué rol cumple Context7?",
          options: [
            "MCP es un modelo local y Context7 es su tokenizador.",
            "MCP es un protocolo para conectar clientes de IA con servidores de herramientas y datos; Context7 expone documentación actualizada.",
            "MCP es una técnica de prompting y Context7 es una rúbrica.",
            "MCP es un formato de imagen y Context7 un servidor de archivos."
          ],
          answer: 1,
          explanation: "MCP estandariza la conexión. Context7 es un servidor MCP que permite consultar documentación actualizada antes de responder."
        },
        {
          question: "¿Cuál de estas señales indica que una respuesta necesita verificación?",
          options: [
            "Cita un archivo con ruta y línea.",
            "Distingue lo comprobado de lo no verificado.",
            "Afirma haber leído un archivo que nunca recibió.",
            "Explica un límite de su propia conclusión."
          ],
          answer: 2,
          explanation: "Afirmar que leyó algo que nunca recibió es una señal de invención o de confusión. Hay que pedir evidencia y verificar."
        }
      ]
    },
    how: "Dar dos minutos para pensar en silencio antes de responder y pedir que fundamenten cada respuesta con un ejemplo propio.",
    question: "¿Qué pregunta les resultó más difícil de responder con precisión?",
    expected: "Identificar dudas sobre RAG frente a herramientas o sobre señales de alucinación.",
    transition: "Un checkpoint breve termina de confirmar los conceptos antes del cierre."
  },
  19: {
    duration: "Cierre",
    objective: "Sintetizar los cuatro aprendizajes centrales de la Clase 2 y tender el puente hacia OpenCode y agentes.",
    media: {
      src: "c2-notebook.webp",
      alt: "Cuaderno con anotaciones, lentes y lapicera sobre un escritorio.",
      caption: "Un prompt es una forma de escribir el criterio antes de pedir la respuesta."
    },
    how: "Leer las cuatro ideas fuerza y reforzar que la verificación humana es parte del trabajo técnico.",
    example: "Invitar a traer un ejemplo real de respuesta errónea o dudosa para discutir al inicio de la Clase 3.",
    question: "¿Qué hábito concreto van a cambiar desde hoy al trabajar con IA?",
    expected: "Escribir prompts más precisos, separar datos de instrucciones y exigir evidencia verificable.",
    transition: "Mostramos la bibliografía y fuentes recomendadas para profundizar."
  },
  20: {
    duration: "Cierre",
    objective: "Proveer referencias oficiales y lecturas base verificadas para profundizar los temas de la Clase 2.",
    how: "Indicar que la documentación oficial de OpenCode, MCP y Context7 será la base de trabajo de la Clase 3.",
    example: "Mencionar el paper fundacional de RAG (Lewis et al., 2020) como lectura opcional.",
    question: "¿Dónde verificarían primero un cambio reciente en una herramienta de IA?",
    expected: "En la documentación oficial actualizada, no únicamente en la memoria de un modelo.",
    transition: "Cierre formal de la Clase 2."
  }
};

export default enhancements;
