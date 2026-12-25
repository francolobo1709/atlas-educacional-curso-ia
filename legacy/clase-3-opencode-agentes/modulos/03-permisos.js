/* Clase 3 — Módulo 3: herramientas, permisos y contexto persistente */
(window.ATLAS_SLIDES = window.ATLAS_SLIDES || []).push(
  {
    kicker: "04 · Herramientas",
    titulo: "Las herramientas son capacidades acotadas",
    lead: "Cada herramienta hace algo concreto y pasa por una regla de permiso antes de ejecutarse.",
    minutos: "55–70",
    html: `
      <div class="grid-3">
        <div class="card">
          <h3>Leer y buscar</h3>
          <ul class="clean">
            <li><code>read</code>: abrir un archivo.</li>
            <li><code>glob</code>: encontrar rutas por patrón.</li>
            <li><code>grep</code>: buscar texto dentro de archivos.</li>
          </ul>
        </div>
        <div class="card">
          <h3>Consultar afuera</h3>
          <ul class="clean">
            <li><code>webfetch</code>: traer una página o documento.</li>
            <li><code>websearch</code>: buscar en la web.</li>
            <li><code>question</code>: preguntar al usuario.</li>
          </ul>
        </div>
        <div class="card">
          <h3>Actuar</h3>
          <ul class="clean">
            <li><code>shell</code>: ejecutar comandos.</li>
            <li><code>edit</code>: crear o modificar archivos.</li>
            <li><code>subagent</code>: delegar en otro agente.</li>
            <li><code>skill</code>: cargar instrucciones especializadas.</li>
          </ul>
        </div>
      </div>
      <div class="callout mt-2">
        <span class="callout-label">La idea que importa</span>
        <p>La herramienta no decide sola: el agente pide usarla y la configuración responde <strong>allow</strong> (permitir), <strong>ask</strong> (pedir confirmación) o <strong>deny</strong> (negar). La seguridad está en esa combinación.</p>
      </div>
    `,
    notas: "Aclarar que el permiso `ask` pide intervención humana; en una demostración con proyector conviene usar solo herramientas allow de lectura para no tener que confirmar nada en vivo. Si algún agente pide permiso, mostrar que el usuario puede negar."
  },
  {
    kicker: "04 · Modelo de permisos",
    titulo: "Reglas ordenadas: gana la última coincidencia",
    lead: "No es una lista de deseos. Es una secuencia de reglas que se evalúa de arriba hacia abajo.",
    minutos: "55–70",
    html: `
      <div class="flow mb-1">
        <div class="flow-node"><strong>1</strong><span>Se juntan reglas globales y del agente</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node"><strong>2</strong><span>Se recorre en orden</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node"><strong>3</strong><span>La última regla que coincide decide</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-node fill"><strong>4</strong><span>allow, ask o deny</span></div>
      </div>
      <div class="split mt-2">
        <div class="code-block"># Ejemplo pedagógico: las reglas del agente se agregan
# después de las globales y pueden endurecerlas.

global:  shell *      → ask
agente:  shell *      → deny
agente:  shell "pwd"  → allow</div>
        <div class="card">
          <h3>Cómo leerlo</h3>
          <ul class="clean">
            <li>El <code>deny</code> del agente frena el <code>ask</code> global.</li>
            <li>Una regla más específica, si va después, puede habilitar algo puntual.</li>
            <li>Los subagentes usan sus propios permisos; no heredan una confianza que no se les dio.</li>
          </ul>
        </div>
      </div>
    `,
    notas: "Explicar el orden con un semáforo: no hay una sola luz; se aplica la última indicación. El ejemplo es didáctico; en la próxima diapositiva se muestran las reglas reales. Enfatizar que cambiar el orden cambia el efecto: por eso los archivos se revisan con cuidado."
  },
  {
    kicker: "04 · Esta instalación",
    titulo: "Permisos globales y de agentes",
    lead: "Resumen de las reglas reales verificadas en <code>~/.config/opencode/opencode.json</code> y <code>agents/*.md</code>.",
    minutos: "55–70",
    html: `
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Acción</th><th>Regla global</th><th>Efecto práctico</th></tr>
          </thead>
          <tbody>
            <tr><th><code>read</code>, <code>glob</code>, <code>grep</code></th><td><code>allow</code></td><td>El agente puede inspeccionar archivos del proyecto.</td></tr>
            <tr><th><code>webfetch</code>, <code>websearch</code>, <code>question</code></th><td><code>allow</code></td><td>Puede consultar documentación y preguntar al usuario.</td></tr>
            <tr><th><code>skill</code></th><td><code>ask</code></td><td>Cargar una habilidad requiere confirmación.</td></tr>
            <tr><th><code>edit</code></th><td><code>ask</code></td><td>Modificar archivos requiere confirmación… y los especialistas además tienen <code>deny</code>.</td></tr>
            <tr><th><code>shell</code></th><td><code>ask</code></td><td>Solo se ejecuta con confirmación y fuera de la lista negra.</td></tr>
            <tr><th><code>external_directory</code></th><td><code>ask</code> + <code>allow</code> en carpetas declaradas</td><td>Acceso acotado a <code>~/Documentos</code>, <code>~/Escritorio</code>, <code>~/Descargas</code>, <code>~/Downloads</code> y <code>~/home-cctv</code>.</td></tr>
            <tr><th><code>subagent</code></th><td><code>allow</code> global</td><td>El Manager lo restringe a siete destinatarios; los especialistas lo tienen <code>deny</code>.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout mt-1">
        <span class="callout-label">Dato importante</span>
        <p>En la instalación actual, <code>edit</code> global es <code>ask</code>, no <code>deny</code>. Para ATLAS-MANAGER, en la Clase 4, se propone un modo auditoría con <code>edit: deny</code> por defecto.</p>
      </div>
    `,
    notas: "Hacer notar que `ask` no es `deny`: si alguien aprueba una edición, se puede escribir. El diseño del proyecto final es más estricto y separa auditoría de implementación. Esta diferencia entre la configuración actual y el diseño propuesto se retoma en la Clase 4."
  },
  {
    kicker: "04 · Protección",
    titulo: "Comandos y secretos",
    lead: "El permiso de shell no es un cheque en blanco: hay listas blancas, listas negras y reglas para archivos sensibles.",
    minutos: "55–70",
    html: `
      <div class="grid-3">
        <div class="card">
          <h3>Lista blanca</h3>
          <p>Comandos de solo lectura permitidos, por ejemplo:</p>
          <div class="code-block">pwd · ls * · git status *
find * · rg * · cat *
ollama list · df * · ps *
systemctl status *</div>
        </div>
        <div class="card">
          <h3>Lista negra</h3>
          <p>Comandos destructivos siempre denegados, por ejemplo:</p>
          <div class="code-block">rm * · sudo *
git push *
git reset --hard *
git clean * · dd *
mkfs* · shutdown* · reboot*</div>
        </div>
        <div class="card accent">
          <h3>Archivos sensibles</h3>
          <ul class="clean">
            <li><code>*.env</code> → <code>ask</code></li>
            <li><code>*.env.*</code> → <code>ask</code></li>
            <li><code>*.env.example</code> → <code>allow</code></li>
          </ul>
          <p class="small">Nunca se leen ni muestran credenciales durante el curso.</p>
        </div>
      </div>
      <div class="callout mt-2">
        <span class="callout-label">Práctica de seguridad</span>
        <p>No alcanza con que el agente “prometa” no tocar secretos. Los permisos y las listas son la barrera real; las instrucciones del agente son la segunda capa.</p>
      </div>
    `,
    notas: "Insistir en la defensa en profundidad: permisos, listas y comportamiento del agente. En las demostraciones no se muestran archivos `.env` ni se ejecutan comandos de escritura. Si un alumnos pregunta por leer un .env, responder que la configuración pide confirmación y que el curso evita exponer secretos."
  },
  {
    kicker: "05 · Contexto",
    titulo: "Contexto persistente, AGENTS.md y compactación",
    lead: "Lo que el modelo ve en cada paso está armado con la conversación, las reglas del proyecto y lo que devuelven las herramientas.",
    minutos: "70–85",
    html: `
      <div class="grid-3">
        <div class="card">
          <h3>Reglas persistentes</h3>
          <p><code>AGENTS.md</code> global y de proyecto se inyectan como instrucciones. Son la constitución: alcance, autorización, evidencia, estilo.</p>
        </div>
        <div class="card">
          <h3>Contexto de sesión</h3>
          <p>Mensajes, resultados de herramientas y archivos leídos. El subagente recibe un contexto propio desde su pedido.</p>
        </div>
        <div class="card">
          <h3>Compactación</h3>
          <p>Si la sesión crece, OpenCode resume historial antiguo y conserva lo reciente. En esta instalación: automática, en segundo plano, conserva <strong>8000 tokens</strong>.</p>
        </div>
      </div>
      <div class="split mt-2">
        <div class="card">
          <h3>Por qué importa</h3>
          <ul class="clean">
            <li>Un agente puede perder detalles si el contexto se compacta mal.</li>
            <li>Un subagente sin contexto suficiente puede inventar o responder de forma genérica.</li>
            <li>Las reglas persistentes no dependen de que alguien las recuerde en el chat.</li>
          </ul>
        </div>
        <div class="callout">
          <span class="callout-label">Buena práctica</span>
          <p>Delegá con pedidos autocontenidos: objetivo, alcance, rutas, preguntas y formato de evidencia. Y guardá en <code>AGENTS.md</code> solo lo estable; no reemplaces el pedido concreto con reglas vagas.</p>
        </div>
      </div>
    `,
    notas: "La compactación es automática y conserva 8000 tokens con un buffer de 20%. Si el grupo pregunta por qué el agente olvidó algo, explicar que el historial pudo resumirse y que las reglas críticas deben estar en AGENTS.md o repetirse en la tarea. No es memoria humana ni persistencia ilimitada."
  }
);
