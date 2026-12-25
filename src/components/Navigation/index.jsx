import { logoUrl } from "../../app/assets.js";

export default function Navigation({
  classData,
  classes,
  index,
  total,
  onHome,
  onGoClass,
  onPrev,
  onNext,
  notesOpen,
  onToggleNotes,
  overviewOpen,
  onToggleOverview,
  projector,
  onToggleProjector,
  fullscreen,
  onToggleFullscreen,
  helpOpen,
  onToggleHelp
}) {
  return (
    <header className="deck-topbar" aria-label="Navegación de la presentación">
      <button type="button" className="topbar-home" onClick={onHome} title="Volver a la portada del curso">
        <img src={logoUrl("atlas-logo-white.png")} alt="" />
        <span>Curso</span>
      </button>

      <span className="topbar-class-title">
        {classData.number}. {classData.title}
      </span>

      <nav className="topbar-class-nav" aria-label="Cambiar de clase">
        {classes.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === classData.id ? "active" : ""}
            onClick={() => onGoClass(item.id, 1)}
            title={`Clase ${item.number}: ${item.title}`}
            aria-current={item.id === classData.id ? "page" : undefined}
          >
            {item.number}
          </button>
        ))}
      </nav>

      <div className="topbar-actions">
        <button type="button" className="topbar-action" onClick={onPrev} disabled={index === 0} title="Diapositiva anterior (←)">
          ←
        </button>
        <span className="topbar-counter" aria-live="polite">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <button
          type="button"
          className="topbar-action"
          onClick={onNext}
          disabled={index === total - 1}
          title="Diapositiva siguiente (→)"
        >
          →
        </button>
        <button
          type="button"
          className={`topbar-action ${notesOpen ? "is-on" : ""}`.trim()}
          onClick={onToggleNotes}
          title="Mostrar u ocultar notas del docente (N)"
          aria-pressed={notesOpen}
        >
          Notas
        </button>
        <button
          type="button"
          className={`topbar-action ${overviewOpen ? "is-on" : ""}`.trim()}
          onClick={onToggleOverview}
          title="Vista general de diapositivas (O)"
          aria-pressed={overviewOpen}
        >
          Vista
        </button>
        <button
          type="button"
          className={`topbar-action ${projector ? "is-on" : ""}`.trim()}
          onClick={onToggleProjector}
          title="Modo proyector: oculta la barra superior (P)"
          aria-pressed={projector}
        >
          Proyector
        </button>
        <button
          type="button"
          className={`topbar-action ${fullscreen ? "is-on" : ""}`.trim()}
          onClick={onToggleFullscreen}
          title="Pantalla completa (F)"
          aria-pressed={fullscreen}
        >
          Pantalla
        </button>
        <button
          type="button"
          className={`topbar-action ${helpOpen ? "is-on" : ""}`.trim()}
          onClick={onToggleHelp}
          title="Ayuda de navegación (H)"
          aria-pressed={helpOpen}
        >
          Ayuda
        </button>
      </div>
    </header>
  );
}
