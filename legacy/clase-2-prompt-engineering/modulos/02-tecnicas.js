/* Clase 2 — Módulo 2: técnicas de prompting */
(window.ATLAS_SLIDES = window.ATLAS_SLIDES || []).push(
  {
    kicker: "02 · Técnicas",
    titulo: "Cinco recursos que ordenan el trabajo",
    lead: "No son recetas mágicas: son formas de reducir ambigüedad y hacer visible el razonamiento del pedido.",
    minutos: "30–50",
    html: `
      <div class="grid-2">
        <div class="card"><h3>Zero-shot</h3><p>Se pide la tarea sin ejemplos. Sirve para tareas simples y bien definidas.</p></div>
        <div class="card"><h3>Few-shot</h3><p>Se incluyen uno o dos ejemplos de entrada y salida deseada. Útil para formato o estilo.</p></div>
        <div class="card"><h3>Descomposición</h3><p>Se divide una tarea grande en pasos verificables. Reduce omisiones y facilita la revisión.</p></div>
        <div class="card"><h3>Delimitadores</h3><p>Se separan instrucciones, contexto y datos con etiquetas claras: <code>OBJETIVO</code>, <code>CONTEXTO</code>, <code>FORMATO</code>.</p></div>
        <div class="card"><h3>Salida estructurada</h3><p>Se pide una tabla, lista numerada o campos fijos. Hace comparable y comprobable la respuesta.</p></div>
        <div class="card accent"><h3>Autoevaluación</h3><p>Se pide que revise su respuesta contra una lista de criterios antes de entregarla.</p></div>
      </div>
    `,
    notas: "Advertir que el autochequeo no garantiza verdad: es un control adicional. Si el modelo no tiene información, pedirle que diga ‘no verificable’ en lugar de completar."
  },
  {
    kicker: "02 · Técnicas",
    titulo: "¿Cuándo usar cada recurso?",
    minutos: "30–50",
    html: `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Situación</th><th>Recurso recomendado</th><th>Por qué</th></tr></thead>
          <tbody>
            <tr><th>La tarea es simple y clara</th><td>Zero-shot bien redactado</td><td>No agrega ruido innecesario.</td></tr>
            <tr><th>Necesitás un formato exacto</th><td>Few-shot + salida estructurada</td><td>Los ejemplos muestran el patrón esperado.</td></tr>
            <tr><th>La tarea tiene muchas partes</th><td>Descomposición en pasos</td><td>Permite revisar cada parte por separado.</td></tr>
            <tr><th>Hay mucho material de apoyo</th><td>Delimitadores + resumen previo</td><td>Evita confundir instrucciones con datos.</td></tr>
            <tr><th>No podés comprobar la respuesta</th><td>Pedir supuestos, dudas y falta de evidencia</td><td>Hace explícitos los límites.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout mt-1">
        <span class="callout-label">Criterio práctico</span>
        <p>Usá la técnica mínima que haga falta. Un prompt largo y decorado no reemplaza un objetivo claro.</p>
      </div>
    `,
    notas: "Preguntar al grupo por una tarea cotidiana y elegir entre todos la técnica. Mostrar que no hay que usar todas a la vez."
  },
  {
    kicker: "02 · Plantilla",
    titulo: "Plantilla base reutilizable",
    minutos: "30–50",
    html: `
      <div class="code-block">ROL: [quién responde]
OBJETIVO: [resultado verificable]
CONTEXTO: [datos, público, proyecto, límites]
INSTRUCCIONES:
1. [primer paso]
2. [segundo paso]
FORMATO: [tabla / lista / secciones / extensión]
RESTRICCIONES: [lo que no debe hacer; evidencia obligatoria]
CRITERIO DE ÉXITO: [cómo se evalúa la respuesta]</div>
      <div class="grid-3 mt-1">
        <div class="card"><h3>Antes de enviar</h3><p>¿Se entiende el objetivo sin leer el resto?</p></div>
        <div class="card"><h3>Durante</h3><p>¿El modelo tiene el contexto necesario o debe decirlo si falta?</p></div>
        <div class="card"><h3>Después</h3><p>¿La respuesta cumple el formato y se puede verificar?</p></div>
      </div>
    `,
    notas: "Esta plantilla es la base para la práctica y para los prompts de agentes de la Clase 3 y 4. Pedir a los alumnos que la copien en su cuaderno o archivo."
  },
  {
    kicker: "02 · Errores frecuentes",
    titulo: "Qué evitar",
    minutos: "30–50",
    html: `
      <div class="grid-2">
        <div class="card">
          <h3>Errores del pedido</h3>
          <ul class="clean">
            <li>Pedir “algo bueno” sin definir qué es bueno.</li>
            <li>Mezclar instrucciones con datos sin separarlos.</li>
            <li>Contradecirse: “respondé breve” y “explicá todo”.</li>
            <li>No indicar el formato de salida.</li>
          </ul>
        </div>
        <div class="card">
          <h3>Errores de verificación</h3>
          <ul class="clean">
            <li>Creer que una respuesta extensa es más correcta.</li>
            <li>No pedir fuentes ni distinguir lo no verificado.</li>
            <li>Copiar sin revisar una tabla o un nombre de archivo.</li>
            <li>Asumir que el modelo leyó un archivo que nunca recibió.</li>
          </ul>
        </div>
      </div>
    `,
    notas: "Preguntar por experiencias con respuestas confiadas pero erróneas. Enlazar con la regla de oro del curso: sin evidencia, no se afirma."
  }
);
