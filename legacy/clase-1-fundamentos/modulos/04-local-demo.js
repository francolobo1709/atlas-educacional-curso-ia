/* Clase 1 — Módulo 4: local vs nube, entorno, límites, demo, práctica y cierre */
(window.ATLAS_SLIDES = window.ATLAS_SLIDES || []).push(
  {
    kicker: "02 · Entorno",
    titulo: "Modelos locales vs. modelos en la nube",
    minutos: "50–65",
    html: `
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Criterio</th><th>Local (Ollama, por ejemplo)</th><th>Nube (proveedor remoto)</th></tr>
          </thead>
          <tbody>
            <tr><th>Dónde corre</th><td>En este equipo o en una máquina de la red.</td><td>En servidores del proveedor.</td></tr>
            <tr><th>Privacidad</th><td>Los datos no salen del equipo, salvo que se compartan.</td><td>Los datos se envían a un servicio externo.</td></tr>
            <tr><th>Costo</th><td>Hardware, energía y mantenimiento.</td><td>Consumo por uso o suscripción.</td></tr>
            <tr><th>Capacidad</th><td>Limitada por VRAM, RAM y modelo elegido.</td><td>Modelos más grandes y actualizados.</td></tr>
            <tr><th>Conectividad</th><td>Puede funcionar sin internet.</td><td>Requiere conexión y disponibilidad del servicio.</td></tr>
            <tr><th>Latencia</th><td>Depende de la GPU y del tamaño del modelo.</td><td>Depende de la red y del proveedor.</td></tr>
          </tbody>
        </table>
      </div>
    `,
    notas: "Vincular con la decisión de arquitectura del proyecto: Manager en un modelo cloud configurado en OpenCode y especialistas en un modelo local de 9B. No presentar local como siempre mejor: es una decisión de recursos, privacidad y capacidad."
  },
  {
    kicker: "02 · Entorno verificado",
    titulo: "Lo que hay en este equipo",
    lead: "Datos comprobados en la instalación real, sin descargar ni instalar nada.",
    minutos: "50–65",
    html: `
      <div class="grid-3">
        <div class="card">
          <div class="card-number">01</div>
          <h3>OpenCode</h3>
          <p><strong>v2.4.5</strong> · cliente de agentes con configuración global en <code>~/.config/opencode</code>.</p>
        </div>
        <div class="card">
          <div class="card-number">02</div>
          <h3>Ollama</h3>
          <p><strong>0.34.2</strong> · proveedor local en <code>http://localhost:11434/v1</code>.</p>
        </div>
        <div class="card">
          <div class="card-number">03</div>
          <h3>GPU</h3>
          <p>AMD Radeon RX 6700 XT · <strong>12.272 MiB</strong> de VRAM verificados. CPU de 8 hilos y 15 GiB de RAM.</p>
        </div>
      </div>
      <div class="table-wrap mt-2">
        <table>
          <thead><tr><th>Modelo local</th><th>Tamaño</th><th>Herramientas según configuración actual</th></tr></thead>
          <tbody>
            <tr><th><code>qwen3.5:9b</code></th><td>9B · 6.6 GB</td><td>Sí · asignado a los siete especialistas</td></tr>
            <tr><th><code>llama3.1:latest</code></th><td>8B · 4.9 GB</td><td>Sí · disponible, sin asignación actual</td></tr>
            <tr><th><code>qwen2.5-coder:latest</code></th><td>7.6B · 4.7 GB</td><td>No · marcado como solo chat en la configuración</td></tr>
          </tbody>
        </table>
      </div>
    `,
    notas: "Aclarar que qwen2.5-coder:14b fue retirado del inventario y de la configuración actual. En la Clase 3 se estudia el caso completo. No entrar en detalles de cuantización salvo que pregunten."
  },
  {
    kicker: "02 · Límites",
    titulo: "Limitaciones y alucinaciones",
    lead: "Un modelo puede sonar seguro y estar equivocado. La verificación forma parte del trabajo.",
    minutos: "65–80",
    html: `
      <div class="grid-4">
        <div class="card">
          <h3>Alucinación</h3>
          <p>Afirma algo falso o inventa una fuente, una ruta o una cita con apariencia convincente.</p>
        </div>
        <div class="card">
          <h3>Desactualización</h3>
          <p>Su conocimiento tiene una fecha de corte. Sin herramientas, no sabe qué pasó después.</p>
        </div>
        <div class="card">
          <h3>Contexto limitado</h3>
          <p>Si la información no cabe o se pierde en la compactación, el modelo puede omitirla.</p>
        </div>
        <div class="card">
          <h3>Sesgo y estilo</h3>
          <p>Reproduce patrones de sus datos y puede responder de forma genérica o complaciente.</p>
        </div>
      </div>
      <div class="callout mt-2">
        <span class="callout-label">Regla de trabajo</span>
        <p><strong>No aceptes una afirmación por su tono.</strong> Pedí evidencia, verificá con archivos o documentación y distinguí hecho comprobado, hipótesis y dato no verificado.</p>
      </div>
    `,
    notas: "Preguntar si alguien vio una alucinación concreta. Explicar que en este curso la respuesta del modelo no es la verdad final: el valor está en el proceso de contraste con evidencia."
  },
  {
    kicker: "03 · Demostración",
    titulo: "OpenCode en acción",
    lead: "Solo lectura: preguntar, pedir explicación y contrastar. No se modifican archivos.",
    minutos: "80–100",
    html: `
      <div class="split">
        <div>
          <div class="terminal">opencode --version

opencode run "Explicá en 5 líneas qué es un token y dá un ejemplo en español."

opencode run "Enumerá 3 límites de los LLM y pedí una fuente para cada uno."</div>
          <p class="small mt-1">Los comandos son ejemplos de demostración. El docente decide cuáles ejecuta según el tiempo y el grupo.</p>
        </div>
        <div class="card">
          <h3>Qué mirar</h3>
          <ul class="clean">
            <li>¿La explicación es clara y correcta?</li>
            <li>¿Inventa fuentes o datos?</li>
            <li>¿Distingue hecho de opinión?</li>
            <li>¿Qué pasa si pedimos que cite un archivo real?</li>
          </ul>
        </div>
      </div>
    `,
    notas: "Antes de ejecutar, advertir que se trabaja en modo consulta y que no se deben pedir cambios de archivos. Si OpenCode no está disponible en el equipo del docente, usar la captura o el ejemplo escrito y verificar con la documentación."
  },
  {
    kicker: "04 · Actividad práctica",
    titulo: "Detectar una respuesta dudosa",
    minutos: "100–110",
    html: `
      <div class="activity">
        <span class="time">10 minutos · en parejas</span>
        <ol class="steps">
          <li>Pedile a OpenCode o al docente una explicación breve sobre “cómo funciona un LLM”.</li>
          <li>Marcá en la respuesta: una afirmación que puedas comprobar, una que no y una que parezca inventada.</li>
          <li>Buscá una fuente oficial o un archivo local que confirme o refute la primera afirmación.</li>
          <li>Completá la tabla y compartí una conclusión con el grupo.</li>
        </ol>
      </div>
      <div class="table-wrap mt-1">
        <table>
          <thead><tr><th>Afirmación</th><th>¿Cómo la verifico?</th><th>Resultado</th></tr></thead>
          <tbody>
            <tr><td>…</td><td>Documentación oficial / archivo local</td><td>Comprobada / dudosa / refutada</td></tr>
          </tbody>
        </table>
      </div>
    `,
    notas: "Recorrer los grupos y pedir que nombren una fuente concreta, no una impresión. Cerrar con la idea de que toda afirmación técnica debe poder rastrearse."
  },
  {
    kicker: "05 · Evaluación",
    titulo: "Evaluación rápida de la clase 1",
    minutos: "110–120",
    html: `
      <ol class="question-list">
        <li>¿Cuál es la diferencia entre IA, Machine Learning y Deep Learning?</li>
        <li>¿Qué es un token y por qué importa la ventana de contexto?</li>
        <li>¿Qué cambia entre entrenamiento e inferencia?</li>
        <li>Mencioná dos ventajas y dos límites de un modelo local.</li>
        <li>¿Qué es una alucinación y cómo la detectarías en un caso concreto?</li>
      </ol>
    `,
    notas: "Respuestas orientativas: 1) relación de inclusión, con DL como técnica de ML y ML como subcampo de IA; 2) unidad de texto procesada, límite de información visible; 3) entrenamiento ajusta pesos, inferencia usa pesos fijos; 4) privacidad y funcionamiento sin internet frente a capacidad limitada y necesidad de hardware; 5) afirmación falsa presentada con seguridad; se detecta contrastando con fuentes o archivos."
  },
  {
    kicker: "05 · Cierre",
    titulo: "Resumen de la clase 1",
    minutos: "110–120",
    html: `
      <div class="grid-2">
        <div class="card accent">
          <h3>Cuatro ideas para llevar</h3>
          <ul class="clean">
            <li>La IA es el campo; ML y DL son formas de construirla; LLM es un tipo de modelo profundo.</li>
            <li>Un LLM predice el siguiente token a partir de su contexto.</li>
            <li>Entrenar cambia pesos; inferir solo usa el modelo.</li>
            <li>El resultado siempre debe verificarse con evidencia.</li>
          </ul>
        </div>
        <div class="card">
          <h3>Próxima clase</h3>
          <p><strong>Prompt Engineering:</strong> cómo pasar de una petición vaga a una instrucción clara, verificable y reproducible.</p>
          <p class="small mt-1">Traer una pregunta o tarea para convertir en prompt.</p>
        </div>
      </div>
    `,
    notas: "Retomar las respuestas iniciales del pizarrón y comparar con lo aprendido. Cerrar con la promesa de la Clase 2."
  },
  {
    kicker: "Bibliografía",
    titulo: "Fuentes y lecturas recomendadas",
    minutos: "Cierre",
    html: `
      <div class="grid-2">
        <div class="card">
          <h3>Documentación y herramientas</h3>
          <ul class="clean">
            <li><a href="https://opencode.ai/docs/" target="_blank" rel="noreferrer">OpenCode · Documentación oficial</a></li>
            <li><a href="https://docs.ollama.com/" target="_blank" rel="noreferrer">Ollama · Documentación oficial</a></li>
            <li><a href="https://modelcontextprotocol.io/" target="_blank" rel="noreferrer">Model Context Protocol · Sitio oficial</a></li>
          </ul>
        </div>
        <div class="card">
          <h3>Lecturas fundamentales</h3>
          <ul class="clean">
            <li>Vaswani et al. (2017). <em>Attention Is All You Need</em>.</li>
            <li>Brown et al. (2020). <em>Language Models are Few-Shot Learners</em>.</li>
            <li>Ouyang et al. (2022). <em>Training language models to follow instructions with human feedback</em>.</li>
          </ul>
        </div>
      </div>
      <p class="small mt-1">Las referencias y enlaces se amplían en el archivo <code>bibliografia.md</code> del curso.</p>
    `,
    notas: "Indicar que la bibliografía completa y los enlaces verificados están en el material del curso. No es necesario leer los papers para la clase; son referencia para profundizar."
  }
);
