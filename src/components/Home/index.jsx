import { classes, course } from "../../classes/index.js";
import { PHOTO_CREDITS, assetUrl, logoUrl, photoSourceUrl } from "../../app/assets.js";

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home({ onOpenClass }) {
  const photoEntries = Object.entries(PHOTO_CREDITS);

  return (
    <div className="home-page">
      <header className="site-header">
        <div className="wrap header-inner">
          <button type="button" className="brand-button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Atlas Educacional, ir al inicio">
            <img src={logoUrl("atlas-logo.png")} alt="Atlas Educacional" />
          </button>

          <nav className="site-nav" aria-label="Secciones del curso">
            <button type="button" onClick={() => scrollToId("clases")}>
              Clases
            </button>
            <button type="button" onClick={() => scrollToId("metodo")}>
              Método
            </button>
            <button type="button" onClick={() => scrollToId("usar")}>
              Cómo usarlo
            </button>
            <button type="button" onClick={() => scrollToId("ficha")}>
              Ficha técnica
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <span className="kicker">Atlas Educacional · Curso de Inteligencia Artificial</span>
              <h1 id="hero-title">
                Cinco clases para entender la IA.
                <em>Comprender, aplicar y verificar.</em>
              </h1>
              <p className="hero-lead">
                Un recorrido práctico —sin exigir programación previa— desde los fundamentos de los modelos de lenguaje
                hasta el diseño de un agente coordinador que audita proyectos, con una clase final sobre OpenCode aplicado
                a la medicina y al dibujo asistido con AutoCAD.
              </p>

              <div className="hero-actions">
                <button type="button" className="btn solid" onClick={() => onOpenClass(classes[0].id, 1)}>
                  Comenzar por la clase 1 →
                </button>
                <button type="button" className="btn" onClick={() => scrollToId("clases")}>
                  Ver las cinco clases
                </button>
              </div>

              <div className="hero-meta" aria-label="Datos del curso">
                <div>
                  <strong>{course.totalClasses}</strong>
                  <span>Clases</span>
                </div>
                <div>
                  <strong>120</strong>
                  <span>Minutos por clase</span>
                </div>
                <div>
                  <strong>{course.totalSlides}</strong>
                  <span>Diapositivas</span>
                </div>
                <div>
                  <strong>100%</strong>
                  <span>Local y offline</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <img src={assetUrl("c4-final-lecture.webp")} alt="Docente frente a un grupo de estudiantes en un aula con pizarrón." />
              <span className="hero-index">Curso completo · 5 clases</span>
              <div className="hero-plaque">
                <span className="kicker">Idea guía</span>
                <p>“La IA no reemplaza el criterio: lo pone a trabajar. La evidencia y la autorización marcan la diferencia.”</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section alt" id="clases" aria-labelledby="clases-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="kicker">Programa</span>
                <h2 id="clases-title">Cinco clases, una misma forma de pensar</h2>
              </div>
              <p>
                Cada encuentro dura 120 minutos, parte de lo aprendido en el anterior y combina explicación, demostración,
                práctica con evidencia y evaluación con retroalimentación.
              </p>
            </div>

            <div className="class-grid">
              {classes.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="class-card"
                  onClick={() => onOpenClass(item.id, 1)}
                  aria-label={`Abrir clase ${item.number}: ${item.title}`}
                >
                  <div className="class-card-media">
                    <img src={assetUrl(item.coverPhoto)} alt={item.coverAlt || `Portada de ${item.title}`} loading="lazy" />
                    <span className="class-card-number">{String(item.number).padStart(2, "0")}</span>
                    <span className="class-card-duration">{item.duration} min · {item.slideCount} diapositivas</span>
                  </div>

                  <div className="class-card-body">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <ul className="class-topics">
                      {item.topics.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                    <div className="class-card-footer">
                      <span>Nivel {item.level || "Introductorio"}</span>
                      <span className="class-open">Abrir clase →</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="metodo" aria-labelledby="metodo-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="kicker">Método</span>
                <h2 id="metodo-title">Comprender antes de memorizar</h2>
              </div>
              <p>
                La evaluación no premia respuestas repetidas: pide explicar con palabras propias, clasificar casos, aplicar
                criterios y reconocer límites.
              </p>
            </div>

            <div className="method-grid">
              <article className="method-card">
                <span className="method-num">01 / Comprender</span>
                <h3>Cada concepto, con definición, ejemplo y límite</h3>
                <p>Las ideas se presentan con una explicación simple, una imagen o esquema, una aplicación concreta y un riesgo asociado.</p>
                <ul>
                  <li>Definiciones operativas, no frases para memorizar.</li>
                  <li>Comparaciones y clasificaciones guiadas.</li>
                  <li>Preguntas para conversar antes de avanzar.</li>
                </ul>
              </article>

              <article className="method-card">
                <span className="method-num">02 / Practicar</span>
                <h3>Eventos críticos con entregable y defensa</h3>
                <p>Cada clase propone una práctica acotada con consigna, tiempo, materiales, pasos, entregable, criterios y preguntas para defender lo hecho.</p>
                <ul>
                  <li>Quiz interactivo con retroalimentación inmediata.</li>
                  <li>Clasificación de casos para aplicar criterios.</li>
                  <li>Actividad con rúbrica visible desde el inicio.</li>
                </ul>
              </article>

              <article className="method-card">
                <span className="method-num">03 / Transferir</span>
                <h3>Notas privadas para cualquier docente</h3>
                <p>Las diapositivas incluyen notas privadas con qué explicar, cómo hacerlo, ejemplo cotidiano, pregunta al grupo, respuesta esperada y transición.</p>
                <ul>
                  <li>Otro docente puede dictar la clase sin conocer el historial.</li>
                  <li>Duración y objetivo pedagógico en cada diapositiva.</li>
                  <li>Las notas nunca se proyectan por defecto.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section navy" id="usar" aria-labelledby="usar-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="kicker">Puesta en marcha</span>
                <h2 id="usar-title">Clonar, instalar y dictar</h2>
              </div>
              <p>
                El curso se distribuye como repositorio público en GitHub. Clonalo en la computadora del docente, instalá las
                dependencias y abrilo sin Internet. Dentro están el código, las diapositivas y la documentación de cómo se
                armó el curso.
              </p>
            </div>

            <div className="use-grid">
              <div className="use-steps">
                <div className="use-step">
                  <span className="use-step-num">1</span>
                  <div>
                    <h3>Crear la carpeta y clonar el repositorio</h3>
                    <p>Requiere Git. Creá una carpeta, abrí una terminal dentro y cloná el repositorio del curso. El punto (<code>.</code>) del final indica que se clone en la carpeta actual. En Windows podés escribir <code>cmd</code> en la barra de direcciones del Explorador y presionar Enter.</p>
                    <pre className="home-code">{"mkdir atlas-educacional-curso-ia\ncd atlas-educacional-curso-ia\ngit clone https://github.com/francolobo1709/atlas-educacional-curso-ia.git ."}</pre>
                  </div>
                </div>

                <div className="use-step">
                  <span className="use-step-num">2</span>
                  <div>
                    <h3>Instalar dependencias (una sola vez)</h3>
                    <p>Requiere Node.js 20 o superior y npm. Con la terminal abierta dentro de la carpeta clonada, instalá los módulos del proyecto.</p>
                    <pre className="home-code">{"npm install"}</pre>
                  </div>
                </div>

                <div className="use-step">
                  <span className="use-step-num">3</span>
                  <div>
                    <h3>Levantar el servidor local</h3>
                    <p>Se abre en <code>http://localhost:5173</code>. El parámetro <code>--host 0.0.0.0</code> permite acceder desde otro dispositivo de la misma red local.</p>
                    <pre className="home-code">{"npm run dev -- --host 0.0.0.0"}</pre>
                  </div>
                </div>

                <div className="use-step">
                  <span className="use-step-num">4</span>
                  <div>
                    <h3>Proyectar la clase</h3>
                    <p>Elegí una clase desde la portada. Usá las flechas para avanzar, <kbd>F</kbd> para pantalla completa y <kbd>P</kbd> para modo proyector. Las notas del docente se abren con <kbd>N</kbd> y no forman parte de la diapositiva.</p>
                  </div>
                </div>
              </div>

              <aside className="use-aside">
                <div className="keys-panel" aria-label="Atajos de teclado">
                  <h3>Atajos durante la presentación</h3>
                  <ul className="keys-list">
                    <li><kbd>←</kbd><kbd>→</kbd><span>Diapositiva anterior / siguiente</span></li>
                    <li><kbd>N</kbd><span>Notas privadas del docente</span></li>
                    <li><kbd>O</kbd><span>Vista general de diapositivas</span></li>
                    <li><kbd>P</kbd><span>Modo proyector: oculta la barra superior</span></li>
                    <li><kbd>F</kbd><span>Pantalla completa</span></li>
                    <li><kbd>H</kbd><span>Ayuda de navegación</span></li>
                    <li><kbd>Esc</kbd><span>Cerrar paneles o salir de pantalla completa</span></li>
                  </ul>
                </div>

                <div className="repo-panel">
                  <span className="kicker">Repositorio</span>
                  <p><code>francolobo1709/atlas-educacional-curso-ia</code></p>
                  <a href="https://github.com/francolobo1709/atlas-educacional-curso-ia" target="_blank" rel="noreferrer">
                    Ver en GitHub →
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="section" id="ficha" aria-labelledby="ficha-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="kicker">Ficha técnica</span>
                <h2 id="ficha-title">Arquitectura, recursos y créditos</h2>
              </div>
              <p>
                Una sola aplicación Vite + React organiza las cinco clases como módulos. Los recursos viven dentro del
                proyecto y no dependen de servicios externos.
              </p>
            </div>

            <div className="tech-grid">
              <div>
                <table className="tech-table">
                  <thead>
                    <tr>
                      <th>Componente</th>
                      <th>Implementación</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th>Stack</th>
                      <td>Vite 6 · React 19 · JavaScript (sin TypeScript) · CSS moderno</td>
                    </tr>
                    <tr>
                      <th>Contenido</th>
                      <td>{course.totalClasses} clases · {course.totalSlides} diapositivas · 120 minutos por clase</td>
                    </tr>
                    <tr>
                      <th>Navegación</th>
                      <td>Rutas hash locales: <code>#/</code>, <code>#/clase/:id/:slide</code></td>
                    </tr>
                    <tr>
                      <th>Presentación</th>
                      <td>Escenario 16:9 con progreso, vista general, modo proyector y pantalla completa</td>
                    </tr>
                    <tr>
                      <th>Evaluación</th>
                      <td>Quizzes con retroalimentación, clasificación guiada y eventos críticos con rúbrica</td>
                    </tr>
                    <tr>
                      <th>Recursos</th>
                      <td>Logos originales, fotografías WebP locales 1600×1000 y tipografías con fallback local</td>
                    </tr>
                    <tr>
                      <th>Conectividad</th>
                      <td>Sin dependencia de Internet para navegar, cargar assets o realizar las actividades principales</td>
                    </tr>
                    <tr>
                      <th>Créditos</th>
                      <td>Fotografías de Unsplash bajo <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash License</a></td>
                    </tr>
                  </tbody>
                </table>

                <details className="credits-details">
                  <summary>Ver procedencia de las {photoEntries.length} fotografías locales</summary>
                  <ul>
                    {photoEntries.map(([file, id]) => (
                      <li key={file}>
                        <code>{file}</code> ·{" "}
                        <a href={photoSourceUrl(file)} target="_blank" rel="noreferrer">
                          Unsplash · photo-{id}
                        </a>
                      </li>
                    ))}
                  </ul>
                </details>
              </div>

              <aside className="tech-note">
                <h3>Alcance y límites</h3>
                <p>
                  El curso trabaja con un enfoque de solo lectura: las demostraciones y prácticas no modifican la
                  configuración global de OpenCode, los agentes del equipo ni proyectos existentes.
                </p>
                <p>
                  Las referencias a herramientas y versiones corresponden al entorno preparado para el curso. Los datos
                  sensibles, credenciales y archivos <code>.env</code> no se exponen en el material.
                </p>
                <p>
                  Las tipografías Effra y Farnham se declaran como parte de la identidad, pero este equipo no las tiene
                  instaladas: se usan alternativas locales (URW Gothic / Bitstream Charter) y luego los fallbacks del sistema.
                </p>
                <p>
                  Las fotografías se optimizaron a WebP para uso local. Se conserva el identificador de origen para
                  trazabilidad; no se registraron nombres de autores en la descarga.
                </p>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <img src={logoUrl("atlas-logo.png")} alt="Atlas Educacional" />
          <span>Curso de Inteligencia Artificial · {course.totalClasses} clases · {course.totalSlides} diapositivas</span>
          <span>Material educativo local · 2026</span>
        </div>
      </footer>
    </div>
  );
}
