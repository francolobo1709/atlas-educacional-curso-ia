import legacy from "./slides/legacySlides.js";
import { buildClass } from "../../app/buildClass.js";

const enhancements = {
  1: {
    duration: "120 min",
    objective: "Encuadrar el curso y la clase: la IA no es magia, es una tecnología que se comprende y se verifica.",
    cover: {
      src: "c1-cover-classroom.webp",
      alt: "Docente frente a un aula con estudiantes y computadoras."
    },
    how: "Abrí la clase presentando el encuadre: curso práctico, sin exigir programación previa. La IA hace el trabajo pesado; el alumno aprende a definir objetivos, dar contexto, configurar agentes y verificar resultados.",
    example: "Pensá en una consulta cotidiana a un asistente de IA: parecía segura, pero había que revisar un dato. Ese es el punto de partida del curso.",
    question: "¿Qué les gustaría poder comprender o hacer al terminar estas cinco clases?",
    expected: "Respuestas vinculadas con entender cómo funciona, usarla con criterio y verificar resultados, no solo con “usar una herramienta”.",
    transition: "Mostrá el recorrido de la clase y pasá a los objetivos de aprendizaje."
  },
  2: {
    duration: "00–10",
    objective: "Hacer visibles los cuatro resultados de aprendizaje y conectarlos con las actividades.",
    transition: "Ahora veamos cómo se distribuyen los 120 minutos."
  },
  3: {
    duration: "00–10",
    objective: "Mostrar el ritmo de la clase y dónde están la teoría, la demostración y la práctica.",
    transition: "Empecemos activando ideas previas."
  },
  4: {
    duration: "00–10",
    objective: "Activar ideas previas y registrar el punto de partida del grupo.",
    photo: {
      src: "c1-students-group.webp",
      alt: "Grupo de estudiantes conversando y sonriendo al aire libre.",
      title: "Antes de empezar: tres preguntas",
      text: "No hay respuestas incorrectas. La idea es registrar qué pensamos ahora y volver al final para comparar qué cambió.",
      points: [
        "¿Qué es la inteligencia artificial?",
        "¿Es lo mismo IA, machine learning y deep learning?",
        "¿Cómo “sabe” un modelo de lenguaje lo que responde?"
      ],
      cueLabel: "Para conversar",
      cue: "Anotá dos o tres respuestas del grupo. Las retomamos en el cierre."
    },
    how: "Recogé respuestas sin corregir en este momento. Escribí dos o tres en el pizarrón para retomarlas al cierre.",
    transition: "Con esas ideas iniciales, viajemos a los orígenes del campo."
  },
  5: {
    duration: "10–30",
    objective: "Comprender los tres giros históricos: del razonamiento simbólico a los datos, de los datos a las redes profundas y de los modelos a los agentes.",
    media: {
      src: "c1-history-library.webp",
      alt: "Pasillo de una biblioteca con estantes llenos de libros.",
      caption: "La IA es una idea con más de setenta años de preguntas, métodos y cambios de enfoque.",
      credit: "Unsplash"
    },
    transition: "Para ubicar dónde encaja cada técnica, veamos qué contiene a qué."
  },
  6: {
    duration: "10–30",
    objective: "Distinguir los círculos que se contienen: IA, machine learning, deep learning y LLM.",
    transition: "Con el mapa general claro, precisemos las definiciones operativas."
  },
  7: {
    duration: "10–30",
    objective: "Manejar definiciones operativas mínimas y un ejemplo de cada término.",
    transition: "Pongamos a prueba esa distinción con casos concretos."
  },
  8: {
    duration: "10–30",
    objective: "Entender que un LLM no busca verdades: genera la continuación más probable de un contexto.",
    photo: {
      src: "c1-library-aisle.webp",
      alt: "Persona caminando entre estantes de una biblioteca.",
      title: "Un LLM no busca: continúa",
      text: "Es un modelo entrenado para predecir el siguiente token de una secuencia. No es una base de datos ni un buscador.",
      points: [
        "Sí hace: generar texto plausible, resumir, transformar, clasificar y responder consignas.",
        "No hace por sí solo: garantizar verdad, recordar hechos fuera de su contexto o consultar datos sin una herramienta.",
        "Todo lo que “sabe” en una consulta sale de sus pesos y del contexto que recibe."
      ],
      cueLabel: "Para conversar",
      cue: "Si el modelo predice la continuación más probable, ¿por qué a veces inventa fuentes?"
    },
    how: "Usá la analogía del autocompletar: el modelo no tiene una tabla de verdades; estima qué token sigue según el contexto.",
    example: "El autocompletar del celular sugiere la palabra que suele seguir; el LLM hace algo parecido, pero con secuencias mucho más largas y complejas.",
    question: "Si el modelo no busca en una base de datos, ¿de dónde sale su respuesta?",
    expected: "De la combinación entre los patrones aprendidos durante el entrenamiento y el contexto que recibe en la consulta.",
    transition: "Para ver cómo calcula esa probabilidad, miremos una red neuronal en simple."
  },
  9: {
    duration: "30–50",
    objective: "Visualizar una red neuronal como una fábrica de números que transforma entradas en predicciones.",
    media: {
      src: "c1-code-close.webp",
      alt: "Primer plano de código de programación en una pantalla.",
      caption: "Muchas operaciones simples encadenadas producen una predicción.",
      credit: "Unsplash"
    },
    transition: "Esa maquinaria tiene dos momentos muy distintos: entrenar e inferir."
  },
  10: {
    duration: "30–50",
    objective: "Separar entrenamiento de inferencia y entender por qué cambiar el prompt no reentrena al modelo.",
    photo: {
      src: "c1-learning-basics.webp",
      alt: "Libros apilados, una manzana y bloques de letras sobre un escritorio.",
      title: "Entrenar cambia pesos; inferir solo los usa",
      text: "En el entrenamiento el modelo ajusta sus parámetros con grandes volúmenes de datos. En la inferencia usa esos pesos ya aprendidos para responder.",
      points: [
        "Entrenamiento: estudiar y practicar. Necesita datos, cómputo y tiempo.",
        "Inferencia: rendir el examen. Necesita contexto, instrucciones y, si aplica, herramientas.",
        "Cambiar el prompt no reentrena el modelo: cambia la entrada, no los pesos."
      ],
      cueLabel: "Para conversar",
      cue: "Si la conversación no modifica los pesos, ¿qué queda guardado entre una sesión y otra?"
    },
    how: "Usá la analogía de estudiar para un examen y rendirlo. Aclarar que cuando cambiamos el prompt no estamos reentrenando el modelo.",
    example: "Una calculadora no aprende cada vez que sumamos; usa las reglas que ya tiene. La inferencia se parece más a usarla que a construirla.",
    question: "Si conversamos una hora con el modelo, ¿queda entrenado con esa conversación?",
    expected: "No. Los pesos no cambian durante la inferencia; la conversación vive en el contexto de la sesión y puede compactarse o perderse.",
    transition: "Veamos cómo se mide y se procesa el texto: los tokens."
  },
  11: {
    duration: "30–50",
    objective: "Entender qué es un token y por qué la ventana de contexto limita lo que el modelo puede ver a la vez.",
    transition: "Con los tokens claros, veamos cómo se arma una respuesta paso a paso."
  },
  12: {
    duration: "30–50",
    objective: "Describir el ciclo de generación token a token y distinguir la temperatura de la verdad.",
    media: {
      src: "c1-generation-code.webp",
      alt: "Pantalla con líneas de código y números en un entorno oscuro.",
      caption: "La respuesta se construye paso a paso: cada token elegido se agrega al contexto.",
      credit: "Unsplash"
    },
    transition: "Ahora comparemos dónde corre el modelo y qué implica cada entorno."
  },
  13: {
    duration: "50–65",
    objective: "Comparar modelos locales y en la nube según privacidad, costo, capacidad, conectividad y latencia.",
    transition: "Veamos qué hay realmente instalado en este equipo."
  },
  14: {
    duration: "50–65",
    objective: "Leer con evidencia el entorno local: versiones, GPU, modelos disponibles y herramientas.",
    media: {
      src: "c1-hardware-circuit.webp",
      alt: "Primer plano de una placa de circuito electrónica.",
      caption: "La capacidad local depende del hardware: GPU, VRAM, RAM y modelo elegido.",
      credit: "Unsplash"
    },
    transition: "Con el entorno claro, pasemos a los límites que no debemos olvidar."
  },
  15: {
    duration: "65–80",
    objective: "Reconocer alucinaciones, desactualización, límites de contexto y sesgos como parte del trabajo.",
    transition: "Veamos estos límites en acción con OpenCode."
  },
  16: {
    duration: "80–100",
    objective: "Observar una consulta real en modo solo lectura y detectar qué se puede verificar y qué no.",
    media: {
      src: "c1-demo-collaboration.webp",
      alt: "Dos personas mirando una laptop y colaborando.",
      caption: "La demostración es de solo lectura: preguntar, pedir explicación y contrastar.",
      credit: "Unsplash"
    },
    transition: "Ahora les toca a ustedes detectar una respuesta dudosa."
  },
  17: {
    duration: "100–110",
    objective: "Verificar afirmaciones de una respuesta generada y distinguir hecho, hipótesis y dato no verificado.",
    activity: {
      tag: "Evento crítico · 10 min",
      goal: "Poné a prueba una respuesta generada: identificá qué afirmaciones se pueden comprobar, cuáles son hipótesis y cuáles podrían ser inventadas.",
      duration: "10 minutos · en parejas",
      materials: ["Respuesta de OpenCode o del docente", "Tabla de verificación", "Acceso a documentación oficial o archivos locales"],
      steps: [
        "Pedile a OpenCode o al docente una explicación breve sobre “cómo funciona un LLM”.",
        "Marcá en la respuesta: una afirmación comprobable, una dudosa y una que parezca inventada.",
        "Buscá una fuente oficial o un archivo local que confirme o refute la primera afirmación.",
        "Completá la tabla y compartí una conclusión con el grupo."
      ],
      deliverable: "Tabla con tres afirmaciones clasificadas y una conclusión breve.",
      criteria: [
        "Cada afirmación tiene una fuente o un intento de verificación concreto.",
        "Se distingue “comprobado”, “dudoso” y “refutado”.",
        "La conclusión explica qué haría falta para confiar en la respuesta."
      ],
      rubric: [
        { criterion: "Evidencia", indicator: "Cita documento, archivo o comando concreto; no usa “me parece”." },
        { criterion: "Clasificación", indicator: "Distingue hecho comprobado, hipótesis y no verificado." },
        { criterion: "Conclusión", indicator: "Propone una forma concreta de verificar antes de usar la respuesta." }
      ],
      defend: [
        "¿Cuál afirmación resultó más difícil de verificar y por qué?",
        "¿Qué harían si no encuentran ninguna fuente confiable?",
        "¿Cómo distinguen una explicación clara de una afirmación verdadera?"
      ],
      note: "No se modifica ningún archivo ni configuración durante la práctica.",
      image: {
        src: "c1-practice-notes.webp",
        alt: "Persona tomando notas con lapicera junto a una tablet.",
        caption: "Registrar la evidencia antes de concluir."
      }
    },
    how: "Recorré los grupos y pedí que nombren una fuente concreta, no una impresión. Cerrá con la idea de que toda afirmación técnica debe poder rastrearse.",
    question: "¿Qué diferencia hay entre una respuesta que suena segura y una respuesta verificada?",
    expected: "La verificada se puede contrastar con una fuente, un archivo o una prueba; la otra solo tiene un tono convincente.",
    transition: "Cerramos la clase con una evaluación rápida de los conceptos clave."
  },
  18: {
    duration: "110–120",
    objective: "Comprobar la comprensión de los conceptos centrales de la clase 1 con retroalimentación inmediata.",
    quiz: {
      introTitle: "Evaluación rápida de la clase 1",
      intro: "Cinco preguntas para comprobar si los conceptos quedaron claros. Cada respuesta recibe una explicación; si hace falta, volvé a la diapositiva correspondiente.",
      badge: "Evaluación interactiva · 5 preguntas",
      questions: [
        {
          question: "¿Qué afirmación describe mejor la relación entre IA, machine learning y deep learning?",
          options: [
            "Son tres nombres para la misma tecnología.",
            "Deep learning es una técnica dentro de machine learning, y machine learning es una forma de construir IA.",
            "Machine learning es la tecnología que reemplaza a la inteligencia artificial.",
            "Deep learning es una etapa de la historia anterior a machine learning."
          ],
          answer: 1,
          explanation: "Es una relación de inclusión: todo deep learning es machine learning y todo machine learning es IA, pero no al revés."
        },
        {
          question: "¿Qué es un token?",
          options: [
            "Una palabra completa del diccionario.",
            "Un fragmento de texto que el modelo procesa como unidad.",
            "Una conexión física entre dos neuronas.",
            "El total de parámetros de un modelo."
          ],
          answer: 1,
          explanation: "Un token es un fragmento de texto: puede ser una palabra, parte de ella o un signo. La segmentación depende del tokenizador."
        },
        {
          question: "Durante la inferencia, el modelo…",
          options: [
            "Ajusta sus pesos con nuevos datos.",
            "Usa los pesos ya aprendidos para generar una respuesta.",
            "Reentrena su tokenizador con la conversación.",
            "Actualiza su fecha de corte."
          ],
          answer: 1,
          explanation: "Entrenar cambia pesos; inferir solo los usa. La conversación no reentrena al modelo."
        },
        {
          question: "¿Cuál de estas es una ventaja de un modelo local y un límite posible?",
          options: [
            "Ventaja: los datos quedan en el equipo. Límite: la capacidad depende del hardware disponible.",
            "Ventaja: siempre es más actualizado que un modelo en la nube. Límite: no requiere conexión.",
            "Ventaja: no necesita contexto. Límite: no puede generar texto.",
            "Ventaja: su verdad está garantizada. Límite: no puede resumir."
          ],
          answer: 0,
          explanation: "Privacidad y funcionamiento sin internet son ventajas; la capacidad está acotada por VRAM, RAM y el modelo elegido."
        },
        {
          question: "¿Qué es una alucinación?",
          options: [
            "Una respuesta que el modelo pide al usuario.",
            "Una afirmación falsa o inventada presentada con seguridad.",
            "Un error de conexión con el servidor.",
            "Una respuesta que tarda demasiado en generarse."
          ],
          answer: 1,
          explanation: "El modelo genera una continuación plausible, no una verdad verificada. Se detecta contrastando con fuentes o archivos."
        }
      ]
    },
    how: "Pedí que respondan primero de forma individual y después compartan con la persona de al lado. Usá la explicación de cada opción para cerrar dudas.",
    transition: "Para cerrar, sinteticemos las cuatro ideas que nos llevamos."
  },
  19: {
    duration: "110–120",
    objective: "Consolidar las cuatro ideas centrales y conectar con la clase 2.",
    transition: "Próxima parada: convertir una intención en un prompt claro y verificable."
  },
  20: {
    duration: "Cierre",
    objective: "Ofrecer fuentes y lecturas para profundizar sin exigir lectura previa.",
    transition: "Fin de la clase 1."
  }
};

const extra = [
  {
    after: 7,
    layout: "classify",
    kicker: "01 · Comprobación",
    title: "Clasificar para entender",
    lead: "Elegí el nivel más específico que corresponde a cada caso. Si dudás, volvé a la definición.",
    duration: "5 min",
    notes: "Pedí que justifiquen cada elección con el criterio que usaron. La dificultad central es distinguir IA sin aprendizaje de machine learning, y machine learning de deep learning.",
    objective: "Distinguir los niveles IA, machine learning, deep learning y LLM a partir de casos concretos.",
    transition: "Con esta distinción clara, pasamos a ver cómo un LLM genera texto.",
    classify: {
      instruction: "Cada caso pertenece a un nivel distinto. Probá una categoría y recibí retroalimentación.",
      buckets: ["IA", "Machine Learning", "Deep Learning", "LLM"],
      items: [
        {
          text: "El campo que estudia cómo construir sistemas capaces de realizar tareas asociadas a la inteligencia.",
          bucket: "IA",
          explanation: "Es el término paraguas: incluye enfoques con y sin aprendizaje.",
          hint: "Es el nivel más amplio de todos."
        },
        {
          text: "Un detector de spam que mejora a partir de correos etiquetados como spam o no spam.",
          bucket: "Machine Learning",
          explanation: "Aprende patrones a partir de ejemplos; no necesariamente usa redes profundas.",
          hint: "Hay aprendizaje con datos, pero no hace falta que sea profundo."
        },
        {
          text: "Una red de muchas capas que reconoce objetos en una fotografía.",
          bucket: "Deep Learning",
          explanation: "Es machine learning basado en redes neuronales profundas.",
          hint: "Pensá en qué técnica de machine learning aparece."
        },
        {
          text: "Un asistente que redacta un resumen a partir de un texto que recibe.",
          bucket: "LLM",
          explanation: "Es un modelo de lenguaje grande entrenado para generar texto.",
          hint: "Es un tipo de modelo profundo especializado en lenguaje."
        },
        {
          text: "Un sistema experto con reglas escritas a mano por especialistas médicos.",
          bucket: "IA",
          explanation: "Es IA simbólica: no aprende de datos, sigue reglas programadas.",
          hint: "Puede ser IA sin machine learning."
        }
      ],
      closing: "La clave es la inclusión: todo LLM es deep learning, todo deep learning es machine learning y todo machine learning es IA. Lo inverso no siempre es cierto."
    }
  }
];

export default buildClass({
  id: "clase-1-fundamentos",
  number: 1,
  title: "Fundamentos de IA",
  shortTitle: "Fundamentos",
  subtitle: "De la idea de inteligencia a los modelos de lenguaje: qué son, cómo funcionan y dónde fallan.",
  description:
    "Qué es la inteligencia artificial, cómo se relacionan IA, machine learning, deep learning y los LLM, y por qué toda respuesta necesita verificación.",
  duration: 120,
  level: "Introductorio",
  coverPhoto: "c1-cover-classroom.webp",
  coverAlt: "Docente frente a un aula con estudiantes y computadoras.",
  topics: ["IA · ML · DL · LLM", "Tokens y contexto", "Entrenamiento vs. inferencia", "Local vs. nube", "Alucinaciones"],
  legacy,
  enhancements,
  extra
});
