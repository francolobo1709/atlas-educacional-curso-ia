import legacy from "./slides/legacySlides.js";
import { buildClass } from "../../app/buildClass.js";

const enhancements = {
  1: {
    duration: "120 min",
    objective: "Encuadrar el proyecto final: diseñar un Manager de auditoría que coordina especialistas sin modificar el proyecto auditado.",
    cover: {
      src: "c4-cover-team.webp",
      alt: "Equipo de estudiantes trabajando con laptops alrededor de una mesa."
    },
    how: "Abrí la última clase con el encuadre: hoy pasamos de leer la configuración a diseñar una propia. Todo el diseño se prueba en una carpeta aislada del curso; no se toca la configuración global de OpenCode ni proyectos existentes.",
    example: "Pensá en un equipo de auditoría: el coordinador reparte preguntas, revisa pruebas y firma un informe; no arregla el sistema mientras lo audita.",
    question: "¿Qué significa diseñar un agente que investiga mucho y modifica nada?",
    expected: "Respuestas que mencionen solo lectura, alcance acotado, evidencia, permisos y autorización explícita.",
    transition: "Veamos los cuatro objetivos de la clase y qué vamos a construir."
  },
  2: {
    duration: "00–10",
    objective: "Presentar los cuatro aprendizajes esperados y vincularlos con el proyecto final.",
    transition: "Ahora veamos cómo se distribuyen los 120 minutos."
  },
  3: {
    duration: "00–10",
    objective: "Mostrar el recorrido de la clase y ubicar el diseño, la prueba y la presentación del proyecto.",
    transition: "Empecemos por definir qué es ATLAS-MANAGER."
  },
  4: {
    layout: "photo",
    duration: "10–25",
    objective: "Definir el objetivo de ATLAS-MANAGER y distinguir qué hace de lo que requiere autorización.",
    photo: {
      src: "c4-team-laptops.webp",
      alt: "Grupo de estudiantes reunidos alrededor de una laptop y una tablet.",
      title: "¿Qué es ATLAS-MANAGER?",
      text: "Un Manager de auditoría técnica que coordina especialistas para analizar un proyecto real sin modificarlo y entrega un informe con evidencia verificable.",
      points: [
        "Recibe un objetivo y un alcance del usuario.",
        "Explora el proyecto con herramientas de solo lectura.",
        "Delega preguntas concretas y contrasta la evidencia que vuelve.",
        "Puede proponer mejoras, pero no modificar sin autorización."
      ],
      cueLabel: "Para conversar",
      cue: "¿Qué diferencia hay entre investigar un problema y modificarlo?"
    },
    how: "Hacé énfasis en la asimetría: investigar mucho, modificar nada. La autorización explícita separa diagnóstico de acción.",
    example: "Un auditor revisa libros y controles, pero no cambia los saldos por su cuenta: primero explica qué encontró y qué recomienda.",
    question: "¿Por qué un agente que audita no debería editar archivos por iniciativa propia?",
    expected: "Porque mezclar diagnóstico con intervención puede alterar el objeto auditado y destruir la evidencia.",
    transition: "Veamos cómo se organiza el equipo completo en funcionamiento."
  },
  5: {
    duration: "10–25",
    objective: "Reconocer el flujo Usuario → Manager → especialistas → informe y el rol de consolidación del Manager.",
    transition: "El diagrama nombra cinco especialistas núcleo y dos opcionales; veamos por qué."
  },
  6: {
    duration: "10–25",
    objective: "Distinguir los cinco roles núcleo y los dos opcionales, y justificar el modelo local compartido.",
    media: {
      src: "c4-team-table.webp",
      alt: "Estudiantes trabajando con laptops alrededor de una mesa de madera.",
      caption: "Cinco especialistas núcleo cubren el mínimo obligatorio; DevOps y UX/UI quedan documentados como ampliación."
    },
    transition: "Con el equipo definido, pasemos a la especificación del Manager."
  },
  7: {
    duration: "25–40",
    objective: "Leer la especificación del Manager: identidad, misión, alcance, pasos y regla de oro.",
    transition: "Los especialistas comparten un patrón base; veamos qué cambia y qué se mantiene."
  },
  8: {
    duration: "25–40",
    objective: "Entender que la especialización se logra con instrucciones, alcance y permisos, no solo cambiando de modelo.",
    media: {
      src: "c4-bw-laptop.webp",
      alt: "Persona trabajando frente a una laptop en una escena en blanco y negro."
    },
    transition: "Con el patrón de especialistas claro, veamos la matriz de permisos para modo auditoría."
  },
  9: {
    duration: "40–55",
    objective: "Leer la matriz de permisos de auditoría y contrastarla con la configuración global.",
    media: {
      src: "c4-security.webp",
      alt: "Primer plano de una placa electrónica con pistas y contactos."
    },
    transition: "Los permisos protegen el entorno; el cuerpo del Manager define cómo piensa y qué exige."
  },
  10: {
    duration: "40–55",
    objective: "Identificar las secciones mínimas del cuerpo del Manager y las frases que evitan resultados inventados.",
    transition: "Veamos dónde vive esta configuración para no tocar la instalación global."
  },
  11: {
    layout: "photo",
    duration: "40–55",
    objective: "Ubicar la configuración de proyecto dentro de una carpeta aislada y reconocer lo que no se debe tocar.",
    photo: {
      src: "c4-devices.webp",
      alt: "Persona usando una laptop y un teléfono sobre un escritorio de madera.",
      title: "Dónde se configura sin tocar lo global",
      text: "OpenCode permite agentes a nivel proyecto. La carpeta de práctica del curso es el lugar seguro para experimentar.",
      points: [
        "Todo vive en proyecto-final/: AGENTS.md, .opencode/agents/ y README.md.",
        "No se toca ~/.config/opencode/opencode.json, AGENTS.md ni los agentes globales.",
        "Toda prueba se hace dentro de la carpeta del curso, con archivos de ejemplo o en modo lectura."
      ],
      cueLabel: "Regla de la práctica",
      cue: "Si una configuración afecta a todos los proyectos, no se prueba en la carpeta del curso sin autorización."
    },
    how: "Mostrá la diferencia entre una configuración global que afecta a todo el usuario y una configuración de proyecto que solo aplica a esa carpeta.",
    example: "Practicar manejo en un auto escuela no es lo mismo que modificar el auto familiar: el entorno aislado acota el riesgo.",
    question: "¿Por qué los agentes de proyecto son adecuados para el trabajo final?",
    expected: "Porque solo aplican dentro de la carpeta del curso y dejan intacta la configuración global del equipo.",
    transition: "Ahora pasemos al contrato que usa el Manager para delegar."
  },
  12: {
    duration: "55–70",
    objective: "Reconocer los seis campos de un contrato de delegación autocontenido.",
    media: {
      src: "c4-meeting-delegation.webp",
      alt: "Personas tomando notas y revisando documentos durante una reunión de trabajo."
    },
    transition: "Veamos la plantilla completa que traduce esos campos a un pedido real."
  },
  13: {
    duration: "55–70",
    objective: "Leer una plantilla de pedido a especialista y distinguir una pregunta verificable de una vaga.",
    transition: "Con el pedido claro, veamos cómo se organiza el informe que devuelve el Manager."
  },
  14: {
    duration: "55–70",
    objective: "Comprender las seis secciones del informe y la diferencia entre evidencia y opinión.",
    media: {
      src: "c4-old-books.webp",
      alt: "Estantes de una biblioteca llenos de libros antiguos de distintos colores."
    },
    transition: "Si un especialista falla o se contradice, el protocolo debe impedir que el Manager invente."
  },
  15: {
    duration: "55–70",
    objective: "Aplicar el protocolo de fallas: registrar, reintentar una vez, informar el bloqueo y pedir segunda revisión.",
    transition: "Veamos cómo se traduce todo esto en un plan de pruebas repetible."
  },
  16: {
    duration: "70–85",
    objective: "Diseñar casos de prueba que verifiquen herramientas reales, ausencia de escritura, secretos protegidos y alcance.",
    media: {
      src: "c4-architecture-collab.webp",
      alt: "Personas señalando una laptop y trabajando juntas sobre un proyecto."
    },
    transition: "Ahora completen el contrato de delegación en el evento crítico."
  },
  17: {
    duration: "100–110",
    objective: "Organizar el proyecto final: entregables, condición de aislamiento y presentación de cinco minutos.",
    media: {
      src: "c4-final-lecture.webp",
      alt: "Docente frente a un grupo de estudiantes en un aula con pizarrón."
    },
    transition: "Veamos con qué criterios se evalúa el proyecto."
  },
  18: {
    duration: "100–110",
    objective: "Aplicar la rúbrica del proyecto final y reconocer las señales insuficientes.",
    transition: "La seguridad y la autorización son el límite que no se negocia."
  },
  19: {
    duration: "100–110",
    objective: "Distinguir lo que el agente puede hacer siempre de lo que requiere autorización explícita.",
    transition: "Cerramos con una evaluación rápida de la clase y del curso."
  },
  20: {
    duration: "110–120",
    objective: "Comprobar la comprensión de ATLAS-MANAGER, delegación, permisos, pruebas y seguridad.",
    quiz: {
      introTitle: "Evaluación rápida de la clase 4",
      intro: "Cinco preguntas sobre el diseño de ATLAS-MANAGER, la delegación, los permisos y la evidencia. Cada respuesta recibe una explicación.",
      badge: "Evaluación interactiva · 5 preguntas",
      questions: [
        {
          question: "¿Cuál es el objetivo principal de ATLAS-MANAGER?",
          options: [
            "Modificar proyectos automáticamente para corregir todos los errores.",
            "Coordinar especialistas para auditar un proyecto en modo lectura y entregar un informe con evidencia verificable.",
            "Reemplazar a los docentes en la corrección de los trabajos prácticos.",
            "Instalar modelos y dependencias sin pedir autorización."
          ],
          answer: 1,
          explanation: "ATLAS-MANAGER investiga, delega y consolida evidencia. Puede proponer mejoras, pero no modificar sin autorización."
        },
        {
          question: "¿Qué afirma correctamente la matriz de permisos para modo auditoría?",
          options: [
            "El Manager puede editar archivos si el cambio es pequeño.",
            "Los especialistas pueden crear subagentes para terminar antes.",
            "La edición está en deny, los secretos se protegen y la delegación se limita a los especialistas declarados.",
            "Las consultas externas están siempre permitidas porque no modifican archivos."
          ],
          answer: 2,
          explanation: "La matriz busca separar auditoría de implementación: edit denegado, secretos protegidos, delegación acotada y consultas externas en ask."
        },
        {
          question: "¿Qué debe incluir un contrato de delegación?",
          options: [
            "Solo el objetivo y el nombre del especialista.",
            "Objetivo, alcance, preguntas, entregable, evidencia y restricciones.",
            "Únicamente la respuesta esperada para que el especialista no se desvíe.",
            "Una autorización verbal para modificar el proyecto si hace falta."
          ],
          answer: 1,
          explanation: "Un pedido autocontenido define qué se pregunta, dónde mirar, qué devolver, cómo probarlo y qué no hacer."
        },
        {
          question: "Si un especialista falla o devuelve una respuesta sin evidencia, ¿qué debe hacer el Manager?",
          options: [
            "Ocupar su lugar y completar el informe con suposiciones.",
            "Ignorar la falla y continuar con los demás especialistas.",
            "Registrar el error real, reintentar una vez con una tarea más pequeña y, si persiste, informar el bloqueo.",
            "Inventar una cita de archivo para que el informe quede completo."
          ],
          answer: 2,
          explanation: "No se simulan delegaciones ni resultados. Si la falla persiste, el bloqueo se declara y no se reemplaza en silencio el trabajo del especialista."
        },
        {
          question: "¿Cuál de estas afirmaciones es evidencia verificable?",
          options: [
            "El código parece tener problemas de seguridad.",
            "El especialista dijo que todo estaba bien.",
            "src/auth.js:87 compara la contraseña en texto plano; no hay uso de hash en el archivo.",
            "Probablemente funcione en producción."
          ],
          answer: 2,
          explanation: "La evidencia verificable cita archivo y línea, o una salida de comando concreta. Si algo no se pudo verificar, debe declararse como NO VERIFICADO."
        }
      ]
    },
    how: "Pedí respuestas individuales y luego una puesta en común breve. Usá las explicaciones para retomar los conceptos centrales del curso.",
    transition: "Sintetizemos las cuatro ideas que nos llevamos antes de pasar a la clase 5."
  },
  21: {
    duration: "110–120",
    objective: "Consolidar los aprendizajes de las cuatro primeras clases y tender el puente hacia la clase 5.",
    transition: "Agradecé la participación y abrí espacio para preguntas finales."
  },
  22: {
    duration: "Cierre",
    objective: "Dejar referencias oficiales y buenas prácticas para profundizar.",
    transition: "Fin de la clase 4. La clase 5 aplica lo aprendido en medicina e ingeniería."
  }
};

const extra = [
  {
    after: 9,
    layout: "classify",
    kicker: "02 · Comprobación",
    title: "¿Qué permiso corresponde en modo auditoría?",
    lead: "Elegí el efecto esperado para cada acción del diseño ATLAS-MANAGER. Probá y recibí retroalimentación.",
    duration: "5 min",
    notes: "Pedí que justifiquen con la matriz de permisos y no solo con la acción. La diferencia clave: editar, leer secretos o crear subagentes está denegado; las consultas externas y los comandos no listados requieren autorización.",
    objective: "Aplicar la matriz de permisos de auditoría a acciones concretas.",
    transition: "Con los permisos claros, veamos qué debe decir el cuerpo del Manager.",
    classify: {
      instruction: "Elegí allow, ask o deny según la matriz de auditoría propuesta para ATLAS-MANAGER.",
      buckets: ["allow", "ask", "deny"],
      items: [
        {
          text: "Leer un archivo del proyecto auditado con la herramienta read.",
          bucket: "allow",
          explanation: "La inspección de solo lectura está permitida para el Manager y los especialistas.",
          hint: "No modifica nada y es necesaria para auditar."
        },
        {
          text: "Editar un archivo del proyecto para corregir un bug encontrado.",
          bucket: "deny",
          explanation: "En modo auditoría, edit está denegado para Manager y especialistas.",
          hint: "Separar auditoría de implementación es una regla central."
        },
        {
          text: "Leer un archivo .env con credenciales.",
          bucket: "deny",
          explanation: "Los secretos y archivos .env quedan explícitamente protegidos en la matriz de auditoría.",
          hint: "No se exponen credenciales ni secretos."
        },
        {
          text: "Ejecutar un comando de shell que no está en la lista blanca.",
          bucket: "ask",
          explanation: "Los comandos no listados requieren confirmación explícita. Los destructivos están directamente en deny.",
          hint: "No está prohibido de antemano, pero tampoco permitido automáticamente."
        },
        {
          text: "Consultar una URL externa con webfetch.",
          bucket: "ask",
          explanation: "Las herramientas externas piden autorización para evitar enviar datos del proyecto sin permiso.",
          hint: "Puede sacar información fuera del proyecto."
        },
        {
          text: "Un especialista intenta crear un subagente.",
          bucket: "deny",
          explanation: "Los especialistas tienen subagent: deny. Solo el Manager puede delegar en los especialistas declarados.",
          hint: "La delegación no se encadena libremente."
        }
      ],
      closing: "La matriz es más estricta que la configuración global: edit: deny, secretos protegidos, delegación acotada y consultas externas en ask."
    }
  },
  {
    after: 16,
    layout: "activity",
    kicker: "03 · Evento crítico",
    title: "Contrato de delegación y evidencia",
    duration: "15 min",
    notes: "La actividad es de diseño y revisión entre pares: no se ejecuta ningún cambio ni se modifican archivos. Verificá que cada pregunta pueda responderse con archivo:línea o salida de comando y que las restricciones sean explícitas.",
    objective: "Redactar un contrato de delegación autocontenido y comprobar que permite exigir evidencia verificable sin modificar el proyecto.",
    how: "Leé la consigna, el tiempo y el entregable antes de que empiecen. Pasá por las parejas pidiendo que señalen una ambigüedad en el pedido de otra pareja.",
    example: "Un pedido vago dice “revisá la seguridad”. Un pedido verificable dice “revisá la validación de campos en src/routes/users.js y citá archivo:línea por cada validación ausente; no modifiques el código”.",
    question: "¿Qué diferencia hay entre una pregunta curiosa y una pregunta auditable?",
    expected: "La auditable define alcance, entregable y evidencia; puede responderse o declararse no verificada sin inventar.",
    transition: "Con el contrato revisado, pasemos al proyecto final y su presentación.",
    activity: {
      tag: "Evento crítico · 15 min",
      goal: "Convertir un riesgo del proyecto de práctica en un contrato de delegación completo y comprobar que exige evidencia sin pedir cambios.",
      duration: "15 minutos · en parejas",
      materials: [
        "Proyecto de práctica o caso breve en pantalla",
        "Plantilla de seis campos",
        "Tabla de evidencia",
        "Acceso de solo lectura a la carpeta de práctica"
      ],
      steps: [
        "Elijan un riesgo verificable del proyecto de práctica: permisos, validación, dependencia o manejo de errores.",
        "Redacten el pedido con objetivo, alcance, preguntas, entregable, evidencia y restricciones.",
        "Revisen que cada pregunta pueda responderse con archivo:línea o salida de comando y que no se pida modificar nada.",
        "Intercambien con otra pareja y marquen una ambigüedad y una mejora concreta."
      ],
      deliverable: "Contrato de delegación completo con una pregunta de auditoría y su formato de evidencia; revisión breve de otra pareja.",
      criteria: [
        "El alcance está acotado a rutas o módulos concretos.",
        "Las preguntas son verificables y no se amplían a otros temas.",
        "Las restricciones prohíben editar, leer secretos y simular resultados.",
        "El entregable y la evidencia se pueden comprobar."
      ],
      rubric: [
        { criterion: "Alcance", indicator: "Nombra rutas, módulos o límites concretos; no dice “todo el proyecto”." },
        { criterion: "Preguntas", indicator: "Cada pregunta admite una respuesta con archivo:línea o salida verificable." },
        { criterion: "Evidencia", indicator: "Exige cita o salida y admite declarar NO VERIFICADO." },
        { criterion: "Restricciones", indicator: "Prohíbe editar, leer secretos, ejecutar escritura y simular herramientas." }
      ],
      defend: [
        "¿Qué ambigüedad detectó la otra pareja y cómo la corrigieron?",
        "¿Cómo verificarían que el especialista no modificó el proyecto?",
        "¿Qué harían si la respuesta no trae la evidencia pedida?"
      ],
      note: "Actividad de diseño y revisión entre pares: no se modifica ningún archivo ni configuración durante la práctica.",
      image: {
        src: "c4-students-library.webp",
        alt: "Estudiantes conversando y trabajando junto a estantes de una biblioteca.",
        caption: "Revisar el pedido de otra pareja ayuda a detectar supuestos y ambigüedades."
      }
    }
  }
];

export default buildClass({
  id: "clase-4-atlas-manager",
  number: 4,
  title: "ATLAS-MANAGER",
  shortTitle: "ATLAS-MANAGER",
  subtitle: "Diseño paso a paso de un agente coordinador con equipo especialista, permisos de auditoría y evidencia verificable.",
  description:
    "Cómo diseñar un Manager de auditoría en solo lectura: alcance, equipo de especialistas, permisos, contrato de delegación, pruebas y proyecto final.",
  duration: 120,
  level: "Integrador",
  coverPhoto: "c4-cover-team.webp",
  coverAlt: "Equipo de estudiantes trabajando con laptops alrededor de una mesa.",
  topics: ["ATLAS-MANAGER", "Auditoría en solo lectura", "Equipo y permisos", "Contrato de delegación", "Proyecto final"],
  legacy,
  enhancements,
  extra
});
