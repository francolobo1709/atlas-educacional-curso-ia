/* ============================================================
   ATLAS EDUCACIONAL — Motor de presentación local
   Sin dependencias externas. Funciona sirviendo la carpeta con
   `python3 -m http.server` o abriendo el index.html directamente.
   ============================================================ */

(function () {
  "use strict";

  function boot() {
    var slides = Array.isArray(window.ATLAS_SLIDES) ? window.ATLAS_SLIDES.slice() : [];
    if (!slides.length) {
      document.body.innerHTML =
        '<main style="padding:40px;font-family:sans-serif">' +
        "<h1>ATLAS EDUCACIONAL</h1><p>No se encontraron diapositivas para esta clase.</p></main>";
      return;
    }

    var app = document.getElementById("app") || document.body;
    var assetBase = document.body.dataset.assets || "../shared/assets";
    var homeHref = document.body.dataset.home || "../index.html";
    var courseName = document.body.dataset.curso || "Curso de Inteligencia Artificial";
    var classLabel = document.body.dataset.clase || "";
    var logoDark = assetBase + "/atlas-logo.png";
    var logoWhite = assetBase + "/atlas-logo-white.png";

    var shell = document.createElement("div");
    shell.className = "deck-shell";
    shell.innerHTML =
      '<main class="deck-stage" id="deck-stage" aria-live="polite"></main>' +
      '<div class="deck-progress" aria-hidden="true"><div class="deck-progress-fill" id="deck-progress-fill"></div></div>' +
      '<div class="deck-home"><a href="' + homeHref + '">← Volver al curso</a></div>' +
      '<div class="deck-controls" role="group" aria-label="Controles de presentación">' +
        '<button type="button" id="deck-prev" aria-label="Diapositiva anterior" title="Anterior (←)">←</button>' +
        '<span class="deck-counter" id="deck-counter">1 / ' + slides.length + '</span>' +
        '<button type="button" id="deck-next" aria-label="Diapositiva siguiente" title="Siguiente (→)">→</button>' +
        '<button type="button" id="deck-grid" aria-label="Vista general" title="Vista general (O)">☰</button>' +
        '<button type="button" id="deck-notes-btn" aria-label="Mostrar u ocultar notas del docente" title="Notas (N)">N</button>' +
        '<button type="button" id="deck-full" aria-label="Pantalla completa" title="Pantalla completa (F)">⤢</button>' +
      '</div>' +
      '<aside class="deck-notes" id="deck-notes" aria-live="polite">' +
        '<span class="deck-notes-title">Notas del docente</span>' +
        '<div id="deck-notes-body"></div>' +
      '</aside>' +
      '<div class="deck-overview" id="deck-overview" aria-label="Vista general de diapositivas">' +
        '<div class="overview-header"><h2>Vista general</h2><span class="small" style="color:rgba(255,255,255,.7)">Elegí una diapositiva · Esc para cerrar</span></div>' +
        '<div class="overview-grid" id="overview-grid"></div>' +
      '</div>' +
      '<div class="deck-help" id="deck-help">' +
        '<strong>Atajos</strong><br>' +
        '<kbd>←</kbd><kbd>→</kbd> / <kbd>Espacio</kbd> navegar<br>' +
        '<kbd>Inicio</kbd><kbd>Fin</kbd> primera / última<br>' +
        '<kbd>N</kbd> notas del docente<br>' +
        '<kbd>O</kbd> vista general<br>' +
        '<kbd>F</kbd> pantalla completa<br>' +
        '<kbd>H</kbd> ocultar / mostrar interfaz<br>' +
        '<kbd>?</kbd> esta ayuda<br>' +
        '<kbd>Esc</kbd> cerrar paneles' +
      '</div>';

    app.appendChild(shell);

    var stage = document.getElementById("deck-stage");
    var counter = document.getElementById("deck-counter");
    var progress = document.getElementById("deck-progress-fill");
    var notesPanel = document.getElementById("deck-notes");
    var notesBody = document.getElementById("deck-notes-body");
    var overview = document.getElementById("deck-overview");
    var overviewGrid = document.getElementById("overview-grid");
    var help = document.getElementById("deck-help");
    var current = 0;
    var touchX = null;
    var touchY = null;

    function safeText(value) {
      return String(value == null ? "" : value);
    }

    function renderCover(s) {
      return (
        '<div class="cover-inner">' +
          '<div>' +
            '<div class="cover-top">' +
              '<img class="cover-logo" src="' + logoWhite + '" alt="ATLAS Educacional">' +
            '</div>' +
            '<div class="cover-rule"></div>' +
          '</div>' +
          '<div class="cover-main">' +
            '<div class="cover-kicker">' + safeText(s.kicker) + '</div>' +
            '<h1 class="cover-title">' + safeText(s.titulo) + '</h1>' +
            '<p class="cover-subtitle">' + safeText(s.subtitulo) + '</p>' +
            (s.html ? '<div class="mt-2">' + s.html + "</div>" : "") +
          '</div>' +
          '<div class="cover-bottom">' +
            '<span>' + safeText(s.institucion || "ATLAS EDUCACIONAL") + '</span>' +
            '<span class="cover-meta">' + safeText(s.meta || courseName) + '<br>' + safeText(s.minutos || "120 minutos") + '</span>' +
          '</div>' +
        '</div>'
      );
    }

    function renderSection(s) {
      return (
        '<div class="section-num">' + safeText(s.numero) + '</div>' +
        '<h2 class="section-title">' + safeText(s.titulo) + '</h2>' +
        '<p class="section-sub">' + safeText(s.subtitulo || "") + '</p>' +
        (s.html ? '<div class="slide-content mt-2">' + s.html + "</div>" : "") +
        '<footer class="slide-footer"><span>' + safeText(classLabel || courseName) + '</span><span>' + safeText(s.minutos || "") + '</span></footer>'
      );
    }

    function renderContent(s) {
      var lead = s.lead ? '<p class="lead">' + s.lead + "</p>" : "";
      return (
        '<header class="slide-header">' +
          '<div>' +
            '<span class="kicker">' + safeText(s.kicker) + '</span>' +
            '<h2 class="slide-title">' + safeText(s.titulo) + '</h2>' +
          '</div>' +
          '<img class="slide-logo" src="' + logoDark + '" alt="ATLAS Educacional">' +
        '</header>' +
        lead +
        '<div class="slide-content">' + (s.html || "") + '</div>' +
        '<footer class="slide-footer">' +
          '<span>' + safeText(classLabel || courseName) + '</span>' +
          '<span>' + safeText(s.minutos || "") + '</span>' +
        '</footer>'
      );
    }

    function buildSlides() {
      slides.forEach(function (s, index) {
        var section = document.createElement("section");
        section.className = "slide tipo-" + (s.tipo || "content");
        section.dataset.index = String(index);
        section.setAttribute("aria-hidden", "true");
        if (s.tipo === "cover") {
          section.innerHTML = renderCover(s);
        } else if (s.tipo === "section") {
          section.innerHTML = renderSection(s);
        } else {
          section.innerHTML = renderContent(s);
        }
        stage.appendChild(section);
      });
    }

    function buildOverview() {
      slides.forEach(function (s, index) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "overview-item";
        btn.dataset.index = String(index);
        var num = document.createElement("span");
        num.className = "ov-num";
        num.textContent = String(index + 1).padStart(2, "0");
        var title = document.createElement("span");
        title.textContent = s.tipo === "cover" ? "Portada · " + s.titulo : (s.titulo || "Diapositiva");
        btn.appendChild(num);
        btn.appendChild(title);
        btn.addEventListener("click", function () {
          go(index);
          closePanels();
        });
        overviewGrid.appendChild(btn);
      });
    }

    function updateNotes() {
      var s = slides[current];
      notesBody.innerHTML = s.notas || "Sin notas para esta diapositiva.";
    }

    function go(index, updateHash) {
      if (index < 0) index = 0;
      if (index > slides.length - 1) index = slides.length - 1;
      current = index;

      var nodes = stage.querySelectorAll(".slide");
      nodes.forEach(function (node, i) {
        var active = i === current;
        node.classList.toggle("active", active);
        node.setAttribute("aria-hidden", active ? "false" : "true");
      });

      var s = slides[current];
      stage.dataset.tipo = s.tipo || "content";
      counter.textContent = (current + 1) + " / " + slides.length;
      progress.style.width = (((current + 1) / slides.length) * 100) + "%";
      updateNotes();

      overviewGrid.querySelectorAll(".overview-item").forEach(function (btn, i) {
        btn.classList.toggle("current", i === current);
      });

      if (updateHash !== false) {
        try {
          history.replaceState(null, "", "#slide-" + (current + 1));
        } catch (e) {
          /* file:// puede restringir history; no es crítico */
        }
      }
    }

    function next() { go(current + 1); }
    function prev() { go(current - 1); }

    function closePanels() {
      overview.classList.remove("open");
      help.classList.remove("open");
    }

    function toggleOverview() {
      var willOpen = !overview.classList.contains("open");
      closePanels();
      if (willOpen) overview.classList.add("open");
    }

    function toggleNotes() {
      notesPanel.classList.toggle("open");
    }

    function toggleHelp() {
      help.classList.toggle("open");
    }

    function toggleFullscreen() {
      if (!document.fullscreenElement) {
        var el = document.documentElement;
        if (el.requestFullscreen) {
          el.requestFullscreen().catch(function () {});
        }
      } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(function () {});
      }
    }

    document.getElementById("deck-prev").addEventListener("click", prev);
    document.getElementById("deck-next").addEventListener("click", next);
    document.getElementById("deck-grid").addEventListener("click", toggleOverview);
    document.getElementById("deck-notes-btn").addEventListener("click", toggleNotes);
    document.getElementById("deck-full").addEventListener("click", toggleFullscreen);

    window.addEventListener("keydown", function (event) {
      var target = event.target;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      switch (event.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
        case " ":
          event.preventDefault();
          if (overview.classList.contains("open")) return;
          next();
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
          event.preventDefault();
          if (overview.classList.contains("open")) return;
          prev();
          break;
        case "Home":
          event.preventDefault();
          go(0);
          break;
        case "End":
          event.preventDefault();
          go(slides.length - 1);
          break;
        case "f":
        case "F":
          event.preventDefault();
          toggleFullscreen();
          break;
        case "n":
        case "N":
          event.preventDefault();
          toggleNotes();
          break;
        case "o":
        case "O":
        case "g":
        case "G":
          event.preventDefault();
          toggleOverview();
          break;
        case "h":
        case "H":
          event.preventDefault();
          document.body.classList.toggle("hide-ui");
          break;
        case "?":
          event.preventDefault();
          toggleHelp();
          break;
        case "Escape":
          document.body.classList.remove("hide-ui");
          closePanels();
          break;
        default:
          break;
      }
    });

    stage.addEventListener("touchstart", function (event) {
      if (event.touches.length !== 1) return;
      touchX = event.touches[0].clientX;
      touchY = event.touches[0].clientY;
    }, { passive: true });

    stage.addEventListener("touchend", function (event) {
      if (touchX === null || !event.changedTouches.length) return;
      var dx = event.changedTouches[0].clientX - touchX;
      var dy = event.changedTouches[0].clientY - touchY;
      touchX = null;
      touchY = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) next(); else prev();
      }
    }, { passive: true });

    document.addEventListener("fullscreenchange", function () {
      var btn = document.getElementById("deck-full");
      btn.textContent = document.fullscreenElement ? "⤡" : "⤢";
    });

    window.addEventListener("hashchange", function () {
      var match = /^#slide-(\d+)$/.exec(window.location.hash);
      if (match) {
        var index = parseInt(match[1], 10) - 1;
        if (!isNaN(index)) go(index, false);
      }
    });

    buildSlides();
    buildOverview();

    var hashMatch = /^#slide-(\d+)$/.exec(window.location.hash);
    if (hashMatch) {
      var initial = parseInt(hashMatch[1], 10) - 1;
      go(isNaN(initial) ? 0 : initial, false);
    } else {
      go(0);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
