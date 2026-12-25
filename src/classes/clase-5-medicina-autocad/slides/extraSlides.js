// Diapositivas extra de la Clase 5: 4 extras con casos nuevos.
//  - after 6  -> diapositiva 7  : classify de técnicas de estudio
//  - after 16 -> diapositiva 18 : classify consulta vs. modificación
//  - after 16 -> diapositiva 19 : actividad integradora de 20 minutos
//  - after 20 -> diapositiva 24 : quiz final de 5 preguntas
// Los campos siguen el contrato de buildClass.js y de los componentes React.

export const extraSlides = [
  {
    after: 6,
    layout: "classify",
    kicker: "02 · Comprobación",
    title: "¿Qué técnica de estudio describe cada caso?",
    lead: "Para cada situación, elegí la técnica predominante. Probá y recibí retroalimentación.",
    duration: "12–20",
    notes:
      "Pedí que justifiquen con la acción concreta del caso, no con el nombre. La relectura pasiva es el distractor: parece estudiar, pero no exige recuperar.",
    objective: "Distinguir técnicas de estudio activas de la relectura pasiva y reconocer el papel del asistente.",
    transition: "Con el método de estudio claro, entramos en los datos clínicos con FHIR.",
    classify: {
      instruction: "Elegí la técnica que describe cada caso.",
      buckets: ["Recuperación activa", "Repaso espaciado", "Intercalado", "Elaboración", "Relectura pasiva"],
      items: [
        {
          text: "Cerrar los apuntes y responder de memoria cinco preguntas del tema.",
          bucket: "Recuperación activa",
          explanation: "El esfuerzo de traer la información sin mirar es lo que fortalece el recuerdo.",
          hint: "Hay un intento de recordar antes de volver al material."
        },
        {
          text: "Repasar el mismo resumen al día 0, al día 3 y al día 10.",
          bucket: "Repaso espaciado",
          explanation: "Distribuir los repasos en el tiempo mejora la retención a largo plazo.",
          hint: "La pista está en las fechas."
        },
        {
          text: "Mezclar problemas de farmacología y de anatomía en una misma sesión.",
          bucket: "Intercalado",
          explanation: "Alternar temas obliga a elegir el procedimiento adecuado en cada caso.",
          hint: "Se alternan materias o tipos de problema."
        },
        {
          text: "Explicar en voz alta por qué la insuficiencia cardíaca produce edema.",
          bucket: "Elaboración",
          explanation: "Conectar el concepto con su causa y con palabras propias es elaboración.",
          hint: "Se busca una explicación propia, no recordar literal."
        },
        {
          text: "Leer tres veces seguidas el mismo capítulo sin hacer preguntas.",
          bucket: "Relectura pasiva",
          explanation: "La relectura da familiaridad, pero no exige recuperar ni elaborar.",
          hint: "¿Qué esfuerzo cognitivo exige leer de nuevo?"
        },
        {
          text: "Convertir una tabla de fármacos en preguntas propias y contestarlas sin mirar.",
          bucket: "Recuperación activa",
          explanation: "Transformar el material en preguntas y responderlas es recuperación activa.",
          hint: "Primero se transforma, después se responde de memoria."
        }
      ],
      closing: "OpenCode puede generar las preguntas y corregirlas; el esfuerzo de recuperar lo tiene que hacer la persona."
    }
  },
  {
    after: 16,
    layout: "classify",
    kicker: "04 · Comprobación",
    title: "¿Consulta, modificación o firma?",
    lead: "Clasificá cada caso según el nivel de acción y quién responde. Probá y recibí retroalimentación.",
    duration: "64–72",
    notes:
      "Insistir en que la categoría depende de la acción real, no de la herramienta. Una herramienta oficial de escritura no vuelve aceptable una modificación sin respaldo.",
    objective: "Aplicar los tres niveles de responsabilidad a casos de medicina e ingeniería.",
    transition: "Con los niveles claros, diseñemos un flujo completo en la actividad.",
    classify: {
      instruction: "Elegí el nivel que corresponde a cada caso.",
      buckets: ["Solo consulta", "Modificación con autorización", "Responsabilidad humana no delegable"],
      items: [
        {
          text: "Contar las puertas de la capa ABERTURAS y listarlas con sus coordenadas.",
          bucket: "Solo consulta",
          explanation: "Se lee el dibujo y se devuelven datos; no hay cambio.",
          hint: "No se altera nada del dibujo."
        },
        {
          text: "Comparar dos capas de un plano contra el DWG plantilla del estudio.",
          bucket: "Solo consulta",
          explanation: "checkAutoCADObjects lee el dibujo y devuelve diferencias; no modifica.",
          hint: "Comparar produce un informe, no un cambio."
        },
        {
          text: "Mover un bloque de mobiliario 20 cm en una copia, con respaldo y revisión posterior.",
          bucket: "Modificación con autorización",
          explanation: "Cambia geometría, pero sobre copia, con respaldo y revisión: es una modificación autorizada.",
          hint: "Hay cambio de geometría y hay controles."
        },
        {
          text: "Firmar un plano para presentarlo en obra.",
          bucket: "Responsabilidad humana no delegable",
          explanation: "La firma y la aprobación profesional no se delegan en un asistente.",
          hint: "Piensa quién asume la responsabilidad legal."
        },
        {
          text: "Indicar el inicio de un antibiótico para un paciente.",
          bucket: "Responsabilidad humana no delegable",
          explanation: "La indicación de un tratamiento es un acto clínico y una decisión profesional.",
          hint: "Es una decisión clínica, no una consulta de datos."
        },
        {
          text: "Actualizar datos de análisis de pendientes en superficies Civil 3D 2027.1+ tras autorizarlo.",
          bucket: "Modificación con autorización",
          explanation: "updateAutoCADObjects es la única escritura de ese tipo y se hace sobre la sesión abierta; requiere autorización.",
          hint: "La herramienta escribe, pero es una operación muy acotada."
        },
        {
          text: "Resumir las observaciones de laboratorio de la semana con unidades y fechas.",
          bucket: "Solo consulta",
          explanation: "Resumir y ordenar datos existentes es lectura, siempre que no agregue interpretación clínica.",
          hint: "La salida es texto, pero no cambia el registro."
        }
      ],
      closing: "El nivel de acción depende de lo que se hace, no de la marca de la herramienta. La firma y la decisión siempre son humanas."
    }
  },
  {
    after: 16,
    layout: "activity",
    kicker: "04 · Actividad integradora",
    title: "Del dato clínico al plano: diseñar un flujo verificable",
    lead: "Diseñar un flujo asistido que separe consulta, modificación y supervisión humana.",
    duration: "72–92",
    notes:
      "Actividad de diseño sobre papel o pizarrón: no se conecta ningún servidor ni se modifica configuración. Circule entre parejas verificando que cada paso tenga fuente y responsable.",
    objective: "Integrar los conceptos de la clase en un flujo de trabajo verificable con niveles de acción explícitos.",
    transition: "Con los flujos diseñados, veamos aplicaciones sectoriales y validación.",
    activity: {
      tag: "Evento crítico · 20 min",
      goal: "Elegir un caso —conciliación de medicamentos o revisión de un plano— y diseñar un flujo asistido que separe consulta, modificación y supervisión humana.",
      duration: "20 minutos · en parejas o tríos",
      materials: [
        "Un caso asignado: ficha clínica sintética o pregunta sobre un plano",
        "Plantilla de flujo de 4 a 6 pasos",
        "Tabla de herramientas y permisos (lectura / escritura)",
        "Resumen de documentación de FHIR MCP, MCP oficial de Autodesk y servidores comunitarios"
      ],
      steps: [
        "Elijan uno de los dos casos y escriban la pregunta exacta que le harían al asistente.",
        "Completen la tabla: fuente de datos, herramienta y permiso (solo lectura o escritura autorizada).",
        "Dibujen un flujo de 4 a 6 pasos que termine en una verificación humana explícita.",
        "Marquen todo lo que el asistente no puede decidir y quién firma o aprueba el resultado.",
        "Intercambien con otra pareja y verifiquen que ningún paso dependa de un dato inventado."
      ],
      deliverable: "Flujo de 4 a 6 pasos con tabla de fuentes y permisos, verificación humana marcada y responsable del resultado.",
      criteria: [
        "La pregunta inicial está acotada y puede responderse con datos.",
        "Cada paso indica la fuente y el permiso de la herramienta.",
        "El flujo distingue consulta, modificación y firma humana.",
        "Se declara lo no verificado y quién revisa.",
        "No se piden datos reales ni modificaciones sin respaldo."
      ],
      rubric: [
        { criterion: "Alcance", indicator: "La pregunta y las fuentes están delimitadas; no pide «analizar todo»." },
        { criterion: "Herramientas y permisos", indicator: "Cada herramienta se asocia a lectura o a escritura autorizada." },
        { criterion: "Verificación", indicator: "Incluye un paso de contraste con la fuente y la declaración de lo no verificado." },
        { criterion: "Responsabilidad", indicator: "Nombra qué decide el asistente, qué no y quién firma o aprueba." }
      ],
      defend: [
        "¿Qué pasaría si el asistente invierte dos magnitudes o inventa una fecha?",
        "¿Qué hace que el paso de verificación sea realmente verificable?",
        "¿Por qué eligieron ese permiso para cada herramienta?"
      ],
      note: "Actividad de diseño y revisión entre pares: se trabaja con datos sintéticos y documentación. No se conecta ningún servidor real ni se modifica la configuración.",
      image: {
        src: "c5-study-group.webp",
        alt: "Grupo de estudiantes trabajando y conversando alrededor de una mesa.",
        caption: "Diseñar el flujo en equipo ayuda a detectar pasos donde falta fuente o responsable."
      }
    }
  },
  {
    after: 20,
    layout: "quiz",
    kicker: "04 · Evaluación",
    title: "Evaluación de la clase 5",
    lead: "Cinco preguntas sobre FHIR, servidores MCP, Autodesk y supervisión humana.",
    duration: "114–118",
    notes:
      "Pedí respuestas individuales primero y puesta en común después. Cada opción recibe una explicación: si fallan, vuelvan a la diapositiva correspondiente.",
    objective: "Comprobar la comprensión de los conceptos centrales de la clase 5.",
    transition: "Cerramos con límites y supervisión humana.",
    quiz: {
      introTitle: "Evaluación rápida de la clase 5",
      intro: "Cinco preguntas sobre FHIR, servidores MCP, Autodesk y responsabilidad humana. Cada respuesta recibe una explicación.",
      badge: "Evaluación interactiva · 5 preguntas",
      questions: [
        {
          question: "¿Qué recurso FHIR representa una prescripción de medicamento?",
          options: ["Patient", "Observation", "MedicationRequest", "Encounter"],
          answer: 2,
          explanation: "MedicationRequest describe la medicación prescrita: fármaco, dosis, vía y pauta. Observation guarda mediciones y resultados."
        },
        {
          question: "¿Cuál es el cliente soportado del MCP oficial de AutoCAD y Civil 3D?",
          options: [
            "OpenCode, por conexión directa al archivo DWG.",
            "Cualquier cliente que use stdio.",
            "Autodesk Assistant, dentro de AutoCAD o Civil 3D en Windows.",
            "Fusion, a través del servidor local 27182."
          ],
          answer: 2,
          explanation: "Autodesk documenta que el servidor corre dentro de Autodesk Assistant y que su cliente soportado es Autodesk Assistant. OpenCode no está admitido."
        },
        {
          question: "¿Qué hace updateAutoCADObjects en el servidor oficial de Autodesk?",
          options: [
            "Crea cotas y muros nuevos en el dibujo.",
            "Elimina capas vacías.",
            "Actualiza datos de análisis de pendientes en superficies de Civil 3D 2027.1 o posterior.",
            "Exporta el plano a PDF."
          ],
          answer: 2,
          explanation: "Es una escritura muy acotada: solo datos de análisis de pendientes en superficies de Civil 3D 2027.1 o posterior. El servidor oficial no crea geometría nueva."
        },
        {
          question: "¿Cuál es un uso aceptable de datos de pacientes en una práctica con OpenCode?",
          options: [
            "Enviar historias clínicas reales a un servicio externo para resumirlas.",
            "Trabajar con datos sintéticos o de-identificados en un entorno local, con autorización y trazabilidad.",
            "Usar datos reales si el modelo es local, sin registro.",
            "Compartir capturas de laboratorio en el chat del asistente."
          ],
          answer: 1,
          explanation: "Datos sintéticos o de-identificados, entorno local, autorización y trazabilidad. Los datos identificables no se envían a servicios externos."
        },
        {
          question: "¿Qué afirmación es correcta sobre Fusion MCP y OpenCode?",
          options: [
            "Autodesk documenta a OpenCode como cliente oficial de Fusion MCP.",
            "Fusion MCP no admite clientes HTTP: solo stdio.",
            "Fusion MCP se habilita dentro de Fusion y expone Streamable HTTP en 127.0.0.1:27182; OpenCode soporta MCP remoto por URL, pero la combinación no está documentada ni se probó en este curso.",
            "Fusion MCP permite firmar planos automáticamente."
          ],
          answer: 2,
          explanation: "Fusion MCP es oficial, local y Streamable HTTP; Autodesk menciona clientes que soportan MCP y OpenCode declara MCP remoto por URL, pero la integración no está documentada ni verificada."
        }
      ]
    }
  }
];
