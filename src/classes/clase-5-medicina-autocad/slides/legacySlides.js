// Clase 5 — OpenCode en Medicina e Ingeniería.
// 21 diapositivas base. Los 4 extras (2 classify, 1 activity, 1 quiz) viven en extraSlides.js.
// Las capturas de WSO2 provienen de la documentación de github.com/wso2/fhir-mcp-server
// (licencia Apache-2.0) y se usan como figuras didácticas: el cliente de la captura es
// GitHub Copilot en VS Code, no OpenCode.
// Datos de pacientes: todos sintéticos. Documentación de Autodesk consultada el 25/12/2026.

const BASE = (import.meta.env && import.meta.env.BASE_URL) || "./";
const shot = (file) => `${BASE}assets/fotos/${file}`;

export default [
  {
    tipo: "cover",
    kicker: "Clase 5 · 120 minutos",
    titulo: "OpenCode en Medicina e Ingeniería",
    subtitulo:
      "Dos dominios donde un error se paga caro: datos clínicos con HL7 FHIR y MCP, y dibujo técnico con Autodesk y MCP.",
    meta: "ATLAS EDUCACIONAL · Curso de Inteligencia Artificial",
    notas:
      "Última clase del curso. Encuadre: usamos lo aprendido en dominios reales. Todo lo clínico se trabaja con datos sintéticos; la documentación de Autodesk se cita con fecha de consulta (25/12/2026) porque puede cambiar. No hay instalación real de AutoCAD en esta demo: se distinguen hechos verificados, propuestas y límites."
  },
  {
    tipo: "photo",
    kicker: "01 · Problemas reales",
    titulo: "La información clínica vive en tres lugares",
    lead: "La historia clínica, el laboratorio y la receta describen al mismo paciente. Ninguna fuente, por separado, tiene la foto completa.",
    notas:
      "Preguntá al grupo qué pasa cuando esas fuentes no coinciden. La respuesta suele ser «alguien lo averigua a mano o por teléfono». Ese trabajo de reconstrucción es el problema que ataca el bloque de medicina."
  },
  {
    tipo: "content",
    kicker: "01 · Problemas reales",
    titulo: "Conciliar medicamentos entre fuentes",
    lead: "Antes de indicar, ajustar o suspender un fármaco hay que comparar lo prescrito con lo que el paciente realmente toma.",
    html: `
      <div class="grid-3">
        <div class="card">
          <div class="card-number">01</div>
          <h3>Qué es conciliar</h3>
          <p>Comparar tres listas: lo que el paciente toma, lo que se prescribió y lo que se dispensó. Buscar duplicados, dosis distintas y tratamientos abandonados.</p>
        </div>
        <div class="card">
          <div class="card-number">02</div>
          <h3>Por qué falla a mano</h3>
          <p>Nombres comerciales contra genéricos, unidades distintas, recetas de años anteriores y notas escritas a mano en la epicrisis.</p>
        </div>
        <div class="card accent">
          <div class="card-number">03</div>
          <h3>Qué se pide al asistente</h3>
          <p>Extraer, ordenar y señalar discrepancias citando la fuente. Cambiar o suspender un fármaco es una decisión del profesional.</p>
        </div>
      </div>
      <div class="callout mt-1">
        <span class="callout-label">Caso sintético</span>
        <p>Ficha ficticia: «Enalapril 10 mg cada 12 h» en la epicrisis y «Enalapril 5 mg cada 24 h» en la última receta. El asistente muestra la discrepancia con fecha y documento; no elige por su cuenta cuál vale.</p>
      </div>
    `,
    notas:
      "Marcar la diferencia entre encontrar una discrepancia (tarea de lectura) y resolverla (decisión clínica). El ejemplo es totalmente inventado: no hay paciente real."
  },
  {
    tipo: "content",
    kicker: "01 · Problemas reales",
    titulo: "Revisar un plano sin abrirlo entero",
    lead: "Un DWG real tiene capas, bloques, estilos y miles de entidades. Responder una pregunta puntual no debería exigir recorrerlo a mano.",
    html: `
      <div class="split">
        <div class="card">
          <h3>La pregunta típica</h3>
          <ul class="clean">
            <li>¿Cuántas puertas hay en la capa <em>ABERTURAS</em>?</li>
            <li>¿Qué capas están apagadas o congeladas?</li>
            <li>¿Qué textos superan una longitud razonable?</li>
            <li>¿Este plano coincide con la plantilla del estudio?</li>
          </ul>
        </div>
        <div class="card accent">
          <h3>Lo que cambia el MCP</h3>
          <p>El asistente consulta el dibujo abierto mediante herramientas tipadas: descubre tipos de objeto, consulta entidades y agrega resultados en vez de «adivinar» mirando una imagen.</p>
          <p><strong>Límite:</strong> la herramienta que use define qué puede leer y qué puede escribir.</p>
        </div>
      </div>
      <div class="callout mt-1">
        <span class="callout-label">Regla del bloque</span>
        <p>Consultar un plano es lectura. Modificar geometría es una acción con efectos: requiere permiso, respaldo y revisión humana.</p>
      </div>
    `,
    notas:
      "Conectar con la Clase 3: la herramienta es una capacidad acotada. Acá el detalle nuevo es que las herramientas de CAD trabajan sobre la sesión abierta y, a veces, sobre la selección actual del lienzo."
  },
  {
    tipo: "content",
    kicker: "01 · Problemas reales",
    titulo: "¿La IA consulta, modifica o firma?",
    lead: "Son tres niveles distintos de responsabilidad. Confundirlos es el error más caro en medicina y en ingeniería.",
    html: `
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Nivel</th><th>Qué implica</th><th>Ejemplo</th><th>Quién responde</th></tr>
          </thead>
          <tbody>
            <tr>
              <th>Consulta</th>
              <td>Leer, contar, resumir, comparar.</td>
              <td>Listar medicamentos conciliados; contar puertas por capa.</td>
              <td>La persona revisa la salida.</td>
            </tr>
            <tr>
              <th>Modificación</th>
              <td>Crear o cambiar algo con efecto.</td>
              <td>Cambiar una dosis en un registro; mover entidades en un DWG.</td>
              <td>Requiere autorización y respaldo explícitos.</td>
            </tr>
            <tr>
              <th>Firma</th>
              <td>Decidir y asumir la responsabilidad profesional.</td>
              <td>Indicar un tratamiento; aprobar un plano para obra.</td>
              <td>Solo una persona habilitada.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="callout warn mt-1">
        <span class="callout-label">Advertencia</span>
        <p>Que una herramienta permita escribir no significa que el asistente deba hacerlo. El permiso lo definen el cliente y la persona a cargo.</p>
      </div>
    `,
    notas:
      "Este es el criterio que ordena toda la clase: antes de preguntar «¿puede hacerlo?», preguntar «¿qué nivel de acción es y quién responde?»."
  },
  {
    tipo: "photo",
    kicker: "01 · Problemas reales",
    titulo: "Un método, dos dominios",
    lead: "Medicina e ingeniería parecen lejanas, pero el trabajo asistido se ordena con las mismas cuatro reglas.",
    notas:
      "Sintetizar los cuatro problemas en un método único. Pedí que den un ejemplo de cada regla en su propia disciplina antes de pasar a la práctica."
  },
  {
    tipo: "content",
    kicker: "02 · Medicina y datos clínicos",
    titulo: "FHIR: un modelo común para datos clínicos",
    lead: "HL7 FHIR define recursos con campos y búsquedas estándar. Cuatro recursos alcanzan para ordenar casi todo este bloque.",
    html: `
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Recurso</th><th>Qué representa</th><th>Campos que mirar</th></tr>
          </thead>
          <tbody>
            <tr><th><code>Patient</code></th><td>La persona</td><td>Identificadores, nombre, fecha de nacimiento.</td></tr>
            <tr><th><code>Encounter</code></th><td>Un encuentro asistencial</td><td>Fecha, motivo, profesional, ámbito.</td></tr>
            <tr><th><code>Observation</code></th><td>Mediciones y resultados</td><td>Valor, unidad, rango de referencia, fecha, estado.</td></tr>
            <tr><th><code>MedicationRequest</code></th><td>Medicación prescrita</td><td>Fármaco, dosis, vía, pauta, estado.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="code-block mt-1"><code>{ "resourceType": "Observation", "status": "final",
  "code": { "text": "Glucosa en ayunas" },
  "valueQuantity": { "value": 104, "unit": "mg/dL" },
  "effectiveDateTime": "2026-11-02" }</code></div>
      <div class="callout mt-1">
        <span class="callout-label">Regla de lectura</span>
        <p>Un valor sin unidad, fecha ni rango no es interpretable. Y un recurso bien formado puede contener un dato clínicamente falso: el formato no garantiza la verdad.</p>
      </div>
    `,
    notas:
      "Explicar que FHIR es un estándar de interoperabilidad de HL7, no una base de datos ni un modelo de IA. El JSON es ilustrativo y usa un valor inventado. Referencia: HL7 FHIR R4."
  },
  {
    tipo: "content",
    kicker: "02 · Medicina y datos clínicos",
    titulo: "FHIR MCP Server: de los recursos a las herramientas",
    lead: "WSO2 publica un servidor MCP de código abierto que expone un servidor FHIR como herramientas con nombre y parámetros.",
    html: `
      <div class="c5-plate">
        <div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Herramienta</th><th>Qué hace</th></tr>
              </thead>
              <tbody>
                <tr><th><code>get_capabilities</code></th><td>Devuelve metadatos y parámetros de búsqueda por tipo de recurso.</td></tr>
                <tr><th><code>search</code></th><td>Busca recursos FHIR; puede filtrar la respuesta con expresiones FHIRPath.</td></tr>
                <tr><th><code>read</code></th><td>Lee un recurso por tipo e identificador.</td></tr>
                <tr><th><code>create · update · delete</code></th><td>Escritura sobre el servidor FHIR: solo con autorización explícita.</td></tr>
                <tr><th><code>get_user</code></th><td>Contexto del usuario autenticado.</td></tr>
              </tbody>
            </table>
          </div>
          <p class="small mt-1">Transportes: <strong>stdio, SSE y Streamable HTTP</strong>. Autorización SMART-on-FHIR. Licencia Apache-2.0. Su documentación lo muestra con VS Code, Claude Desktop y MCP Inspector: <strong>no declara integración nativa con OpenCode</strong>. OpenCode sería un cliente MCP más, por stdio o por URL.</p>
        </div>
        <figure class="c5-shot">
          <img src="${shot("c5-wso2-consent.webp")}" alt="Captura de la documentación de WSO2: GitHub Copilot en VS Code pide consentimiento OAuth antes de acceder a un registro FHIR." loading="lazy" />
          <figcaption>Captura oficial de WSO2 (Apache-2.0). El cliente es GitHub Copilot en VS Code, no OpenCode. Muestra la autorización explícita del usuario —acceso temporal y revocable— antes de consultar datos reales.</figcaption>
        </figure>
      </div>
    `,
    notas:
      "Señalar la captura: antes de que el asistente lea un registro aparece una pantalla de consentimiento. Es el ejemplo concreto de autorización que venimos pidiendo desde la Clase 3. Aclarar que el cliente de la captura es VS Code, no OpenCode."
  },
  {
    tipo: "content",
    kicker: "02 · Medicina y datos clínicos",
    titulo: "Video · un cliente MCP consultando un FHIR real",
    lead: "El video muestra a Claude conectado a un servidor FHIR sobre Medplum. Sirve para reconocer el flujo; el cliente no es OpenCode.",
    html: `
      <div class="c5-video">
        <a class="c5-play" href="https://www.youtube.com/watch?v=-jF9eI_W7rs" target="_blank" rel="noreferrer" aria-label="Ver video en YouTube">▶</a>
        <div class="c5-video-body">
          <span class="c5-video-tag">Video · 3:01 · TheMomentumAI · 6 oct 2025</span>
          <a class="c5-video-title" href="https://www.youtube.com/watch?v=-jF9eI_W7rs" target="_blank" rel="noreferrer">FHIR MCP Server for handling medical data standards | Claude &amp; FHIR MCP &amp; Medplum EHR Demo</a>
          <p class="c5-video-watch"><strong>Qué observar:</strong> cómo el cliente descubre los recursos disponibles, ejecuta una búsqueda y recibe datos de un paciente de prueba; qué datos pide y cuáles no.</p>
        </div>
      </div>
      <div class="grid-2 mt-1">
        <div class="card">
          <h3>Qué sí sirve del video</h3>
          <ul class="clean">
            <li>La herramienta se invoca por nombre y parámetros: no hay SQL ni scraping.</li>
            <li>La respuesta queda acotada al recurso consultado.</li>
            <li>El paciente y su caso son de demostración.</li>
          </ul>
        </div>
        <div class="card accent">
          <h3>Qué no concluir</h3>
          <ul class="clean">
            <li>Que OpenCode está haciendo la demo: el cliente es Claude.</li>
            <li>Que el resumen del asistente es un consejo clínico válido.</li>
            <li>Que el servidor está conectado a datos de un hospital real.</li>
          </ul>
        </div>
      </div>
    `,
    notas:
      "Duración, autor y fecha verificados contra la metadata de YouTube el 25/12/2026. Si no hay conectividad, describir el flujo con la diapositiva anterior: consentimiento, herramientas, búsqueda, respuesta."
  },
  {
    tipo: "content",
    kicker: "02 · Medicina y datos clínicos",
    titulo: "De documentos a datos: automatizar con control",
    lead: "MedRecon encadena tres agentes que se comunican por A2A y usa un servidor MCP con 8 herramientas clínicas para conciliar medicamentos.",
    html: `
      <div class="flow">
        <div class="flow-node"><strong>Fuentes</strong><span>recetas, notas y lista del paciente</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node"><strong>3 agentes (A2A)</strong><span>orquestador, recolección, interacciones</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node"><strong>8 herramientas MCP</strong><span>medicamentos, alergias, dosis, interacciones</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node fill"><strong>Salida FHIR</strong><span>borrador para revisión profesional</span></div>
      </div>
      <div class="c5-video mt-1">
        <a class="c5-play" href="https://www.youtube.com/watch?v=9rb_1lXJxxs" target="_blank" rel="noreferrer" aria-label="Ver video en YouTube">▶</a>
        <div class="c5-video-body">
          <span class="c5-video-tag">Video · 3:00 · Diven Rastdus · 20 abr 2026</span>
          <a class="c5-video-title" href="https://www.youtube.com/watch?v=9rb_1lXJxxs" target="_blank" rel="noreferrer">MedRecon: 3-Agent Medication Reconciliation via A2A Protocol</a>
          <p class="c5-video-watch"><strong>Qué observar:</strong> cómo cada agente recibe una parte del problema, qué herramientas MCP llama y cómo el resultado final vuelve como borrador para una persona.</p>
        </div>
      </div>
      <div class="callout mt-1">
        <span class="callout-label">Alcance verificado del proyecto</span>
        <p>Es un proyecto de demostración con licencia MIT (TypeScript, HAPI FHIR R4 con 5 pacientes sintéticos, modelo Gemini 2.5 Flash). <strong>No usa OpenCode</strong>, no es un dispositivo médico certificado y no decide tratamientos.</p>
      </div>
    `,
    notas:
      "Lo importante no es la arquitectura de moda (tres agentes, A2A) sino la separación: extraer, verificar y producir un borrador. Mencionar las 8 herramientas reales: get_medications, check_interactions, lookup_drug_info, check_allergies, find_alternatives, validate_dose, reconcile_lists, generate_fhir_output."
  },
  {
    tipo: "content",
    kicker: "02 · Medicina y datos clínicos",
    titulo: "Laboratorio y evolución: leer Observation sin inventar",
    lead: "Un resultado de laboratorio solo significa algo con unidad, fecha, rango de referencia y contexto del paciente.",
    html: `
      <div class="grid-2">
        <div class="card">
          <h3>Lo que la respuesta debe mostrar</h3>
          <ul class="clean">
            <li>Valor y unidad, tal como figuran en el recurso.</li>
            <li>Fecha de la medición y estado del resultado.</li>
            <li>Rango de referencia del laboratorio que lo produjo.</li>
            <li>Serie temporal cuando se pide la evolución.</li>
          </ul>
        </div>
        <div class="card">
          <h3>Errores típicos</h3>
          <ul class="clean">
            <li>Valores sin unidad o con unidades mezcladas (mg/dL y mmol/L).</li>
            <li>Comparar resultados de métodos o laboratorios distintos.</li>
            <li>Convertir una variación en diagnóstico o en recomendación de dosis.</li>
          </ul>
        </div>
      </div>
      <div class="c5-video mt-1">
        <a class="c5-play" href="https://www.youtube.com/watch?v=hoAHgEjf66M" target="_blank" rel="noreferrer" aria-label="Ver video en YouTube">▶</a>
        <div class="c5-video-body">
          <span class="c5-video-tag">Video · 0:44 · TheMomentumAI · 6 oct 2025</span>
          <a class="c5-video-title" href="https://www.youtube.com/watch?v=hoAHgEjf66M" target="_blank" rel="noreferrer">FHIR MCP Server - Lab History Analysis Demo</a>
          <p class="c5-video-watch"><strong>Qué observar:</strong> la consulta pide historial de laboratorio y el cliente muestra una serie temporal; fijate si cada valor viaja con fecha, unidad y rango.</p>
        </div>
      </div>
    `,
    notas:
      "Pedir al grupo que marque en la respuesta del video qué datos faltan para interpretar un valor. Enfatizar que interpretar evolución es acto clínico."
  },
  {
    tipo: "content",
    kicker: "02 · Medicina y datos clínicos",
    titulo: "Cómo se probaría FHIR MCP con OpenCode",
    lead: "OpenCode admite servidores MCP locales por stdio y remotos por URL. Un servidor FHIR local encaja en el primer caso.",
    html: `
      <div class="code-block"><code>{
  "mcp": { "servers": { "fhir-local": {
    "type": "local",
    "command": ["uvx", "fhir-mcp-server", "--transport", "stdio"],
    "environment": {
      "FHIR_SERVER_BASE_URL": "http://localhost:8080/fhir",
      "FHIR_SERVER_DISABLE_AUTHORIZATION": "true"
    }
  } } }
}</code></div>
      <div class="grid-2 mt-1">
        <div class="card">
          <h3>Secuencia de prueba</h3>
          <ol class="steps">
            <li>Levantar un servidor FHIR R4 de prueba local (por ejemplo HAPI) con pacientes sintéticos.</li>
            <li>Probar el servidor MCP con MCP Inspector antes de conectarlo a OpenCode.</li>
            <li>Declarar el bloque <code>mcp.servers</code> y comprobar el estado con <code>opencode mcp list</code>.</li>
            <li>Pedir una consulta de solo lectura y contrastar el recurso devuelto con el servidor.</li>
          </ol>
        </div>
        <div class="card accent">
          <h3>Condiciones de seguridad</h3>
          <ul class="clean">
            <li><code>FHIR_SERVER_DISABLE_AUTHORIZATION</code> solo contra un servidor local de prueba.</li>
            <li>No usar datos identificables ni un servidor institucional en una clase.</li>
            <li>Sin <code>create</code>, <code>update</code> ni <code>delete</code> durante la práctica.</li>
          </ul>
        </div>
      </div>
      <div class="callout warn mt-1">
        <span class="callout-label">No verificado en este equipo</span>
        <p>La configuración sigue el esquema documentado de OpenCode y la CLI publicada por WSO2, pero en esta clase no se ejecutó contra un servidor FHIR real. Se presenta como propuesta a validar.</p>
      </div>
    `,
    notas:
      "Respetar la honestidad técnica: esquema documentado, no ejecutado. Si algún día se prueba, respaldar la configuración de OpenCode y usar únicamente un servidor local de sandbox."
  },
  {
    tipo: "content",
    kicker: "03 · Ingeniería y dibujo técnico",
    titulo: "AutoCAD 2026 y su MCP oficial: qué existe de verdad",
    lead: "Autodesk publica un servidor MCP para AutoCAD y Civil 3D. Corre dentro de Autodesk Assistant y su único cliente soportado es Autodesk Assistant.",
    html: `
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Punto</th><th>Estado documentado (consultado 25/12/2026)</th></tr>
          </thead>
          <tbody>
            <tr><th>Dónde corre</th><td>Localmente, dentro de Autodesk Assistant, en AutoCAD o Civil 3D sobre Windows.</td></tr>
            <tr><th>Cliente soportado</th><td><strong>Autodesk Assistant</strong>, con el asistente abierto. No figura OpenCode ni otro cliente MCP.</td></tr>
            <tr><th>Alcance</th><td>El dibujo activo: tipos de objeto, consultas, estadísticas, selección, vista, estilos y chequeo contra plantilla.</td></tr>
            <tr><th>Escritura</th><td>Disponibilidad de lectura; en Civil 3D agrega herramientas de escritura muy acotadas. En AutoCAD no hay herramientas de escritura y no crea geometría nueva.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="c5-video mt-1">
        <a class="c5-play" href="https://www.youtube.com/watch?v=N7k6DLmb5ZU" target="_blank" rel="noreferrer" aria-label="Ver video en YouTube">▶</a>
        <div class="c5-video-body">
          <span class="c5-video-tag">Video · 1:08 · AutoCAD (canal oficial) · 25 mar 2025</span>
          <a class="c5-video-title" href="https://www.youtube.com/watch?v=N7k6DLmb5ZU" target="_blank" rel="noreferrer">Introducing AutoCAD 2026: Accelerate with Faster Performance, Autodesk AI, and Connected Design</a>
          <p class="c5-video-watch"><strong>Qué observar:</strong> qué anuncia Autodesk para AutoCAD 2026 en IA y automatización. El video <em>no</em> muestra el servidor MCP ni demuestra integración con OpenCode.</p>
        </div>
      </div>
      <div class="callout warn mt-1">
        <span class="callout-label">Lección</span>
        <p>Un MCP oficial no equivale a compatible con tu cliente. Antes de prometer una integración hay que verificar el cliente admitido y el sistema operativo.</p>
      </div>
    `,
    notas:
      "Este es el punto donde más se confunde. Afirmar con claridad: el servidor oficial existe, pero está atado a Autodesk Assistant en Windows. La fuente es la ayuda oficial de Autodesk (páginas overview y tools) leída el 25/12/2026."
  },
  {
    tipo: "content",
    kicker: "03 · Ingeniería y dibujo técnico",
    titulo: "Siete herramientas y dos configuraciones",
    lead: "El servidor oficial se activa en dos modos. El modo Civil 3D es el único que agrega escritura, y es muy acotada.",
    html: `
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Herramienta</th><th>Qué hace</th></tr>
          </thead>
          <tbody>
            <tr><th><code>discoverAutoCADTypes</code></th><td>Descubre tipos de objeto y sus esquemas. Es la primera llamada recomendada.</td></tr>
            <tr><th><code>queryAutoCADObjects</code></th><td>Consulta objetos y propiedades. Por defecto usa la <strong>selección actual del lienzo</strong>; con <code>context: drawing</code> pasa al dibujo completo.</td></tr>
            <tr><th><code>aggregateAutoCADObjects</code></th><td>Cuenta y suma propiedades sobre lo seleccionado o sobre el dibujo.</td></tr>
            <tr><th><code>manipulateDrawingCanvas</code></th><td>Cambia la selección y el encuadre de la vista.</td></tr>
            <tr><th><code>checkAutoCADObjects</code></th><td>Compara el dibujo contra un DWG plantilla y devuelve las diferencias.</td></tr>
            <tr><th><code>updateAutoCADObjects</code></th><td>Solo actualiza datos de análisis de pendientes en superficies de <strong>Civil 3D 2027.1 o posterior</strong>.</td></tr>
            <tr><th><code>civil3dQueryModifyStyles</code></th><td>Consulta y modifica estilos de Civil 3D (obtener, listar, definir, modificar, copiar).</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout mt-1">
        <span class="callout-label">Configuración</span>
        <p><strong>Default</strong>: lectura y análisis. <strong>Civil 3D</strong>: Default + <code>updateAutoCADObjects</code> + <code>civil3dQueryModifyStyles</code>. El comando <code>MCPCONFIG</code> muestra qué herramientas quedaron habilitadas.</p>
      </div>
    `,
    notas:
      "Hacer notar que «modificar» aquí significa estilos y un dato de análisis de pendientes, no dibujar geometría libre. La frase de la documentación es concreta: no crear geometría nueva."
  },
  {
    tipo: "content",
    kicker: "03 · Ingeniería y dibujo técnico",
    titulo: "Fusion MCP oficial: el candidato para OpenCode",
    lead: "Fusion expone un servidor MCP local por Streamable HTTP. Es el único MCP de Autodesk documentado para clientes HTTP genéricos.",
    html: `
      <div class="c5-plate">
        <div>
          <ul class="clean">
            <li>Repositorio oficial <code>Autodesk/ai-integrations</code> (MIT), paquete <code>com.autodesk.aps.api/fusion-local-mcp</code>, versión 1.0.1.</li>
            <li>Se habilita en Fusion: <em>Preferences &gt; General &gt; API</em> → «Fusion MCP Server (runs locally on this device)». Requiere Fusion abierto.</li>
            <li>Endpoint local: <code>http://127.0.0.1:27182/mcp</code>. Crea, inspecciona y modifica geometría en la sesión activa.</li>
            <li>Clientes documentados: Claude Desktop, Cursor, VS Code y «cualquier otro cliente que soporte MCP por Streamable HTTP».</li>
          </ul>
          <div class="code-block mt-1"><code>{
  "mcp": {
    "servers": {
      "fusion": {
        "type": "remote",
        "url": "http://127.0.0.1:27182/mcp"
      }
    }
  }
}</code></div>
        </div>
        <div class="card accent">
          <h3>Hipótesis a probar</h3>
          <p>OpenCode declara soporte para servidores MCP remotos por URL. Por eso Fusion MCP es el candidato oficial más razonable.</p>
          <p><strong>No documentado:</strong> Autodesk no menciona OpenCode y en este curso no se probó la conexión.</p>
          <p><strong>No confundir</strong> con Fusion Data MCP (nube, datos de hubs) ni con Fusion Compute MCP (beta pública).</p>
        </div>
      </div>
    `,
    notas:
      "Separar con claridad: el MCP de AutoCAD no es para OpenCode; Fusion MCP sí tiene las características para serlo, pero es una hipótesis documentada y no una integración verificada. Cualquier prueba requiere Fusion instalado, lo que no ocurre en este equipo Linux."
  },
  {
    tipo: "content",
    kicker: "03 · Ingeniería y dibujo técnico",
    titulo: "Servidores comunitarios para AutoCAD 2026",
    lead: "Fuera de Autodesk hay proyectos abiertos que conectan AutoCAD con clientes MCP. Son experimentales: se evalúan antes de usarlos.",
    html: `
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Proyecto</th><th>Cómo se conecta</th><th>Qué expone</th></tr>
          </thead>
          <tbody>
            <tr>
              <th><code>puran-water/autocad-mcp</code></th>
              <td>Python, MIT; MCP por stdio. En Windows 10/11 con AutoCAD LT 2024+ o AutoCAD completo; o backend headless DXF con <code>ezdxf</code> en cualquier sistema.</td>
              <td>8 familias de herramientas: drawing, entity, layer, block, annotation, pid, view y system.</td>
            </tr>
            <tr>
              <th><code>felixalmesberger/AUTOCAD-MCP</code></th>
              <td>C#/.NET 8, MIT; plugin que se carga en AutoCAD 2026 con <code>NETLOAD</code> y expone JSON-RPC en <code>http://localhost:7410/</code>.</td>
              <td><code>send_command</code> (ejecuta comandos de AutoCAD) y <code>eval_lisp</code> (evalúa AutoLISP).</td>
            </tr>
            <tr>
              <th>ArcGeekCAD MCP</th>
              <td>Proyecto de terceros difundido en video por «El blog de franz», fase experimental, menciona OpenCode entre los clientes posibles.</td>
              <td>No auditado en repositorio durante esta investigación.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="c5-video mt-1">
        <a class="c5-play" href="https://www.youtube.com/watch?v=rEpA9oMcozE" target="_blank" rel="noreferrer" aria-label="Ver video en YouTube">▶</a>
        <div class="c5-video-body">
          <span class="c5-video-tag">Video · 4:19 · El blog de franz · 26 jul 2026</span>
          <a class="c5-video-title" href="https://www.youtube.com/watch?v=rEpA9oMcozE" target="_blank" rel="noreferrer">Chat de IA con MCP para AutoCAD o Civil 3D</a>
          <p class="c5-video-watch"><strong>Qué observar:</strong> qué servidor de terceros usa y qué comandos llegan al dibujo. Es evidencia de la comunidad, no de Autodesk.</p>
        </div>
      </div>
      <div class="callout warn mt-1">
        <span class="callout-label">Riesgo</span>
        <p><code>send_command</code> y <code>eval_lisp</code> pueden ejecutar casi cualquier cosa dentro del dibujo. Primero lectura, siempre respaldo y un archivo de prueba.</p>
      </div>
    `,
    notas:
      "Marcar la diferencia entre los dos proyectos: uno por stdio con herramientas de dominio y backend multiplataforma; el otro por HTTP ejecutando comandos y AutoLISP. El video menciona OpenCode, pero el servidor no fue auditado."
  },
  {
    tipo: "content",
    kicker: "04 · Aplicaciones y límites",
    titulo: "Aplicaciones sectoriales que cumplen el método",
    lead: "El patrón se repite en cualquier dominio: fuente estructurada, herramientas acotadas, verificación humana y trazabilidad.",
    html: `
      <div class="grid-3">
        <div class="card">
          <h3>Conciliación de medicamentos</h3>
          <p>Comparar fuentes FHIR y devolver discrepancias con evidencia documental. La revisión final es del profesional.</p>
        </div>
        <div class="card">
          <h3>Revisión de planos contra plantilla</h3>
          <p>Consultar capas, estilos y entidades; comparar contra un DWG plantilla. Todo lectura dentro de Autodesk Assistant.</p>
        </div>
        <div class="card">
          <h3>Diseño mecánico en Fusion</h3>
          <p>Inspeccionar medidas y geometría de la sesión activa por MCP. Revisar el resultado en el modelo antes de guardar.</p>
        </div>
        <div class="card">
          <h3>Investigación y docencia</h3>
          <p>Extraer datos de protocolos y documentos con datos sintéticos; generar preguntas y revisiones que otra persona valida.</p>
        </div>
        <div class="card">
          <h3>Aseguramiento de calidad</h3>
          <p>Consolidar resultados de laboratorio o de laboratorio de ensayos con unidad, fecha y rango. Sin interpretación clínica ni certificación automática.</p>
        </div>
        <div class="card accent">
          <h3>Condición común</h3>
          <p>Si no hay fuente verificable ni revisión humana posible, el asistente no aporta: agrega riesgo.</p>
        </div>
      </div>
    `,
    notas:
      "Pedir al grupo un ejemplo de su propio trabajo que encaje en alguna de estas seis filas y otro que no encaje. Reforzar la condición común."
  },
  {
    tipo: "content",
    kicker: "04 · Aplicaciones y límites",
    titulo: "Validación clínica: conciliar sin decidir por el profesional",
    lead: "Una salida útil de conciliación muestra fuentes, discrepancias y evidencia, y pide revisión profesional explícita.",
    html: `
      <div class="c5-plate">
        <div>
          <div class="code-block"><code>MEDICACIÓN · REVISIÓN HUMANA REQUERIDA
Fuentes: epicrisis 2026-10-18 · receta 2026-11-20 · lista del paciente 2026-11-30
1. Enalapril 10 mg/12 h vs 5 mg/24 h → DISCREPANCIA DE DOSIS
   Evidencia: MedicationRequest 4821 (2026-11-20) · epicrisis pág. 3
2. Omeprazol → figura en la lista del paciente, sin prescripción vigente
3. Alergias → sin registro encontrado: NO VERIFICADO
Acción sugerida: revisar las discrepancias con el profesional responsable.</code></div>
          <ul class="clean mt-1">
            <li>Prohibido diagnosticar, indicar o suspender tratamientos.</li>
            <li>Cada afirmación debe poder rastrearse a un documento y una fecha.</li>
            <li>Lo que no se encontró se declara como <strong>no verificado</strong>, no se omite.</li>
          </ul>
        </div>
        <figure class="c5-shot">
          <img src="${shot("c5-wso2-response.webp")}" alt="Captura de la documentación de WSO2: el asistente en VS Code muestra la respuesta obtenida mediante las herramientas del servidor MCP FHIR." loading="lazy" />
          <figcaption>Captura oficial de WSO2 (Apache-2.0). El cliente es VS Code. Al pedirle al asistente que use las herramientas asignadas, muestra la respuesta del servidor FHIR y qué herramientas consultó.</figcaption>
        </figure>
      </div>
    `,
    notas:
      "Recorrer la salida de ejemplo y señalar las tres marcas de calidad: fuente, evidencia y «no verificado». La captura muestra trazabilidad de las herramientas; el contenido clínico del ejemplo es inventado."
  },
  {
    tipo: "content",
    kicker: "04 · Aplicaciones y límites",
    titulo: "Validación de ingeniería: revisar antes de guardar",
    lead: "El ciclo seguro termina siempre igual: salida → chequeo → respaldo → revisión humana → guardar.",
    html: `
      <div class="split">
        <div class="card">
          <h3>Secuencia de validación</h3>
          <ol class="steps">
            <li>Trabajar siempre sobre una copia del dibujo.</li>
            <li>Preguntar primero: <code>discoverAutoCADTypes</code>, luego <code>queryAutoCADObjects</code> y <code>aggregateAutoCADObjects</code>.</li>
            <li>Si hay modificación, previsualizarla y registrar el antes y el después.</li>
            <li>Comparar contra la plantilla con <code>checkAutoCADObjects</code> cuando aplique.</li>
            <li>Revisar a ojo: capas, cotas, estilos y escala.</li>
            <li>Recién entonces guardar y registrar quién revisó.</li>
          </ol>
        </div>
        <div class="card accent">
          <h3>Qué mirar en cada programa</h3>
          <p><strong>AutoCAD / Civil 3D:</strong> capas y estilos, diferencias contra plantilla, datos de superficies.</p>
          <p><strong>Fusion:</strong> medidas, cotas, geometría y masa en la sesión activa.</p>
          <p><strong>Comunitarios:</strong> qué comandos o AutoLISP ejecutó realmente el servidor.</p>
        </div>
      </div>
    `,
    notas:
      "Conectar con el nivel de acción de la diapositiva 5. La validación no depende solo del asistente: checkAutoCADObjects ayuda, pero la revisión visual y la firma son humanas."
  },
  {
    tipo: "content",
    kicker: "04 · Aplicaciones y límites",
    titulo: "Cuándo NO usar OpenCode",
    lead: "Hay tareas donde el asistente suma y tareas donde estorba o es riesgoso. Reconocerlas también es competencia.",
    html: `
      <div class="split">
        <div class="card">
          <h3>No usar</h3>
          <ul class="clean">
            <li>Diagnosticar, indicar o suspender tratamientos.</li>
            <li>Enviar datos identificables de pacientes a servicios externos.</li>
            <li>Conectar OpenCode al MCP oficial de AutoCAD: Autodesk no lo admite.</li>
            <li>Modificar geometría sin respaldo, sin copia y sin revisión.</li>
            <li>Presentar citas o datos que no se contrastaron con la fuente.</li>
          </ul>
        </div>
        <div class="card accent">
          <h3>Sí usar</h3>
          <ul class="clean">
            <li>Ordenar y comparar fuentes con datos sintéticos.</li>
            <li>Preparar preguntas de repaso y borradores para revisar.</li>
            <li>Resumir documentación oficial citando versión y fecha.</li>
            <li>Redactar configuraciones para revisar antes de aplicar.</li>
            <li>Verificar listas de control y detectar datos faltantes.</li>
          </ul>
        </div>
      </div>
      <div class="callout mt-1">
        <span class="callout-label">Fuentes consultadas el 25/12/2026</span>
        <ul class="clean small c5-sources">
          <li>HL7 FHIR R4 · hl7.org/fhir/R4/</li>
          <li>WSO2 FHIR MCP Server · github.com/wso2/fhir-mcp-server</li>
          <li>MedRecon · github.com/astraedus/medrecon</li>
          <li>Autodesk AI integrations · github.com/Autodesk/ai-integrations</li>
          <li>Autodesk Help · «AutoCAD and Civil 3D MCP Server» (overview y tools)</li>
          <li>puran-water/autocad-mcp · github.com/puran-water/autocad-mcp</li>
          <li>felixalmesberger/AUTOCAD-MCP · github.com/felixalmesberger/AUTOCAD-MCP</li>
          <li>OpenCode docs · MCP servers · opencode.ai/docs/mcp-servers/</li>
        </ul>
      </div>
    `,
    notas:
      "Dejar la lista de fuentes en pantalla: cada afirmación de la clase sale de una de estas páginas o de los videos con enlace directo. La documentación de Autodesk puede cambiar: por eso se cita la fecha de consulta."
  },
  {
    tipo: "content",
    kicker: "05 · Cierre",
    titulo: "Límites y supervisión humana",
    lead: "La IA ordena y propone; la persona verifica, decide y responde. Ese reparto se sostiene en tres ideas.",
    html: `
      <div class="grid-3">
        <div class="card">
          <h3>Qué puede el asistente</h3>
          <ul class="clean">
            <li>Consultar fuentes delimitadas y devolver datos con su origen.</li>
            <li>Ordenar, comparar y marcar discrepancias.</li>
            <li>Preparar preguntas, borradores y listas de verificación.</li>
          </ul>
        </div>
        <div class="card">
          <h3>Qué no puede</h3>
          <ul class="clean">
            <li>Diagnosticar, indicar o suspender tratamientos.</li>
            <li>Firmar o aprobar un plano.</li>
            <li>Garantizar que un dato es correcto sin verificación.</li>
          </ul>
        </div>
        <div class="card accent">
          <h3>Qué debe hacer la persona</h3>
          <ul class="clean">
            <li>Definir el alcance y las fuentes.</li>
            <li>Contrastar con la fuente y revisar la salida.</li>
            <li>Autorizar las escrituras y asumir la decisión.</li>
          </ul>
        </div>
      </div>
      <p class="quote mt-1">Si un flujo no se puede verificar ni revertir, no está listo para producción.<small>Regla de cierre del curso</small></p>
    `,
    notas:
      "Cierre del curso: volver a las cinco clases en una frase. Querer usar la IA no es delegar la responsabilidad. Preguntar qué se llevan para su trabajo o estudio."
  }
];
