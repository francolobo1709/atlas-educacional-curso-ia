# Curso de Inteligencia Artificial — Atlas Educacional

Aplicación local de presentaciones construida con **Vite + React (JavaScript, sin TypeScript)** para dictar las cinco clases del curso de IA con proyector, navegación tipo deck, notas privadas del docente, quizzes interactivos, actividades de clasificación y eventos críticos evaluables.

Una sola aplicación, un solo `npm run dev`, cinco clases como módulos de datos dentro de `src/classes/`.

---

## Requisitos y comandos

- Node.js 20 o superior (verificado con Node 20.20.2 / npm 10.8.2).
- No requiere Internet para navegar, cargar imágenes ni ejecutar las actividades.

```bash
npm install
npm run dev              # http://localhost:5173
npm run dev -- --host 0.0.0.0   # accesible desde otros dispositivos de la red local
npm run build            # compila a dist/
npm run preview          # sirve dist/ en red local
```

El proyecto usa `base: "./"` en `vite.config.js`, por lo que el build puede abrirse desde una subcarpeta o servidor estático.

---

## Publicación en Vercel

El proyecto es un sitio estático. `vercel.json` declara el framework `vite`, el comando `npm run build` y la carpeta de salida `dist`. Como el ruteo es por hash (`#/clase/:id/:n`), no hacen falta rewrites ni funciones serverless, y la app no usa variables de entorno.

- `.gitignore` excluye `node_modules/`, `dist/`, `.env*` y `.vercel/`: se versiona solo el código fuente, `public/` y `legacy/`.
- `vercel.json` agrega cabeceras de seguridad en todas las rutas (`Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`) y de caché: `index.html` se revalida en cada visita, `/assets/*` se cachea 7 días (los JS/CSS llevan hash en el nombre) y el resto usa el comportamiento del CDN.
- Pasos: subir el repositorio a GitHub e importarlo en Vercel. No hay que cargar variables de entorno; el valor por defecto de Node.js en Vercel alcanza (el proyecto usa Node 20 o superior).
- La configuración de cabeceras se validó como JSON y contra la sintaxis documentada de Vercel, pero no se probó en un deploy real (pendiente hasta publicar el repo).

---

## Rutas y navegación

Ruteo por hash, sin librería de router:

| Ruta | Vista |
|---|---|
| `#/` | Portada general del curso, tarjetas de las 5 clases, método, instrucciones, ficha técnica y créditos |
| `#/clase/<id>/<n>` | Clase `<id>` en la diapositiva `n` (1-indexada) |
| Cualquier otra ruta | Pantalla «Ruta no encontrada» con botón a la portada |

IDs de clase:

- `clase-1-fundamentos`
- `clase-2-prompting`
- `clase-3-opencode`
- `clase-4-atlas-manager`

### Atajos de teclado

| Tecla | Acción |
|---|---|
| `←` / `→` | Diapositiva anterior / siguiente |
| `Home` / `End` | Primera / última diapositiva |
| `O` | Vista general (mapa de diapositivas, clic para saltar) |
| `N` | Notas privadas del docente (no se proyectan) |
| `P` | Modo proyector (oculta la barra superior) |
| `F` | Pantalla completa |
| `H` | Ayuda de atajos |
| `Esc` | Cierra vistas superpuestas o sale de pantalla completa |

Los atajos se ignoran cuando el foco está en `input`, `textarea`, `select` o elementos editables, y cuando hay modificadores (`Ctrl`, `Alt`, `Meta`).

---

## Arquitectura

```text
curso-atlas-ia/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json                 # framework, build, outputDirectory y cabeceras para Vercel
├── .gitignore                  # node_modules, dist, .env*, .vercel
├── README.md
├── CREDITOS-FOTOS.md
├── legacy/                     # implementación anterior conservada como respaldo
├── public/
│   └── assets/
│       ├── logos/              # atlas-logo.png, atlas-logo-white.png (originales)
│       └── fotos/              # 57 archivos WebP locales: 55 fotos Unsplash + 2 capturas WSO2
└── src/
    ├── main.jsx
    ├── app/
    │   ├── App.jsx             # ruteo hash, Home / Presentation / NotFound
    │   ├── routes.js           # parseHash, routes.home(), routes.class()
    │   ├── assets.js           # PHOTO_CREDITS, assetUrl, logoUrl, photoCredit
    │   └── buildClass.js       # normaliza legacy + enhancements + extras
    ├── components/
    │   ├── Home/               # portada general y tarjetas
    │   ├── Presentation/       # deck, atajos, overview, ayuda, toast
    │   ├── Navigation/         # barra superior, cambio de clase, acciones
    │   ├── Slide/              # despacho por layout (cover/photo/content/quiz/classify/activity)
    │   ├── Photo/              # Photo y MediaFigure
    │   ├── Diagram/            # render de HTML enriquecido de cada slide
    │   ├── Quiz/               # Quiz e index Classify
    │   ├── Activity/           # evento crítico / actividad integradora
    │   └── TeacherNotes/       # panel privado del docente
    ├── styles/
    │   ├── brand.css           # colores, tipografías, unidad de escala 16:9
    │   ├── global.css          # portada, home, controles
    │   ├── presentation.css    # diapositivas y componentes
    │   └── responsive.css      # adaptación a pantallas menores
    └── classes/
        ├── index.js            # classes, classById, course
        ├── clase-1-fundamentos/
        ├── clase-2-prompting/
        ├── clase-3-opencode/
        ├── clase-4-atlas-manager/
        └── clase-5-medicina-autocad/   # FHIR, MCP clínico, AutoCAD/Civil 3D, Fusion y servidores comunitarios
            ├── index.js        # metadatos, enhancements, extra, buildClass()
            └── slides/
                ├── legacySlides.js   # contenido migrado de la versión anterior
                ├── enhancements.js   # (Clase 2) fotos, guía docente, quiz
                └── extraSlides.js    # (Clase 2) 7 diapositivas adicionales
```

### Modelo de datos de una clase

Cada `src/classes/<clase>/index.js` exporta `buildClass(config)` con:

- `id`, `number`, `title`, `shortTitle`, `subtitle`, `description`, `duration`, `level`, `coverPhoto`, `coverAlt`, `topics`.
- `legacy`: array de diapositivas base (`kicker`, `titulo`, `subtitulo`/`lead`, `minutos`, `tipo`, `html`, `notas`).
- `enhancements`: objeto indexado por número de diapositiva legacy (1-based) con:
  - `duration`, `objective`, `notes` (extras)
  - `cover` (`src`, `alt`, `meta`, `index`, `subtitle`)
  - `photo` / `media` (`src` como **nombre de archivo**, `alt`, `title`/`caption`, `points`, `cue`, `cueLabel`)
  - `quiz` (`introTitle`, `intro`, `badge`, `questions[]` con `question`, `options`, `answer` numérico y `explanation`)
  - `classify` (`instruction`, `buckets[]`, `items[]` con `text`, `bucket`, `explanation`, `hint`, `closing`)
  - `activity` (`tag`, `goal`, `duration`, `materials[]`, `steps[]`, `deliverable`, `criteria[]`, `rubric[]`, `defend[]`, `note`, `image`)
  - `how`, `example`, `question`, `expected`, `transition` (guía docente)
- `extra`: diapositivas adicionales con `after` (número de diapositiva legacy tras la cual se inserta) y el mismo contrato de datos.

`buildClass.js` resuelve rutas de imagen con `import.meta.env.BASE_URL`, asigna `credit` desde `PHOTO_CREDITS`, genera valores por defecto de objetivo y guía docente, calcula `order`, `numberLabel`, `id`, `slideCount` y `programMinutes`. No muta los módulos de entrada.

### Layouts de diapositiva

| Layout | Componente | Uso |
|---|---|---|
| `cover` | `Slide/Cover` | Portada de clase con fotografía de fondo, logo blanco y metadatos |
| `content` | `Slide/ContentSlide` | Contenido conceptual; con `media.src` muestra columna lateral fotográfica |
| `photo` | `Photo` | Diapositiva fotográfica con título, idea, viñetas y pregunta disparadora |
| `quiz` | `Quiz` | Cuestionario interactivo con retroalimentación por opción, puntaje y reintento |
| `classify` | `Classify` | Clasificación guiada por categorías, con pista ante error y explicación al acertar |
| `activity` | `Activity` | Evento crítico / actividad integradora con consigna, pasos, entregable, criterios, rúbrica y preguntas de defensa |

Cada diapositiva tiene título, kicker, lead, duración, objetivo pedagógico y notas/guía docente privada (panel `N`). Las notas y la guía nunca forman parte de la diapositiva proyectada.

---

## Contenido del curso

| # | Clase | Diapositivas | Fotos locales | Duración | Extras |
|---|---|---|---|---|---|
| 1 | Fundamentos de IA | 21 | 10 | 120 min | Clasificación |
| 2 | Prompt Engineering | 27 | 10 | 120 min | 7 diapositivas adicionales |
| 3 | OpenCode y agentes | 24 | 10 | 120 min | Clasificación |
| 4 | ATLAS-MANAGER | 24 | 11 | 120 min | Clasificación + evento crítico |
| 5 | OpenCode en Medicina e Ingeniería | 25 | 14 fotos + 2 capturas | 120 min | 2 clasificaciones + actividad de 20 min + quiz |

**Total:** 121 diapositivas, 55 fotografías locales de Unsplash + 2 capturas documentales, 5 clases.

### Bloque adicional de la Clase 2

Integrado desde `slides/enhancements.js` y `slides/extraSlides.js`:

| # | Diapositiva | Tipo | Bloque horario |
|---|---|---|---|
| 05 | Pregunta vs. instrucción | Contenido | 10–25 |
| 09 | ¿Qué recurso pediría? | Clasificación | 25–40 |
| 13 | Embeddings y búsqueda semántica | Contenido | 40–55 |
| 16 | Seguridad y permisos en herramientas y MCP | Contenido | 55–70 |
| 20 | Clasificar: hecho, inferencia, hipótesis o desconocido | Clasificación | 70–85 |
| 23 | Diseño de un prompt profesional para atención al cliente | Actividad integradora | 95–110 |
| 25 | Checkpoint rápido — Clase 2 | Quiz (4 preguntas) | 115–120 |

La secuencia de la Clase 2 se reasignó a bloques de 10–15 minutos para que las 27 diapositivas entren en 120 minutos: `00–10`, `10–25`, `25–40`, `40–55`, `55–70`, `70–85`, `85–95` (actividad de rediseño), `95–110` (actividad integradora), `110–115` (evaluación) y `115–120` (checkpoint).

Se conservaron las 20 diapositivas legacy de la Clase 2 y la clasificación previa. La actividad integradora se acotó a **15 minutos** en clase (la propuesta original hablaba de 25 minutos como trabajo autónomo). Se eliminó una imagen repetida dentro de la misma clase para no duplicar fotos.

---

## Bloque adicional de la Clase 5

La Clase 5 reemplaza por completo la versión anterior del módulo. Tiene 25 diapositivas y 120 minutos: 21 base + 4 extras integrados.

| # | Diapositiva | Tipo | Bloque |
|---|---|---|---|
| 01 | OpenCode en Medicina e Ingeniería (portada) | Portada | 120 min |
| 02 | La información clínica vive en tres lugares | Foto + puntos | 01–03 |
| 03 | Conciliar medicamentos entre fuentes | Contenido + media | 03–05 |
| 04 | Revisar un plano sin abrirlo entero | Contenido + media | 05–07 |
| 05 | ¿La IA consulta, modifica o firma? | Contenido + media | 07–10 |
| 06 | Un método, dos dominios | Foto + puntos | 10–12 |
| 07 | ¿Qué técnica de estudio describe cada caso? | Clasificación (6 casos) | 12–20 |
| 08 | FHIR: un modelo común para datos clínicos | Contenido + media | 20–24 |
| 09 | FHIR MCP Server: de los recursos a las herramientas | Contenido + captura WSO2 | 24–28 |
| 10 | Video · un cliente MCP consultando un FHIR real | Contenido + video | 28–32 |
| 11 | De documentos a datos: automatizar con control | Contenido + video | 32–36 |
| 12 | Laboratorio y evolución: leer Observation sin inventar | Contenido + media + video | 36–40 |
| 13 | Cómo se probaría FHIR MCP con OpenCode | Contenido + media | 40–44 |
| 14 | AutoCAD 2026 y su MCP oficial: qué existe de verdad | Contenido + media + video | 44–49 |
| 15 | Siete herramientas y dos configuraciones | Contenido | 49–54 |
| 16 | Fusion MCP oficial: el candidato para OpenCode | Contenido + media | 54–59 |
| 17 | Servidores comunitarios para AutoCAD 2026 | Contenido + media + video | 59–64 |
| 18 | ¿Consulta, modificación o firma? | Clasificación (7 casos) | 64–72 |
| 19 | Del dato clínico al plano: diseñar un flujo verificable | Actividad (20 min) | 72–92 |
| 20 | Aplicaciones sectoriales que cumplen el método | Contenido | 92–98 |
| 21 | Validación clínica: conciliar sin decidir por el profesional | Contenido + captura WSO2 | 98–104 |
| 22 | Validación de ingeniería: revisar antes de guardar | Contenido + media | 104–110 |
| 23 | Cuándo NO usar OpenCode | Contenido + fuentes | 110–114 |
| 24 | Evaluación de la clase 5 | Quiz (5 preguntas) | 114–118 |
| 25 | Límites y supervisión humana | Contenido | 118–120 |

- **Videos verificados** (título, autor, duración y fecha comprobados contra la metadata de YouTube el 25/12/2026): TheMomentumAI 3:01 (`-jF9eI_W7rs`), Diven Rastdus 3:00 (`9rb_1lXJxxs`), TheMomentumAI 0:44 (`hoAHgEjf66M`), AutoCAD oficial 1:08 (`N7k6DLmb5ZU`) y El blog de franz 4:19 (`rEpA9oMcozE`). Cada tarjeta incluye enlace directo y «qué observar».
- **Fuentes citadas:** HL7 FHIR R4, WSO2 FHIR MCP Server, MedRecon, Autodesk AI integrations, ayuda de Autodesk (AutoCAD and Civil 3D MCP Server), puran-water/autocad-mcp, felixalmesberger/AUTOCAD-MCP y documentación de servidores MCP de OpenCode.
- **Distinción explícita:** el MCP oficial de AutoCAD/Civil 3D solo admite Autodesk Assistant (Windows); Fusion MCP es el candidato oficial para clientes Streamable HTTP, sin integración documentada con OpenCode; los servidores comunitarios son experimentales. Los datos clínicos son sintéticos y las demos de video usan otros clientes (Claude, VS Code).
- La configuración de OpenCode para FHIR MCP y para Fusion MCP se presenta como **propuesta documentada**, no como integración probada.

---

## Identidad visual y tipografías

- Azul institucional `#122747`, gris `#2c2c2c`, negro `#000000`, papel `#f4f3ef`.
- Logotipos originales en `public/assets/logos/`.
- Tipografías declaradas: **Effra** (títulos/UI) y **Farnham** (cuerpo). No están instaladas en este equipo: la hoja de estilos usa alternativas locales (`URW Gothic`, `Century Gothic`; `Bitstream Charter`, `Georgia`).
- Escenario 16:9 con unidad de escala `--u: min(1vw, 1.7778vh)` y adaptación responsive.
- 55 fotografías WebP de Unsplash (1600×1000) y 2 capturas documentales de WSO2 (Apache-2.0), con procedencia y licencia en [`CREDITOS-FOTOS.md`](./CREDITOS-FOTOS.md).

---

## Uso sin conexión

- No hay fuentes, scripts, hojas de estilo ni imágenes remotas.
- Los únicos enlaces externos son referencias bibliográficas (`target="_blank"`) dentro de las diapositivas de documentación.
- Las fotografías y los logotipos se sirven desde `public/assets/`; los recursos de React/Vite quedan empaquetados en `dist/`.

---

## Validación realizada

Verificado en este equipo (25/12/2026):

- `npm run build` completa sin errores (Vite 6.4.6).
- Script de validación de datos sobre la Clase 5: 25 diapositivas, 120 minutos exactos (`programMinutes`), 4 extras (2 clasificaciones, 1 actividad, 1 quiz), 0 diapositivas sin objetivo o guía docente, 14 fotos `c5-*` únicas usadas una sola vez y 2 capturas documentales existentes. `PHOTO_CREDITS` tiene 55 entradas sin IDs duplicados.
- Prueba en Chrome headless contra `vite preview` (build de producción) y contra el servidor de desarrollo:
  - Las 121 rutas `#/clase/:id/:n` renderizan la diapositiva esperada; sin imágenes rotas, sin errores de consola ni solicitudes fallidas.
  - Clase 5: las 25 diapositivas sin desborde del cuerpo; clasificación de la diapositiva 07 (6 casos, 5 categorías), clasificación de la 18 (7 casos), actividad de la 19 (5 pasos, 4 filas de rúbrica, imagen cargada) y quiz de la 24 (opción, retroalimentación y respuesta correcta) comprobados.
  - Clases 1 a 4: las 96 diapositivas siguen renderizando; se mantienen desbordes previos, con scroll interno del cuerpo, en la Clase 1 (diapositiva 13), Clase 3 (11) y Clase 4 (5 y 16). No fueron introducidos por la Clase 5.
  - Portadas con fotografía de fondo cargada (1600×1000).
  - Atajos `→`, `←`, `N`, `O`, `H`, `P`, `Esc` comprobados en versiones previas; la navegación por hash y la portada con 5 clases responden.
  - Solo se solicitó al host `127.0.0.1` (sin tráfico externo durante la navegación).
- Ruta inexistente muestra la pantalla «Ruta no encontrada».
- Tablet (emulación táctil de Chrome headless, `(pointer: coarse)` activo):
  - Pantallas probadas: 1024×768, 768×1024, 820×1180 y 390×844, además de escritorio 1366×768 sin táctil.
  - Sin desborde del cuerpo en ninguna diapositiva interactiva a 1024×768, 768×1024 ni 820×1180; en 390×844 solo queda el desborde previo de 5 px en la Clase 5 diapositiva 13.
  - Objetivos táctiles en modo coarse: opciones de quiz 40 px de alto, botones de clasificación 34 px, botones de la barra superior 36 px (antes 13–31 px y 22 px), bordes de navegación visibles de 56 px.
  - Deslizar el dedo (swipe horizontal) cambia de diapositiva: 1 → 2 y 2 → 1 comprobado; el deslizamiento vertical no navega y sigue desplazando el contenido interno (Clase 1 diapositiva 13: scroll 0 → 110 px).
  - En vertical (768×1024, 820×1180) aparece el aviso no bloqueante «Girá la tablet…»; en escritorio y landscape no aparece.
  - Toque táctil simulado: responder el quiz de la Clase 5 (retroalimentación y opción correcta) y clasificar un caso (progreso 1 de 6) funcionan con el tamaño nuevo.
  - Escritorio 1366×768 sin táctil: sin cambios de layout (las reglas de objetivos táctiles solo aplican con `pointer: coarse`).
- Despliegue: `vercel.json` es JSON válido (3 reglas de cabeceras); `dist/` contiene solo `index.html`, los JS/CSS con hash, 57 fotos y 2 logos (sin `legacy/`, sin `node_modules/`, sin `.env*`, sin sourcemaps).
- Revisión de secretos en el proyecto (sin `node_modules`): sin `.env`, claves privadas, tokens ni certificados; los únicos enlaces externos de las diapositivas usan `target="_blank"` y `rel="noreferrer"`.

No verificado o pendiente:

- Pantalla completa real (`F`): en Chrome headless la API `requestFullscreen` es rechazada por permisos; la lógica está implementada y debe confirmarse en un navegador interactivo con proyector.
- Prueba visual en proyector físico y con distintas resoluciones.
- Prueba en tablet física (iPad/Android) y en Vercel publicado: el swipe y los tamaños táctiles se verificaron con emulación táctil de Chrome headless, no en hardware real. El aviso de orientación no bloquea; en vertical la diapositiva sigue viéndose pequeña (el escenario es 16:9).
- Clase 5: la configuración propuesta de OpenCode + FHIR MCP (`uvx fhir-mcp-server --transport stdio` contra un HAPI FHIR local) no se ejecutó; requiere levantar el servidor FHIR de prueba y MCP Inspector.
- Clase 5: la conexión de OpenCode a Fusion MCP (`http://127.0.0.1:27182/mcp`) no se probó porque Fusion no está instalado en este equipo Linux y Autodesk no documenta OpenCode como cliente.
- Clase 5: los videos enlazados (YouTube) requieren conectividad; la clase funciona sin red porque las tarjetas incluyen título, autor, duración y qué observar.
- Los créditos conservan el ID de Unsplash y la licencia, pero no el nombre del autor (no quedó registrado en la descarga original). Las 2 capturas de WSO2 tienen atribución y licencia Apache-2.0 en `CREDITOS-FOTOS.md`.
- Las implementaciones anteriores quedaron preservadas en `legacy/`; la app nueva no las importa en tiempo de ejecución.

---

## Notas para extender el curso

- Para editar una clase: modificar su `index.js` y, si corresponde, `slides/legacySlides.js`, `slides/enhancements.js` o `slides/extraSlides.js`.
- Las rutas de fotos dentro de los datos son solo el nombre de archivo (por ejemplo `c2-rag-book.webp`), ubicado en `public/assets/fotos/`. Agregar su ID en `PHOTO_CREDITS` de `src/app/assets.js` para que se muestre el crédito.
- `buildClass.js` completa los campos faltantes con valores por defecto; conviene ejecutar `npm run build` y revisar la consola del navegador después de cambios.
- El proyecto no está inicializado como repositorio Git y no se realizaron commits.
