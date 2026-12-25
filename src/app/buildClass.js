import { assetUrl, photoCredit } from "./assets.js";

function normalizePhoto(input, fallbackAlt = "") {
  if (!input) return null;
  const photo = typeof input === "string" ? { src: input } : { ...input };
  const file = photo.src;
  if (!file) return null;
  return {
    ...photo,
    src: assetUrl(file),
    alt: photo.alt || fallbackAlt || "Fotografía de apoyo",
    credit: photoCredit(file)
  };
}

function normalizeMedia(input, fallbackAlt = "") {
  return normalizePhoto(input, fallbackAlt);
}

function defaultObjective(layout, title, classTitle) {
  if (layout === "cover") return "Encuadrar la clase, activar la atención y explicitar el recorrido.";
  if (layout === "quiz") return "Comprobar la comprensión de los conceptos clave de la clase.";
  if (layout === "classify") return "Clasificar casos concretos y justificar la decisión con los criterios estudiados.";
  if (layout === "activity") return "Aplicar lo aprendido en un entregable observable y defendible.";
  return `Comprender y poder explicar con palabras propias: ${title}.`;
}

function defaultGuide(slide, classData) {
  const layout = slide.layout;
  let how = "Leé la idea central, mostrala en pantalla y pedí que la reformulen con sus palabras antes de avanzar.";
  let example = "Conectá el concepto con una situación del aula, del trabajo o de la vida cotidiana.";
  let question = `¿Cómo explicarías “${slide.title}” con un ejemplo propio?`;
  let expected = "Una explicación precisa, con un ejemplo concreto y al menos un límite o condición.";
  let transition = "Avanzá a la siguiente diapositiva y conectá esta idea con lo que viene.";

  if (layout === "cover") {
    how = "Abrí la clase con el encuadre general y el objetivo del encuentro. No resuelvas el tema todavía.";
    example = "Contá una situación cotidiana en la que la IA ya esté presente para activar la atención.";
    question = "¿Qué esperan poder hacer al terminar la clase?";
    expected = "Respuestas vinculadas con comprender, aplicar y verificar, no solo con “usar una herramienta”.";
    transition = "Mostrá el recorrido de la clase y pasá a los objetivos.";
  }

  if (layout === "photo") {
    how = "Usá la fotografía como disparador: describí la escena, leé la idea central y señalá los puntos clave.";
    example = slide.photo?.example || "Pedí que relacionen la imagen con una experiencia propia.";
    question = slide.photo?.cue ? `Para conversar: ${slide.photo.cue}` : question;
    expected = "Una respuesta que tome la idea central y la conecte con un caso real, reconociendo un límite.";
    transition = "Tomá una o dos respuestas del grupo y conectalas con la próxima diapositiva.";
  }

  if (layout === "quiz") {
    how = "Pedí que respondan primero de forma individual y después compartan con la persona de al lado.";
    example = "Si una respuesta es incorrecta, pedí que expliquen por qué la opción correcta lo es.";
    question = "¿Qué pregunta les resultó más difícil y por qué?";
    expected = "La opción correcta acompañada de una justificación que use los conceptos de la clase.";
    transition = "Cerrá con el resumen y los puntos que conviene repasar.";
  }

  if (layout === "classify") {
    how = "Pedí que clasifiquen cada caso y que digan en voz alta el criterio que usaron.";
    example = "Ante un error, pedí que vuelvan a leer la definición antes de probar otra categoría.";
    question = "¿Qué pista del caso permite decidir la categoría?";
    expected = "La categoría correcta y la mención del criterio que distingue ese nivel o rol.";
    transition = "Cerrá con la idea de que clasificar obliga a distinguir lo específico de lo general.";
  }

  if (layout === "activity") {
    how = "Presentá la consigna, el tiempo y el entregable. Leé los criterios de evaluación antes de que empiecen.";
    example = "Mostrá un ejemplo breve de entregable aceptable y otro incompleto.";
    question = "¿Qué van a producir y cómo van a saber que está bien?";
    expected = "El estudiante nombra el entregable y lo vincula con al menos dos criterios de la rúbrica.";
    transition = "Acompañá la práctica, pedí una puesta en común breve y conectá con la evaluación final.";
  }

  return {
    how: slide.how || how,
    example: slide.example || example,
    question: slide.question || question,
    expected: slide.expected || expected,
    transition: slide.transition || transition
  };
}

function makeSlide(raw, index, enh, classData) {
  const isLegacy = Boolean(raw && (raw.titulo || raw.subtitulo));
  const title = isLegacy ? raw.titulo : enh.title;
  const kicker = isLegacy ? raw.kicker || "" : enh.kicker || "";
  const lead = isLegacy ? raw.lead || raw.subtitulo || "" : enh.lead || "";
  const layout =
    enh.layout ||
    (index === 1 ? "cover" : enh.quiz ? "quiz" : enh.activity ? "activity" : enh.classify ? "classify" : "content");

  const duration = enh.duration || (isLegacy ? raw.minutos || "" : "") || "";

  const slide = {
    id: "", // se asigna al final, cuando la diapositiva ya tiene su posición definitiva
    layout,
    tipo: isLegacy ? raw.tipo || "content" : "extra",
    kicker,
    title,
    lead,
    duration,
    notes: isLegacy ? raw.notas || "" : enh.notes || "",
    html: isLegacy ? raw.html || "" : enh.html || "",
    objective: enh.objective || defaultObjective(layout, title, classData.title),
    photo: normalizePhoto(enh.photo, `Fotografía de apoyo para ${title}`),
    media: normalizeMedia(enh.media, `Imagen de apoyo para ${title}`),
    quiz: enh.quiz || null,
    classify: enh.classify || null,
    activity: enh.activity
      ? {
          ...enh.activity,
          image: normalizePhoto(enh.activity.image, "Fotografía de la actividad")
        }
      : null,
    cover: null,
    classId: classData.id,
    classTitle: classData.title,
    classNumber: classData.number,
    classShortTitle: classData.shortTitle
  };

  if (layout === "cover") {
    const cover = enh.cover || {};
    slide.cover = {
      src: assetUrl(cover.src || classData.coverPhoto),
      alt: cover.alt || classData.coverAlt || "Portada de la clase",
      credit: cover.credit || photoCredit(cover.src || classData.coverPhoto),
      subtitle: cover.subtitle || lead || classData.subtitle,
      meta: cover.meta || (isLegacy ? raw.meta : "") || "ATLAS EDUCACIONAL · Curso de Inteligencia Artificial",
      index: cover.index || (isLegacy ? raw.minutos : "") || `Clase ${classData.number} de 5`,
      plaque: cover.plaque || "",
      logo: cover.logo || ""
    };
  }

  slide.guide = {
    ...defaultGuide(slide, classData),
    ...(enh.how ? { how: enh.how } : {}),
    ...(enh.example ? { example: enh.example } : {}),
    ...(enh.question ? { question: enh.question } : {}),
    ...(enh.expected ? { expected: enh.expected } : {}),
    ...(enh.transition ? { transition: enh.transition } : {})
  };

  return { slide, legacyIndex: isLegacy ? index : null };
}

/**
 * Construye una clase completa a partir de los módulos heredados y de las
 * capas React (fotografía, quiz, clasificación, actividad y guía docente).
 * No muta los datos de entrada.
 */
export function buildClass(config) {
  const { legacy = [], enhancements = {}, extra = [] } = config;
  const built = legacy.map((raw, i) => {
    const index = i + 1;
    return makeSlide(raw, index, enhancements[index] || {}, config);
  });

  const extrasByAfter = new Map();
  for (const item of extra) {
    const after = Number.isFinite(item.after) ? item.after : 0;
    const normalized = makeSlide(null, null, { ...item, layout: item.layout || "classify" }, config);
    if (!extrasByAfter.has(after)) extrasByAfter.set(after, []);
    extrasByAfter.get(after).push(normalized.slide);
  }

  const ordered = [];
  if (extrasByAfter.has(0)) ordered.push(...extrasByAfter.get(0));
  for (const entry of built) {
    ordered.push(entry.slide);
    if (extrasByAfter.has(entry.legacyIndex)) {
      ordered.push(...extrasByAfter.get(entry.legacyIndex));
    }
  }

  const slides = ordered.map((slide, i) => ({
    ...slide,
    order: i + 1,
    numberLabel: String(i + 1).padStart(2, "0"),
    id: `${config.id}-${String(i + 1).padStart(2, "0")}`
  }));

  const totalMinutes = slides.reduce((sum, slide) => {
    const match = String(slide.duration || "").match(/(\d+)\s*(?:min|minutos)/i);
    return sum + (match ? Number(match[1]) : 0);
  }, 0);

  return {
    ...config,
    slides,
    slideCount: slides.length,
    programMinutes: totalMinutes || config.duration || 120
  };
}
