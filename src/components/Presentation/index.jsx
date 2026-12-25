import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Navigation from "../Navigation/index.jsx";
import Slide from "../Slide/index.jsx";
import TeacherNotes from "../TeacherNotes/index.jsx";

const LAYOUT_LABELS = {
  cover: "Portada",
  photo: "Fotografía",
  content: "Contenido",
  quiz: "Quiz",
  classify: "Clasificar",
  activity: "Actividad"
};

function Overview({ classData, current, onClose, onSelect }) {
  return (
    <div className="deck-overview" role="dialog" aria-modal="true" aria-label="Vista general de diapositivas">
      <div className="overview-head">
        <div>
          <h2>Mapa de la clase</h2>
          <p>
            {classData.number}. {classData.title} · {classData.slideCount} diapositivas
          </p>
        </div>
        <button type="button" className="notes-action" onClick={onClose}>
          Volver (Esc)
        </button>
      </div>

      <div className="overview-grid">
        {classData.slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            className={`overview-item ${i === current ? "current" : ""}`.trim()}
            onClick={() => {
              onSelect(i);
              onClose();
            }}
          >
            <span className="ov-num">
              {slide.numberLabel} · {slide.duration || "—"}
            </span>
            {slide.title}
            <span className="ov-type">{LAYOUT_LABELS[slide.layout] || slide.layout}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Help({ onClose }) {
  return (
    <div className="deck-help" role="dialog" aria-label="Ayuda de navegación">
      <h3>Atajos de navegación</h3>
      <ul>
        <li>
          <kbd>←</kbd> <kbd>→</kbd> <span>Anterior / siguiente diapositiva</span>
        </li>
        <li>
          <span>Tablet: deslizá el dedo a los costados o tocá los bordes</span>
        </li>
        <li>
          <kbd>F</kbd> <span>Pantalla completa</span>
        </li>
        <li>
          <kbd>N</kbd> <span>Notas del docente</span>
        </li>
        <li>
          <kbd>O</kbd> <span>Vista general</span>
        </li>
        <li>
          <kbd>P</kbd> <span>Modo proyector (oculta la barra)</span>
        </li>
        <li>
          <kbd>H</kbd> <span>Esta ayuda</span>
        </li>
        <li>
          <kbd>Esc</kbd> <span>Cerrar vistas o salir de pantalla completa</span>
        </li>
      </ul>
      <button type="button" className="notes-action" onClick={onClose} style={{ marginTop: "12px" }}>
        Cerrar ayuda
      </button>
    </div>
  );
}

export default function Presentation({
  classData,
  classes,
  slideNumber = 1,
  onSlide,
  onHome,
  onGoClass
}) {
  const total = classData.slideCount;
  const current = Math.min(Math.max(0, slideNumber - 1), Math.max(0, total - 1));
  const slide = classData.slides[current];

  const [notesOpen, setNotesOpen] = useState(false);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [projector, setProjector] = useState(false);
  const [fullscreen, setFullscreen] = useState(Boolean(document.fullscreenElement));
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  useEffect(() => {
    function onFullscreenChange() {
      setFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  useEffect(() => {
    setOverviewOpen(false);
    setHelpOpen(false);
  }, [classData.id]);

  const goTo = useCallback(
    (nextIndex) => {
      const clamped = Math.min(Math.max(0, nextIndex), total - 1);
      if (clamped === current) return;
      onSlide(classData.id, clamped + 1);
    },
    [classData.id, current, onSlide, total]
  );

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        showToast("Pantalla completa desactivada");
      } else if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
        showToast("Pantalla completa activa · Esc para salir");
      } else {
        showToast("Este navegador no permite pantalla completa");
      }
    } catch (error) {
      showToast("No se pudo activar la pantalla completa");
    }
  }, [showToast]);

  const toggleProjector = useCallback(() => {
    setProjector((value) => {
      showToast(value ? "Modo proyector desactivado" : "Modo proyector · P para salir");
      return !value;
    });
  }, [showToast]);

  useEffect(() => {
    function onKeyDown(event) {
      const target = event.target;
      if (target instanceof Element && target.closest('input, textarea, select, [contenteditable="true"]')) {
        return;
      }
      if (event.altKey || event.ctrlKey || event.metaKey) return;

      const key = event.key;

      if (key === "Escape") {
        if (overviewOpen) {
          event.preventDefault();
          setOverviewOpen(false);
        } else if (helpOpen) {
          event.preventDefault();
          setHelpOpen(false);
        } else if (notesOpen) {
          event.preventDefault();
          setNotesOpen(false);
        } else if (document.fullscreenElement) {
          // El navegador se encarga de salir de pantalla completa.
          document.exitFullscreen?.().catch(() => {});
        }
        return;
      }

      if (overviewOpen) return;

      switch (key) {
        case "ArrowRight":
          event.preventDefault();
          goTo(current + 1);
          break;
        case "ArrowLeft":
          event.preventDefault();
          goTo(current - 1);
          break;
        case "Home":
          event.preventDefault();
          goTo(0);
          break;
        case "End":
          event.preventDefault();
          goTo(total - 1);
          break;
        case "f":
        case "F":
          event.preventDefault();
          toggleFullscreen();
          break;
        case "n":
        case "N":
          event.preventDefault();
          setNotesOpen((value) => !value);
          break;
        case "o":
        case "O":
          event.preventDefault();
          setOverviewOpen((value) => !value);
          break;
        case "p":
        case "P":
          event.preventDefault();
          toggleProjector();
          break;
        case "h":
        case "H":
          event.preventDefault();
          setHelpOpen((value) => !value);
          break;
        default:
          break;
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [current, goTo, helpOpen, notesOpen, overviewOpen, toggleFullscreen, toggleProjector, total]);

  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let tracking = false;

    function onTouchStart(event) {
      if (overviewOpen || notesOpen || helpOpen) return;
      if (event.touches.length !== 1) {
        tracking = false;
        return;
      }
      tracking = true;
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
    }

    function onTouchMove(event) {
      if (!tracking) return;
      const touch = event.touches && event.touches[0];
      if (!touch) return;
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.2 && event.cancelable) {
        event.preventDefault();
      }
    }

    function onTouchEnd(event) {
      if (!tracking) return;
      tracking = false;
      const touch = event.changedTouches && event.changedTouches[0];
      if (!touch) return;
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      goTo(dx < 0 ? current + 1 : current - 1);
    }

    function onTouchCancel() {
      tracking = false;
    }

    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchCancel, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [current, goTo, helpOpen, notesOpen, overviewOpen]);

  const progress = useMemo(() => ((current + 1) / total) * 100, [current, total]);

  return (
    <div className={`presentation ${projector ? "projector-mode" : ""}`.trim()}>
      <Navigation
        classData={classData}
        classes={classes}
        index={current}
        total={total}
        onHome={onHome}
        onGoClass={onGoClass}
        onPrev={() => goTo(current - 1)}
        onNext={() => goTo(current + 1)}
        notesOpen={notesOpen}
        onToggleNotes={() => setNotesOpen((value) => !value)}
        overviewOpen={overviewOpen}
        onToggleOverview={() => setOverviewOpen((value) => !value)}
        projector={projector}
        onToggleProjector={toggleProjector}
        fullscreen={fullscreen}
        onToggleFullscreen={toggleFullscreen}
        helpOpen={helpOpen}
        onToggleHelp={() => setHelpOpen((value) => !value)}
      />

      <div className="deck-viewport">
        <div className="deck-stage">
          <Slide key={slide.id} slide={slide} total={total} />
        </div>
      </div>

      <button
        type="button"
        className="deck-edge prev"
        onClick={() => goTo(current - 1)}
        aria-label="Diapositiva anterior"
        title="Anterior (←)"
      >
        ←
      </button>
      <button
        type="button"
        className="deck-edge next"
        onClick={() => goTo(current + 1)}
        aria-label="Diapositiva siguiente"
        title="Siguiente (→)"
      >
        →
      </button>

      <div className="deck-progress" aria-hidden="true">
        <div className="deck-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <TeacherNotes
        slide={slide}
        classData={classData}
        index={current}
        total={total}
        open={notesOpen}
        onClose={() => setNotesOpen(false)}
        onPrev={() => goTo(current - 1)}
        onNext={() => goTo(current + 1)}
      />

      {overviewOpen ? (
        <Overview
          classData={classData}
          current={current}
          onClose={() => setOverviewOpen(false)}
          onSelect={goTo}
        />
      ) : null}

      {helpOpen ? <Help onClose={() => setHelpOpen(false)} /> : null}

      {toast ? (
        <div className="deck-toast" role="status">
          {toast}
        </div>
      ) : null}
    </div>
  );
}
