// Capa de enriquecimiento de la Clase 5: duración, objetivos, fotografía local y guía docente.
// No modifica legacySlides.js. Los archivos de foto viven en public/assets/fotos/ y los resuelve buildClass.
// Solo la portada declara "120 min" para que programMinutes sume exactamente 120.

export const enhancements = {
  1: {
    layout: "cover",
    duration: "120 min",
    objective:
      "Encuadrar la clase como aplicación real de OpenCode en dos dominios regulados: datos clínicos con HL7 FHIR y MCP, y dibujo técnico con Autodesk y MCP.",
    cover: {
      src: "c5-cover-medicina.webp",
      alt: "Profesional de la salud con guardapolvo y estetoscopio revisando información en un teléfono.",
      meta: "ATLAS EDUCACIONAL · Curso de Inteligencia Artificial",
      index: "Clase 5 de 5"
    },
    how: "Abrí con el encuadre: hoy usamos lo aprendido en dos terrenos donde un error se paga caro. Datos clínicos sintéticos y documentación oficial con fecha de consulta (25/12/2026).",
    example: "Un farmacéutico comparando tres listas de medicación y un ingeniero pidiendo cuántas puertas hay en una capa de un plano: los dos necesitan evidencia, no una respuesta convincente.",
    question: "¿Qué tienen en común conciliar medicamentos y revisar un plano?",
    expected: "Respuestas que mencionen fuente estructurada, herramientas acotadas, verificación del resultado y responsabilidad humana.",
    transition: "Antes de mirar soluciones, veamos cuatro problemas concretos."
  },
  2: {
    layout: "photo",
    duration: "01–03",
    objective: "Reconocer la fragmentación de la información clínica entre historia clínica, laboratorio y receta.",
    photo: {
      src: "c5-clinical-limits.webp",
      alt: "Médico con guardapolvo y estetoscopio, con los brazos cruzados.",
      text: "La historia clínica, el laboratorio y la receta describen al mismo paciente. Ninguna fuente, por separado, tiene la foto completa.",
      points: [
        "Historia clínica electrónica (EHR): encuentros, notas y órdenes.",
        "Laboratorio: valores con unidades, rangos y fechas propias.",
        "Receta y farmacia: lo que el paciente realmente toma.",
        "Alguien reconstruye la diferencia a mano, con llamados y memoria."
      ],
      cueLabel: "Para conversar",
      cue: "¿Dónde se pierde primero la información cuando un paciente pasa de un sistema a otro?"
    },
    how: "Usá la foto como disparador: el pasillo representa el tránsito entre sistemas. Pedí ejemplos de información que «queda en el medio».",
    example: "Una receta vieja en papel, un resultado de laboratorio en PDF y una nota en la historia clínica que no coinciden.",
    question: "¿Quién arma hoy la versión completa de lo que toma un paciente?",
    expected: "La persona: médico, farmacéutico o enfermería, casi siempre consultando varias fuentes.",
    transition: "El caso más concreto es la lista de medicamentos."
  },
  3: {
    layout: "content",
    duration: "03–05",
    objective: "Explicar qué problema resuelve la conciliación de medicamentos y qué parte no debe delegarse al asistente.",
    media: {
      src: "c5-study-stethoscope.webp",
      alt: "Estetoscopio y comprimidos sobre una superficie blanca.",
      caption: "Conciliar es comparar y documentar discrepancias; decidir un cambio de tratamiento es acto profesional."
    },
    how: "Marcá la diferencia entre encontrar una discrepancia (lectura) y resolverla (decisión clínica). El caso es inventado.",
    example: "Enalapril 10 mg cada 12 h en la epicrisis y 5 mg cada 24 h en la última receta: el asistente señala la diferencia, no elige.",
    question: "¿Qué debería devolver el asistente para que la discrepancia sea útil y verificable?",
    expected: "Las dos fuentes, la fecha, el documento y la discrepancia explícita.",
    transition: "La ingeniería tiene un problema hermano: un plano grande con preguntas puntuales."
  },
  4: {
    layout: "content",
    duration: "05–07",
    objective: "Comprender por qué consultar un dibujo abierto con herramientas tipadas cambia la revisión respecto de mirar una imagen.",
    media: {
      src: "c5-construction-site.webp",
      alt: "Vista de una obra en construcción con grúas y estructuras.",
      caption: "Un plano es un dato estructurado: capas, bloques, estilos y entidades que se pueden consultar."
    },
    how: "Pedí que imaginen el DWG como una base de datos dibujada. La pregunta puntual se responde consultando, no recorriendo todo.",
    example: "«¿Cuántas puertas hay en la capa ABERTURAS?» admite una consulta; «¿este plano cumple la plantilla?» admite una comparación.",
    question: "¿Qué diferencia hay entre leer entidades y ver una captura del plano?",
    expected: "Las entidades tienen tipo, propiedades y capa consultables; la imagen solo muestra píxeles.",
    transition: "Antes de decidir qué puede hacer la IA, distingamos tres niveles de acción."
  },
  5: {
    layout: "content",
    duration: "07–10",
    objective: "Distinguir consulta, modificación y firma como tres niveles distintos de responsabilidad.",
    media: {
      src: "c5-drafting-table.webp",
      alt: "Mesa de dibujo técnico con planos y herramientas de delineación.",
      caption: "La firma de un plano y la firma de una indicación clínica no se delegan en un software."
    },
    how: "Recorré la tabla por filas y marcá la última columna: quién responde. Es la idea que ordena el resto de la clase.",
    example: "Contar puertas es consulta; mover un bloque es modificación; aprobar el plano para obra es firma.",
    question: "¿Por qué el hecho de que una herramienta permita escribir no convierte la escritura en aceptable?",
    expected: "Porque el permiso lo definen el cliente y la persona: capacidad técnica no es autorización.",
    transition: "Con los cuatro problemas y los tres niveles, sintetizamos el método común."
  },
  6: {
    layout: "photo",
    duration: "10–12",
    objective: "Sintetizar el método que se aplica igual en medicina y en ingeniería.",
    photo: {
      src: "c5-engineering-safety.webp",
      alt: "Primer plano de una profesional con gafas de seguridad en un entorno técnico.",
      text: "Medicina e ingeniería parecen lejanas, pero el trabajo asistido se ordena con las mismas cuatro reglas.",
      points: [
        "Contexto explícito: qué fuentes entran y cuáles no.",
        "Herramienta acotada: lectura por defecto, escritura solo con permiso.",
        "Verificación con evidencia: cada afirmación vuelve a su fuente o al dibujo.",
        "Autorización humana: la decisión clínica y la firma del plano no se delegan."
      ],
      cueLabel: "Para conversar",
      cue: "¿Cuál de las cuatro reglas cuesta más cuando hay apuro?"
    },
    how: "Sintetizá y pedí que den un ejemplo de cada regla en su propia disciplina antes de la práctica.",
    example: "Un cambio de dosis en un registro clínico o el movimiento de entidades en un plano: ambos exigen respaldo y revisión.",
    question: "¿Cuál de las cuatro reglas detecta antes un error grave?",
    expected: "La autorización humana y la verificación con evidencia; el contexto evita errores de entrada.",
    transition: "Clasifiquemos técnicas de estudio y después entramos en FHIR."
  },
  7: {
    layout: "content",
    duration: "20–24",
    objective: "Reconocer los cuatro recursos FHIR usados en la clase y los campos que hacen interpretable un dato.",
    media: {
      src: "c5-anatomy-heart.webp",
      alt: "Modelo anatómico de un corazón sobre una mesa de estudio.",
      caption: "Cada recurso FHIR es una pieza con forma estándar: si el dato no está en el recurso, no existe para el sistema."
    },
    how: "Explicá FHIR como estándar de interoperabilidad de HL7, no como IA. Mostrá el JSON sintético y preguntá qué falta: probablemente rango y contexto.",
    example: "Un valor de glucosa sin unidad ni fecha no permite comparar ni interpretar.",
    question: "¿Qué campos convierten un número en un resultado de laboratorio?",
    expected: "Unidad, fecha, rango de referencia, estado y el recurso que identifica al paciente.",
    transition: "Ese modelo de datos se expone al asistente mediante un servidor MCP."
  },
  8: {
    layout: "content",
    duration: "24–28",
    objective: "Identificar las herramientas reales de un FHIR MCP Server y las condiciones de autorización y transporte.",
    how: "Mostrá la captura de consentimiento: antes de leer datos hay autorización explícita. Aclarar que el cliente de la captura es VS Code con GitHub Copilot, no OpenCode.",
    example: "El servidor WSO2 declara transportes stdio, SSE y Streamable HTTP y autorización SMART-on-FHIR; expone get_capabilities, search, read, create, update, delete y get_user.",
    question: "¿Qué diferencia hay entre search y read?",
    expected: "search busca recursos por parámetros; read trae uno por tipo e identificador.",
    transition: "Veamos el flujo completo en una demo real con otro cliente."
  },
  9: {
    layout: "content",
    duration: "28–32",
    objective: "Observar un cliente MCP consultando un servidor FHIR y distinguir lo que demuestra del cliente que usa.",
    how: "Antes de reproducir el video, pedí que anoten qué herramientas aparecen. Después contrasten con la diapositiva anterior.",
    example: "TheMomentumAI usa Claude contra un FHIR MCP sobre Medplum con un caso de cefalea.",
    question: "¿Qué nos muestra el video y qué no nos dice sobre OpenCode?",
    expected: "Muestra el patrón de cliente MCP + FHIR; no prueba nada sobre OpenCode, que es otro cliente.",
    transition: "Del caso individual pasemos a un flujo completo con varios agentes."
  },
  10: {
    layout: "content",
    duration: "32–36",
    objective: "Describir el flujo de MedRecon y ubicar el borrador para revisión profesional como salida del sistema.",
    how: "Recorré el flujo y nombrá las 8 herramientas. Marcá que no usa OpenCode y que no es un dispositivo médico.",
    example: "get_medications, check_interactions, lookup_drug_info, check_allergies, find_alternatives, validate_dose, reconcile_lists, generate_fhir_output.",
    question: "¿Por qué la salida es un borrador y no una decisión?",
    expected: "Porque el sistema no asume responsabilidad clínica; la persona revisa y decide.",
    transition: "El laboratorio merece un cuidado especial con unidades y fechas."
  },
  11: {
    layout: "content",
    duration: "36–40",
    objective: "Exigir unidad, fecha, rango y contexto al leer observaciones de laboratorio, y detectar errores típicos.",
    media: {
      src: "c5-lab-dropper.webp",
      alt: "Pipeta de laboratorio junto a un frasco de vidrio con líquido.",
      caption: "Un resultado sin unidad ni rango de referencia está incompleto, aunque el número sea correcto."
    },
    how: "Con el video de 0:44, pedí que marquen en la serie temporal qué metadatos acompañan a cada valor.",
    example: "Comparar mg/dL con mmol/L o usar rangos de un laboratorio distinto induce errores de interpretación.",
    question: "¿Qué le falta a «glucosa 104» para ser interpretable?",
    expected: "Unidad, fecha, rango de referencia y contexto del paciente.",
    transition: "Aterricemos el bloque en cómo se probaría FHIR MCP con OpenCode."
  },
  12: {
    layout: "content",
    duration: "40–44",
    objective: "Proponer una configuración de OpenCode para un FHIR MCP local y explicitar que no fue probada en este equipo.",
    media: {
      src: "c5-analytics.webp",
      alt: "Pantallas con gráficos y datos de análisis en un escritorio.",
      caption: "La configuración es una propuesta documentada: puede probarse y debe verificarse antes de usarse."
    },
    how: "Mostrá el bloque JSON y aclarar: es esquema documentado de OpenCode + CLI publicada de WSO2; no se ejecutó aquí. Deshabilitar autorización solo en sandbox local.",
    example: "type local, command uvx fhir-mcp-server --transport stdio, environment con FHIR_SERVER_BASE_URL local.",
    question: "¿Por qué probar con MCP Inspector antes de conectar a OpenCode?",
    expected: "Porque aísla el servidor: si falla ahí, el problema no es OpenCode.",
    transition: "Pasamos a ingeniería: qué existe realmente del lado de Autodesk."
  },
  13: {
    layout: "content",
    duration: "44–49",
    objective: "Establecer qué es el MCP oficial de AutoCAD/Civil 3D, dónde corre y cuál es su cliente soportado; refutar la idea de que OpenCode se conecta a él.",
    media: {
      src: "c5-drafting-hands.webp",
      alt: "Manos trabajando sobre un plano técnico en un escritorio de dibujo.",
      caption: "El servidor oficial de AutoCAD/Civil 3D vive dentro de Autodesk Assistant en Windows: no es un servidor MCP genérico para cualquier cliente."
    },
    how: "Afirmá con claridad: corre dentro de Autodesk Assistant, Windows, dibujo activo, cliente soportado solo Autodesk Assistant. El video oficial de AutoCAD 2026 no muestra MCP.",
    example: "Un estudiante intenta conectar OpenCode al MCP oficial de AutoCAD: no está soportado por Autodesk.",
    question: "¿Qué habría que verificar antes de prometer una integración de OpenCode con un servidor MCP de terceros?",
    expected: "Que el servidor documente aceptar clientes MCP genéricos, el transporte y el sistema operativo.",
    transition: "Veamos exactamente las herramientas y configuraciones de ese servidor oficial."
  },
  14: {
    layout: "content",
    duration: "49–54",
    objective: "Leer las siete herramientas oficiales y distinguir las dos configuraciones (Default y Civil 3D).",
    how: "Recorré la tabla y remarcá tres precisiones: la consulta usa por defecto la selección del lienzo; updateAutoCADObjects es solo pendientes en superficies Civil 3D 2027.1+; MCPCONFIG muestra lo habilitado.",
    example: "queryAutoCADObjects con context: drawing para todo el dibujo; checkAutoCADObjects compara contra un DWG plantilla.",
    question: "¿Qué herramientas de escritura tiene el modo Civil 3D?",
    expected: "updateAutoCADObjects y civil3dQueryModifyStyles; el modo Default no agrega escritura.",
    transition: "El MCP oficial de AutoCAD no es para OpenCode. Veamos el que sí podría serlo."
  },
  15: {
    layout: "content",
    duration: "54–59",
    objective: "Analizar Fusion MCP oficial como candidato compatible con OpenCode y separar hecho documentado de hipótesis.",
    media: {
      src: "c5-engineering-lab.webp",
      alt: "Persona trabajando en un laboratorio de ingeniería con equipos y computadoras.",
      caption: "Fusion expone un servidor MCP local por Streamable HTTP; OpenCode es un cliente posible, todavía no verificado."
    },
    how: "Leé la lista de hechos y después la tarjeta de hipótesis. Es el único servidor de Autodesk documentado para clientes HTTP genéricos, pero OpenCode no aparece nombrado.",
    example: "Endpoint http://127.0.0.1:27182/mcp; se activa en Fusion Preferencias > General > API; requiere Fusion abierto.",
    question: "¿Qué evidencia confirma y qué evidencia falta para decir «OpenCode funciona con Fusion MCP»?",
    expected: "Confirma que Fusion acepta clientes Streamable HTTP; falta probarlo con OpenCode. No hay instalación de Fusion en este equipo.",
    transition: "Si Fusion no está disponible, existen servidores comunitarios para AutoCAD 2026."
  },
  16: {
    layout: "content",
    duration: "59–64",
    objective: "Comparar servidores comunitarios de AutoCAD 2026 y evaluar sus riesgos.",
    media: {
      src: "c5-electronics.webp",
      alt: "Manos trabajando sobre una placa electrónica con soldador y componentes.",
      caption: "Los proyectos comunitarios habilitan caminos que el oficial no ofrece; su costo es verificar y contener el riesgo."
    },
    how: "Compará los dos proyectos verificados: uno con 8 familias de herramientas y backend stdin/File IPC o DXF; otro con send_command y eval_lisp por HTTP. El video es evidencia de terceros.",
    example: "puran-water/autocad-mcp funciona en Windows con AutoCAD 2024+ o sin AutoCAD escribiendo DXF; felixalmesberger/AUTOCAD-MCP carga un plugin con NETLOAD en AutoCAD 2026.",
    question: "¿Qué riesgo tiene un servidor que ejecuta send_command o eval_lisp?",
    expected: "Puede ejecutar casi cualquier acción en el dibujo; sin respaldo y revisión, es peligroso.",
    transition: "Practiquemos: clasificación de nivel de acción y actividad integradora."
  },
  17: {
    layout: "content",
    duration: "92–98",
    objective: "Identificar aplicaciones sectoriales que cumplen el método y su condición común: fuente verificable y revisión humana.",
    how: "Pedí a cada pareja un ejemplo propio que encaje y otro que no. Reforzá la condición común del último tarjeta.",
    example: "Conciliación FHIR, revisión contra plantilla DWG, inspección de geometría en Fusion, extracción documental con datos sintéticos.",
    question: "¿Qué tienen en común las seis aplicaciones?",
    expected: "Fuente estructurada, herramientas acotadas, verificación humana y trazabilidad.",
    transition: "Veamos cómo se valida una salida clínica concreta."
  },
  18: {
    layout: "content",
    duration: "98–104",
    objective: "Aplicar criterios de validación a una salida de conciliación de medicamentos.",
    how: "Recorré la salida de ejemplo y señalá las tres marcas: fuente, evidencia y «no verificado». La captura muestra trazabilidad de herramientas en VS Code.",
    example: "Enalapril con dos dosis y dos fechas: se cita MedicationRequest 4821 y la epicrisis, y se pide revisión profesional.",
    question: "¿Qué debe hacer el asistente cuando no encuentra alergias registradas?",
    expected: "Declararlo como no verificado, no afirmar que no tiene alergias.",
    transition: "El mismo cuidado en ingeniería antes de guardar."
  },
  19: {
    layout: "content",
    duration: "104–110",
    objective: "Ejecutar una secuencia de validación de ingeniería antes de guardar un dibujo.",
    media: {
      src: "c5-technical-drawing.webp",
      alt: "Vista cenital de una persona dibujando planos técnicos con reglas y lápices.",
      caption: "Antes de guardar: copia, consulta, previsualización, comparación contra plantilla y revisión visual."
    },
    how: "Leé los seis pasos como protocolo. Remarcá que toda modificación se hace sobre copia y deja registro del antes y después.",
    example: "discoverAutoCADTypes -> queryAutoCADObjects -> checkAutoCADObjects -> revisión visual -> guardar.",
    question: "¿Por qué se guarda recién al final?",
    expected: "Porque lo guardado pierde la versión anterior y no siempre es fácil de revertir.",
    transition: "Y hay casos donde la respuesta correcta es no usar el asistente."
  },
  20: {
    layout: "content",
    duration: "110–114",
    objective: "Reconocer los límites de uso y consultar las fuentes verificadas que respaldan la clase.",
    how: "Leé las listas «no usar / sí usar» y mostrá las fuentes con fecha de consulta. Explicá que la documentación de Autodesk puede cambiar por estar en vista previa.",
    example: "Usar datos sintéticos en local y revisar citas; no conectar OpenCode al MCP oficial de AutoCAD ni modificar geometría sin respaldo.",
    question: "¿Por qué no se puede afirmar que OpenCode se conecta al MCP oficial de AutoCAD?",
    expected: "Porque Autodesk documenta solo Autodesk Assistant como cliente soportado.",
    transition: "Cerramos con la evaluación y el cierre del curso."
  },
  21: {
    layout: "content",
    duration: "118–120",
    objective: "Consolidar el reparto entre asistente y persona y cerrar el curso.",
    how: "Leé las tres tarjetas y terminá con la frase de cierre. Pedí que cada persona escriba una regla personal para usar IA.",
    example: "«Si un flujo no se puede verificar ni revertir, no está listo para producción».",
    question: "¿Qué se llevan de las cinco clases para su trabajo o estudio?",
    expected: "Respuestas que mencionen verificación, autorización, límites y responsabilidad humana.",
    transition: "Fin de la clase 5 y del curso."
  }
};
