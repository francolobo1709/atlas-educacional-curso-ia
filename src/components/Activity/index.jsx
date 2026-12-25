export default function Activity({ slide, footer }) {
  const activity = slide.activity;
  if (!activity) return null;

  const {
    tag = "Evento crítico",
    goal,
    duration,
    materials = [],
    steps = [],
    deliverable,
    criteria = [],
    rubric = [],
    defend = [],
    note,
    image
  } = activity;

  const materialsText = Array.isArray(materials) ? materials.join(" · ") : materials;

  return (
    <div className="slide slide-event">
      <div className="event-frame">
        <header className="event-head">
          <div>
            <span className="slide-kicker">{slide.kicker || "Actividad"}</span>
            <h2>{slide.title}</h2>
          </div>
          <span className="event-tag">{tag}</span>
        </header>

        <div className="event-body">
          <div className={`activity-layout ${image?.src ? "with-image" : ""}`.trim()}>
            {image?.src ? (
              <figure className="activity-photo">
                <img src={image.src} alt={image.alt} loading="eager" />
                <figcaption>
                  <span>{image.caption || "Práctica en clase"}</span>
                  <small>{image.credit}</small>
                </figcaption>
              </figure>
            ) : null}

            <div className="activity-content">
              <div className="event-grid two">
                <div className="event-block">
                  <h3>Consigna</h3>
                  {goal ? <p>{goal}</p> : null}
                  <div className="event-meta">
                    <div className="event-meta-item">
                      <span className="event-meta-key">Tiempo</span>
                      <span className="event-meta-value">{duration || slide.duration}</span>
                    </div>
                    <div className="event-meta-item">
                      <span className="event-meta-key">Entregable</span>
                      <span className="event-meta-value">{deliverable}</span>
                    </div>
                  </div>
                  {materialsText ? (
                    <p className="event-materials">
                      <strong>Materiales:</strong> {materialsText}
                    </p>
                  ) : null}
                  {note ? <p className="event-note">{note}</p> : null}
                </div>

                <div className="event-block dark">
                  <h3>Pasos</h3>
                  <ol className="event-list numbered">
                    {steps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="event-grid two event-second-row">
                <div className="event-block">
                  <h3>Criterios de evaluación</h3>
                  <ul className="event-bullets">
                    {criteria.map((criterion, i) => (
                      <li key={i}>{criterion}</li>
                    ))}
                  </ul>
                </div>
                <div className="event-block">
                  <h3>Preguntas para defender</h3>
                  <div className="event-defend-grid">
                    {defend.map((question, i) => (
                      <p className="event-question" key={i}>
                        {question}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {rubric.length > 0 ? (
                <div className="event-rubric">
                  <table className="event-table">
                    <thead>
                      <tr>
                        <th>Criterio</th>
                        <th>Nivel esperado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rubric.map((row, i) => (
                        <tr key={i}>
                          <th>{row.criterion}</th>
                          <td>{row.indicator}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {footer}
      </div>
    </div>
  );
}
