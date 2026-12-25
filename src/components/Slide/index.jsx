import Photo, { MediaFigure } from "../Photo/index.jsx";
import Diagram from "../Diagram/index.jsx";
import Quiz from "../Quiz/index.jsx";
import Classify from "../Quiz/Classify.jsx";
import Activity from "../Activity/index.jsx";
import { logoUrl } from "../../app/assets.js";

function Footer({ slide, total }) {
  const phase = (slide.kicker || "Clase").split("·")[0].trim();
  return (
    <footer className="slide-foot">
      <span>
        Clase {slide.classNumber} · {phase}
      </span>
      <span>{slide.duration || "Curso de IA"}</span>
      <span>
        {slide.numberLabel} / {String(total).padStart(2, "0")}
      </span>
    </footer>
  );
}

function Cover({ slide }) {
  const cover = slide.cover || {};
  return (
    <div className="slide slide-cover">
      <div
        className="cover-photo"
        style={cover.src ? { backgroundImage: `url("${cover.src}")` } : undefined}
        role="img"
        aria-label={cover.alt || slide.title}
      />
      <div className="cover-scrim" />
      <div className="cover-frame">
        <div className="cover-top">
          <img className="cover-logo" src={logoUrl("atlas-logo-white.png")} alt="Atlas Educacional" />
          <span className="cover-index">{cover.index || `Clase ${slide.classNumber}`}</span>
        </div>

        <div className="cover-copy">
          <span className="cover-kicker">{slide.kicker}</span>
          <h1>{slide.title}</h1>
          <p>{cover.subtitle || slide.lead}</p>
        </div>

        <div className="cover-footer">
          <span>{cover.meta || "ATLAS EDUCACIONAL · Curso de Inteligencia Artificial"}</span>
          <span>→ para avanzar</span>
        </div>
      </div>
    </div>
  );
}

function ContentSlide({ slide, footer }) {
  const hasMedia = Boolean(slide.media?.src);
  return (
    <div className={`slide slide-content ${hasMedia ? "has-media" : ""}`.trim()}>
      <div className="content-frame">
        <header className="slide-head">
          <div>
            <span className="slide-kicker">{slide.kicker}</span>
            <h1 className="slide-title">{slide.title}</h1>
          </div>
          <img className="slide-head-logo" src={logoUrl("atlas-logo.png")} alt="Atlas Educacional" />
        </header>

        <div className={`content-main ${hasMedia ? "with-media" : ""}`.trim()}>
          <div className="content-body">
            {slide.lead ? <p className="slide-lead">{slide.lead}</p> : null}
            <div className="slide-body">
              <Diagram html={slide.html} />
            </div>
          </div>
          {hasMedia ? (
            <aside className="content-media">
              <MediaFigure media={slide.media} />
            </aside>
          ) : null}
        </div>

        {footer}
      </div>
    </div>
  );
}

function QuizSlide({ slide, footer }) {
  const quiz = slide.quiz || {};
  return (
    <div className="slide slide-quiz">
      <div className="quiz-frame">
        <div className="quiz-intro">
          <span className="slide-kicker">{slide.kicker}</span>
          <h2>{quiz.introTitle || slide.title}</h2>
          <p>{quiz.intro || slide.lead}</p>
          <span className="quiz-intro-badge">{quiz.badge || "Evaluación interactiva · 5 preguntas"}</span>
        </div>
        <div className="quiz-panel">
          <Quiz quiz={quiz} />
        </div>
        {footer}
      </div>
    </div>
  );
}

function ClassifySlide({ slide, footer }) {
  return (
    <div className="slide slide-classify">
      <div className="classify-frame">
        <header className="classify-head">
          <span className="slide-kicker">{slide.kicker}</span>
          <h1 className="slide-title">{slide.title}</h1>
          {slide.lead ? <p className="slide-lead">{slide.lead}</p> : null}
        </header>
        <div className="classify-body">
          <Classify classify={slide.classify} />
        </div>
        {footer}
      </div>
    </div>
  );
}

export default function Slide({ slide, total }) {
  const footer = <Footer slide={slide} total={total} />;
  const indexLabel = `${slide.numberLabel} / ${String(total).padStart(2, "0")}`;

  switch (slide.layout) {
    case "cover":
      return <Cover slide={slide} />;
    case "photo":
      return <Photo slide={slide} indexLabel={indexLabel} />;
    case "quiz":
      return <QuizSlide slide={slide} footer={footer} />;
    case "classify":
      return <ClassifySlide slide={slide} footer={footer} />;
    case "activity":
      return <Activity slide={slide} footer={footer} />;
    default:
      return <ContentSlide slide={slide} footer={footer} />;
  }
}
