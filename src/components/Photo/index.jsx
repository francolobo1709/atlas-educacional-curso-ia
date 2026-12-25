export function MediaFigure({ media }) {
  if (!media?.src) return null;
  return (
    <figure className="media-figure">
      <div className="media-figure-frame">
        <img src={media.src} alt={media.alt} loading="eager" />
      </div>
      <figcaption>
        {media.caption ? <span className="media-caption">{media.caption}</span> : null}
        <span className="media-credit">{media.credit}</span>
      </figcaption>
    </figure>
  );
}

export default function Photo({ slide, indexLabel = "" }) {
  const photo = slide.photo;

  if (!photo?.src) {
    return (
      <div className="slide slide-photo">
        <div className="photo-split">
          <div className="photo-hero" aria-hidden="true" />
          <div className="photo-panel">
            <div className="photo-panel-inner">
              <span className="slide-kicker light">{slide.kicker}</span>
              <h2>{slide.title}</h2>
              <p className="photo-text">{slide.lead}</p>
              <span className="photo-index">{indexLabel}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="slide slide-photo">
      <div className="photo-split">
        <figure className="photo-hero">
          <img src={photo.src} alt={photo.alt} loading="eager" />
          <figcaption className="photo-credit">{photo.credit}</figcaption>
        </figure>

        <div className="photo-panel">
          <div className="photo-panel-inner">
            <span className="slide-kicker light">{slide.kicker}</span>
            <h2>{photo.title || slide.title}</h2>
            {photo.text || slide.lead ? <p className="photo-text">{photo.text || slide.lead}</p> : null}

            {Array.isArray(photo.points) && photo.points.length > 0 ? (
              <ul className="photo-points">
                {photo.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            ) : null}

            {photo.cue ? (
              <p className="photo-cue">
                <span>{photo.cueLabel || "Para conversar"}</span>
                {photo.cue}
              </p>
            ) : null}

            <span className="photo-index">{indexLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
