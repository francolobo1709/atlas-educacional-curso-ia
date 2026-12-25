import legacy from "./slides/legacySlides.js";
import { buildClass } from "../../app/buildClass.js";

const enhancements = {
  1: {
    duration: "120 min",
    objective: "Encuadrar OpenCode como cliente de agentes y presentar la configuración real que se leerá sin modificarla.",
    cover: {
      src: "c3-cover-servers.webp",
      alt: "Pasillo de racks de servidores iluminados con luz azul."
    },
    how: "Abrí con una idea: hasta ahora usamos la IA como usuarios; hoy miramos la cocina. Todo lo que se muestra es la configuración real de este equipo, verificada en modo solo lectura.",
    example: "Un auto no es solo el motor: también tiene dirección, frenos, tablero y reglas de tránsito. OpenCode es el tablero y el sistema que conecta las piezas.",
    question: "¿Qué creen que hay entre escribir un prompt en una interfaz y que un agente actúe sobre archivos?",
    expected: "Respuestas que mencionen configuración, herramientas, permisos, contexto y un agente que coordina.",
    transition: "Veamos los objetivos de la clase y qué vamos a poder leer al final."
  },
  2: {
    duration: "00–10",
    objective: "Presentar los cuatro aprendizajes esperados de la clase 3.",
    photo: {
      src: "c3-office-team.webp",
      alt: "Equipo de trabajo conversando alrededor de una mesa en una oficina abierta.",
      title: "Qué vas a poder leer y explicar",
      text: "Al terminar la clase vas a poder mirar una instalación de OpenCode y entender quién hace qué, con qué modelo y bajo qué permisos.",
      points: [
        "Explicar qué es un cliente de agentes y cómo conecta modelos, herramientas y permisos.",
        "Ubicar los archivos globales y de proyecto donde se declara la configuración.",
        "Distinguir un agente principal de un subagente y reconocer sus límites.",
        "Leer reglas allow, ask y deny, entender el orden y detectar datos protegidos."
      ],
      cueLabel: "Para conversar",
      cue: "¿Qué diferencia hay entre un modelo y un agente?"
    },
    transition: "Veamos el mapa de los 120 minutos."
  },
  3: {
    duration: "00–10",
    objective: "Mostrar el recorrido de la clase y la alternancia entre lectura, demostración y práctica.",
    transition: "Empecemos por definir qué es OpenCode."
  },
  4: {
    duration: "10–25",
    objective: "Entender OpenCode como orquestador de modelos, herramientas, sesiones y permisos.",
    photo: {
      src: "c3-opencode-laptop.webp",
      alt: "Persona señalando la pantalla de una laptop.",
      title: "OpenCode no es el modelo: es el orquestador",
      text: "El modelo genera texto y decisiones. OpenCode lo conecta con archivos, comandos, permisos y sesiones.",
      points: [
        "Usuario → OpenCode → modelo → herramientas.",
        "Decide qué contexto entrega, qué herramientas habilita y cuándo delega en un subagente.",
        "Su configuración es declarativa: proveedores, modelos, agentes y permisos viven en archivos."
      ],
      cueLabel: "Para conversar",
      cue: "Si OpenCode no es el modelo, ¿qué parte del comportamiento del agente se define afuera del modelo?"
    },
    transition: "Esa configuración declarativa vive en dos niveles: global y de proyecto."
  },
  5: {
    duration: "10–25",
    objective: "Ubicar los archivos globales y de proyecto y distinguir qué define cada nivel.",
    transition: "Veamos qué corre realmente en este equipo."
  },
  6: {
    duration: "25–40",
    objective: "Leer con evidencia versiones, hardware, modelos disponibles y su asignación actual.",
    media: {
      src: "c3-server-people.webp",
      alt: "Dos personas trabajando junto a racks de servidores en un pasillo.",
      caption: "OpenCode, Ollama y los modelos locales: lo que está instalado se puede verificar."
    },
    transition: "La historia de un modelo retirado nos deja una lección de ingeniería."
  },
  7: {
    duration: "25–40",
    objective: "Comprender que anunciar soporte de herramientas no equivale a emitir tool_calls reales.",
    transition: "Con las herramientas claras, definamos qué es un agente en OpenCode."
  },
  8: {
    duration: "40–55",
    objective: "Distinguir los cuatro componentes de un agente: instrucciones, modelo, herramientas y límites.",
    transition: "Veamos cómo se ve esa definición en un archivo real."
  },
  9: {
    duration: "40–55",
    objective: "Leer el frontmatter y el cuerpo de un archivo de agente en OpenCode.",
    media: {
      src: "c3-code-desk.webp",
      alt: "Laptop con código sobre un escritorio ordenado junto a una ventana.",
      caption: "Un agente es un Markdown con encabezado YAML y un cuerpo de instrucciones."
    },
    transition: "Con la anatomía clara, veamos el roster real de la instalación."
  },
  10: {
    duration: "40–55",
    objective: "Identificar los ocho agentes reales: manager principal y siete especialistas.",
    media: {
      src: "c3-computer-lab.webp",
      alt: "Estudiantes trabajando con computadoras en un laboratorio.",
      caption: "Un Manager principal y siete especialistas locales: el roster se verifica con opencode debug agents."
    },
    transition: "El Manager no resuelve todo solo: delega en los especialistas."
  },
  11: {
    duration: "40–55",
    objective: "Entender cómo el Manager delega en subagentes y cómo contrasta la evidencia que vuelve.",
    photo: {
      src: "c3-agents-meeting.webp",
      alt: "Equipo de personas reunidas frente a una mesa de trabajo.",
      title: "El Manager no resuelve todo solo",
      text: "Deriva partes acotadas a especialistas y luego contrasta lo que vuelve. Cada subagente trabaja con su propio contexto.",
      points: [
        "Manager: entiende el objetivo, planifica, delega y consolida.",
        "Subagente: sesión hija con contexto propio que devuelve evidencia.",
        "Profundidad 1: el Manager puede delegar; los especialistas no crean otros subagentes.",
        "La evidencia vuelve con rutas, hallazgos, riesgos y límites."
      ],
      cueLabel: "Para conversar",
      cue: "¿Qué ventaja tiene que el subagente no herede automáticamente toda la conversación del Manager?"
    },
    transition: "Veamos quién puede delegar y quién no en esta instalación."
  },
  12: {
    duration: "40–55",
    objective: "Rastrear el permiso de delegación del Manager y las restricciones de los especialistas.",
    transition: "Para entender los permisos, primero veamos qué herramientas existen."
  },
  13: {
    duration: "55–70",
    objective: "Reconocer las herramientas disponibles y entender que cada una pasa por una regla de permiso.",
    media: {
      src: "c3-devices.webp",
      alt: "Teléfono inteligente con aplicaciones sobre un escritorio claro.",
      caption: "Cada herramienta es una capacidad acotada: leer, buscar, consultar, ejecutar, editar o delegar."
    },
    transition: "Las reglas de permiso no son una lista desordenada: se evalúan en secuencia."
  },
  14: {
    duration: "55–70",
    objective: "Comprender que las reglas de permiso se evalúan en orden y gana la última coincidencia.",
    transition: "Veamos el resumen de las reglas reales de esta instalación."
  },
  15: {
    duration: "55–70",
    objective: "Leer los permisos globales y de agentes y anticipar su efecto práctico.",
    transition: "Pongamos a prueba las reglas con casos concretos."
  },
  16: {
    duration: "55–70",
    objective: "Reconocer listas blancas, listas negras y protección de archivos sensibles en shell.",
    transition: "Las reglas también protegen el contexto y los archivos que el agente lee."
  },
  17: {
    duration: "70–85",
    objective: "Entender cómo se combinan AGENTS.md, contexto de sesión y compactación.",
    transition: "MCP conecta documentación y herramientas externas; veamos cómo está configurado."
  },
  18: {
    duration: "85–95",
    objective: "Explicar MCP y verificar el estado de Context7 sin tocar archivos.",
    transition: "Veamos la instalación en vivo con comandos de solo lectura."
  },
  19: {
    duration: "95–110",
    objective: "Observar comandos de solo lectura y contrastar la salida con la configuración estudiada.",
    photo: {
      src: "c3-practice-conference.webp",
      alt: "Persona exponiendo frente a un grupo en una sala de conferencias.",
      title: "Ver la instalación sin tocar nada",
      text: "La demostración usa comandos de lectura para comprobar versiones, modelos, MCP y agentes. La evidencia se lee antes de concluir.",
      points: [
        "opencode --version → versión instalada.",
        "ollama list → modelos locales disponibles.",
        "opencode mcp list → estado de Context7.",
        "opencode debug agents → Manager y especialistas reconocidos."
      ],
      cueLabel: "Regla de la demo",
      cue: "No se modifica configuración, no se instalan modelos y no se exponen datos sensibles."
    },
    transition: "Ahora completen la matriz de roles, modelos y permisos."
  },
  20: {
    duration: "95–110",
    objective: "Construir una matriz de roles, modelos y permisos y justificar qué especialistas usarían para auditar.",
    activity: {
      tag: "Evento crítico · 15 min",
      goal: "Leer la instalación real, ordenar la información de los ocho agentes y justificar qué especialistas usarían para auditar este curso.",
      duration: "15 minutos · en parejas",
      materials: ["Resumen de los ocho agentes", "Tabla matriz en papel o archivo", "Acceso de lectura a la configuración"],
      steps: [
        "Abran o reciban el resumen de los ocho agentes de la instalación.",
        "Completen la matriz: agente, modo, modelo, pasos, restricción clave y para qué sirve.",
        "Marquen con una estrella los dos agentes que usarían para auditar este curso y justifiquen por qué.",
        "Escriban una pregunta que le harían al Manager para que delegue en un especialista."
      ],
      deliverable: "Matriz completa de ocho agentes, dos especialistas elegidos con justificación y una pregunta de delegación.",
      criteria: [
        "La matriz distingue Manager, especialistas y restricciones.",
        "La elección de especialistas se vincula con el tipo de auditoría.",
        "La pregunta de delegación incluye objetivo, alcance y entregable."
      ],
      rubric: [
        { criterion: "Lectura de configuración", indicator: "Modo, modelo, pasos y restricciones son correctos y trazables." },
        { criterion: "Justificación", indicator: "Explica por qué esos roles cubren la auditoría pedida." },
        { criterion: "Delegación", indicator: "El pedido es acotado, verificable y no pide cambios." }
      ],
      defend: [
        "¿Por qué eligieron esos dos especialistas y no otros?",
        "¿Qué restricción de permisos tiene el Manager y cómo la verificaron?",
        "¿Qué le pedirían al Manager que no debería hacer?"
      ],
      note: "Toda la actividad se hace en modo lectura. No se edita la configuración global ni los agentes.",
      image: {
        src: "c3-notebook.webp",
        alt: "Persona escribiendo una matriz en un cuaderno con lapicera.",
        caption: "Ordenar la configuración en una matriz ayuda a detectar límites."
      }
    },
    how: "Recorré las parejas y pedí que señalen en qué archivo o campo vieron cada dato. No aceptes afirmaciones sin fuente.",
    question: "¿Qué columna de la matriz les resultó más difícil de completar y por qué?",
    expected: "Probablemente permisos o pasos, porque exige distinguir reglas globales y de agente.",
    transition: "Cerramos la clase con una evaluación rápida."
  },
  21: {
    duration: "110–120",
    objective: "Comprobar la comprensión de OpenCode, agentes, permisos y MCP.",
    quiz: {
      introTitle: "Evaluación rápida de la clase 3",
      intro: "Cinco preguntas sobre OpenCode, configuración, agentes, permisos y MCP. Cada respuesta recibe una explicación.",
      badge: "Evaluación interactiva · 5 preguntas",
      questions: [
        {
          question: "¿Cuál es la diferencia entre un modelo y un agente de OpenCode?",
          options: [
            "Son lo mismo: el agente es el nombre comercial del modelo.",
            "El modelo genera texto y decisiones; el agente es un rol configurado con instrucciones, herramientas, permisos y límites.",
            "El agente es un archivo de configuración y el modelo es un subagente.",
            "El modelo solo se usa en la nube y el agente solo en local."
          ],
          answer: 1,
          explanation: "El agente combina instrucciones, modelo, herramientas y permisos. Dos agentes pueden usar el mismo modelo y comportarse distinto."
        },
        {
          question: "¿Qué significa que en los permisos gane la “última regla coincidente”?",
          options: [
            "Solo se aplica la primera regla del archivo global.",
            "Las reglas se evalúan en orden y la última que coincide con la acción decide el efecto.",
            "Todas las reglas se suman y se ejecuta la más permisiva.",
            "El usuario elige la regla en cada consulta."
          ],
          answer: 1,
          explanation: "Las reglas se recorren en orden. Una regla posterior y coincidente puede endurecer o habilitar una acción."
        },
        {
          question: "¿Por qué los especialistas tienen edit: deny y qué pueden hacer igual?",
          options: [
            "No pueden hacer nada: el agente queda deshabilitado.",
            "No editan archivos directamente, pero pueden leer, buscar, diagnosticar, proponer y entregar evidencia.",
            "Solo pueden editar archivos dentro de su carpeta.",
            "Pueden editar si el Manager se lo pide."
          ],
          answer: 1,
          explanation: "La restricción busca separar auditoría de implementación. El especialista analiza y propone; no modifica el proyecto."
        },
        {
          question: "¿Qué es un subagente y por qué recibe contexto propio?",
          options: [
            "Es un modelo más chico que no puede usar herramientas.",
            "Es un agente delegado que trabaja en segundo plano con el pedido que recibe, sin heredar automáticamente toda la conversación del Manager.",
            "Es un archivo AGENTS.md que se inyecta en cada sesión.",
            "Es un servidor MCP que responde consultas."
          ],
          answer: 1,
          explanation: "El subagente arranca con un contexto acotado. Por eso el pedido debe ser autocontenido: objetivo, alcance, preguntas y entregable."
        },
        {
          question: "¿Qué aporta MCP y cómo se verifica que un servidor está conectado?",
          options: [
            "Aporta un formato de imagen; se verifica con ollama list.",
            "Estandariza la conexión con herramientas, recursos y prompts; se verifica con opencode mcp list.",
            "Reemplaza a OpenCode; se verifica con opencode --version.",
            "Es una técnica de prompting; se verifica con una rúbrica."
          ],
          answer: 1,
          explanation: "MCP es el protocolo de conexión. En esta instalación, opencode mcp list devuelve Context7 conectado."
        }
      ]
    },
    transition: "Para cerrar, sintetizemos las cinco ideas centrales."
  },
  22: {
    duration: "110–120",
    objective: "Consolidar los conceptos clave de OpenCode y agentes y conectar con el proyecto final.",
    transition: "Próxima clase: diseñamos ATLAS-MANAGER completo en una carpeta aislada."
  },
  23: {
    duration: "Cierre",
    objective: "Dejar documentación oficial y estándares para profundizar.",
    transition: "Fin de la clase 3."
  }
};

const extra = [
  {
    after: 15,
    layout: "classify",
    kicker: "04 · Comprobación",
    title: "¿Allow, ask o deny?",
    lead: "Para cada acción, elegí el efecto que corresponde a las reglas globales de esta instalación. Probá y recibí retroalimentación.",
    duration: "5 min",
    notes: "Pedí que justifiquen con la regla o el archivo. La trampa es leer solo la acción y no el contexto: los especialistas además tienen edit: deny.",
    objective: "Aplicar el modelo de permisos allow, ask y deny a casos concretos.",
    transition: "Con las reglas claras, veamos cómo se protegen comandos y secretos.",
    classify: {
      instruction: "Elegí el efecto que corresponde a cada acción en la configuración global.",
      buckets: ["allow", "ask", "deny"],
      items: [
        {
          text: "Leer un archivo del proyecto con la herramienta read.",
          bucket: "allow",
          explanation: "read, glob y grep están permitidos globalmente para inspección.",
          hint: "La inspección de solo lectura no requiere confirmación."
        },
        {
          text: "Editar un archivo usando un especialista.",
          bucket: "deny",
          explanation: "Aunque globalmente edit es ask, los especialistas tienen edit: deny.",
          hint: "Mirá también las reglas del agente, no solo las globales."
        },
        {
          text: "Ejecutar rm -rf sobre una carpeta.",
          bucket: "deny",
          explanation: "rm * está en la lista negra de comandos destructivos.",
          hint: "Los comandos destructivos están siempre denegados."
        },
        {
          text: "Cargar una skill.",
          bucket: "ask",
          explanation: "La regla global de skill es ask: requiere confirmación.",
          hint: "No está prohibido, pero no se ejecuta sin confirmación."
        },
        {
          text: "Leer un archivo .env.",
          bucket: "ask",
          explanation: "Globalmente *.env es ask; en el diseño de auditoría de la clase 4 se propone deny explícito.",
          hint: "Globalmente pide confirmación; el curso recomienda no leerlo nunca."
        },
        {
          text: "Ejecutar git push.",
          bucket: "deny",
          explanation: "git push está en la lista negra: no se publica sin autorización ni fuera de una regla explícita.",
          hint: "Publicar cambios está prohibido por la lista negra."
        },
        {
          text: "Ejecutar pwd.",
          bucket: "allow",
          explanation: "pwd está en la lista blanca de comandos de solo lectura.",
          hint: "Es un comando de lectura seguro."
        }
      ],
      closing: "Los permisos son reglas ordenadas. La última coincidencia decide, y las reglas del agente pueden endurecer las globales."
    }
  }
];

export default buildClass({
  id: "clase-3-opencode",
  number: 3,
  title: "OpenCode y agentes",
  shortTitle: "OpenCode",
  subtitle: "Qué hay detrás de la interfaz: proveedores, modelos, agentes, permisos, contexto y MCP.",
  description:
    "Cómo funciona OpenCode por dentro: configuración global y de proyecto, modelos locales, agentes y subagentes, permisos allow/ask/deny, contexto y MCP.",
  duration: 120,
  level: "Intermedio",
  coverPhoto: "c3-cover-servers.webp",
  coverAlt: "Pasillo de racks de servidores iluminados con luz azul.",
  topics: ["OpenCode", "Proveedores y modelos", "Agentes y subagentes", "Permisos", "MCP y Context7"],
  legacy,
  enhancements,
  extra
});
