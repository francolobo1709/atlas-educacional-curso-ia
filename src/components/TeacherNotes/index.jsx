export default function TeacherNotes({
  slide,
  classData,
  index,
  total,
  open,
  onClose,
  onPrev,
  onNext
}) {
  if (!slide) return null;
  const guide = slide.guide || {};

  return (
    <aside
      className={`teacher-notes ${open ? "open" : ""}`.trim()}
      aria-hidden={!open}
      aria-label="Notas del docente"
    >
      <div className="notes-top">
        <span className="notes-label">Notas del docente · uso privado</span>
        <div className="notes-actions">
          <button type="button" className="notes-action" onClick={onPrev} tabIndex={open ? 0 : -1}>
            ← Anterior
          </button>
          <button type="button" className="notes-action" onClick={onNext} tabIndex={open ? 0 : -1}>
            Siguiente →
          </button>
          <button type="button" className="notes-action" onClick={onClose} tabIndex={open ? 0 : -1}>
            Cerrar (N)
          </button>
        </div>
      </div>

      <div className="notes-meta">
        <span>
          {classData.title} · diapositiva {index + 1} de {total}
        </span>
        <span>Duración: {slide.duration || "libre"}</span>
        <span>Objetivo: {slide.objective}</span>
      </div>

      <h3 className="notes-title">{slide.title}</h3>

      <div className="notes-grid">
        <div className="notes-item notes-item-wide">
          <span className="notes-label">Qué explicar</span>
          <p className="notes-text">{slide.notes || "Sin notas heredadas para esta diapositiva."}</p>
        </div>
        <div className="notes-item">
          <span className="notes-label">Cómo explicarlo</span>
          <p className="notes-text">{guide.how}</p>
        </div>
        <div className="notes-item">
          <span className="notes-label">Ejemplo cotidiano</span>
          <p className="notes-text">{guide.example}</p>
        </div>
        <div className="notes-item">
          <span className="notes-label">Pregunta al grupo</span>
          <p className="notes-text">{guide.question}</p>
        </div>
        <div className="notes-item">
          <span className="notes-label">Respuesta esperada</span>
          <p className="notes-text">{guide.expected}</p>
        </div>
        <div className="notes-item notes-item-wide">
          <span className="notes-label">Transición</span>
          <p className="notes-text">{guide.transition}</p>
        </div>
      </div>

      <div className="notes-source">
        Contenido migrado de la etapa anterior y ampliado con guía docente. Las notas no se muestran en la diapositiva.
      </div>
    </aside>
  );
}
