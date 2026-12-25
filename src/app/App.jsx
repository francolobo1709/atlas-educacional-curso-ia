import { useCallback, useEffect, useState } from "react";
import { classById, classes, course } from "../classes/index.js";
import Home from "../components/Home/index.jsx";
import Presentation from "../components/Presentation/index.jsx";
import { parseHash, routes } from "./routes.js";

function readRoute() {
  return parseHash(window.location.hash);
}

function NotFound({ onHome }) {
  return (
    <div className="home-page">
      <main className="section" style={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
        <div className="wrap" style={{ maxWidth: "680px", textAlign: "center" }}>
          <span className="kicker">Ruta no encontrada</span>
          <h1 className="slide-title" style={{ margin: "18px auto 16px", maxWidth: "100%" }}>
            Esta diapositiva no existe en el curso
          </h1>
          <p style={{ fontSize: "18px", lineHeight: 1.5, color: "var(--atlas-gray)", marginBottom: "28px" }}>
            El enlace puede estar incompleto o la clase indicada no forma parte de esta versión. Volvé a la portada para
            elegir una de las cinco clases.
          </p>
          <button type="button" className="btn solid" onClick={onHome}>
            ← Volver a la portada
          </button>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    function onHashChange() {
      setRoute(readRoute());
    }

    window.addEventListener("hashchange", onHashChange);
    if (!window.location.hash) {
      window.history.replaceState(null, "", routes.home());
    }
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const classData = route.name === "class" ? classById[route.classId] : null;
    document.title = classData
      ? `${String(classData.number).padStart(2, "0")} · ${classData.title} — ${course.title}`
      : `${course.title} · ${course.brand}`;

    if (classData) {
      window.scrollTo(0, 0);
    }
  }, [route]);

  const go = useCallback((hash, { replace = false } = {}) => {
    if (replace) {
      window.history.replaceState(null, "", hash);
    } else if (window.location.hash !== hash) {
      window.location.hash = hash;
    }
    setRoute(parseHash(hash));
  }, []);

  const goHome = useCallback(() => go(routes.home()), [go]);

  const openClass = useCallback(
    (classId, slide = 1) => {
      if (!classById[classId]) return;
      go(routes.class(classId, slide));
    },
    [go]
  );

  const handleSlide = useCallback(
    (classId, slide) => {
      if (!classById[classId]) return;
      go(routes.class(classId, slide), { replace: true });
    },
    [go]
  );

  if (route.name === "class") {
    const classData = classById[route.classId];
    if (classData) {
      return (
        <Presentation
          classData={classData}
          classes={classes}
          slideNumber={route.slide || 1}
          onSlide={handleSlide}
          onHome={goHome}
          onGoClass={openClass}
        />
      );
    }
  }

  if (route.name === "home") {
    return <Home onOpenClass={openClass} />;
  }

  return <NotFound onHome={goHome} />;
}
