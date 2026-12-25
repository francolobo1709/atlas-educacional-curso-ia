import clase1 from "./clase-1-fundamentos/index.js";
import clase2 from "./clase-2-prompting/index.js";
import clase3 from "./clase-3-opencode/index.js";
import clase4 from "./clase-4-atlas-manager/index.js";
import clase5 from "./clase-5-medicina-autocad/index.js";

export const classes = [clase1, clase2, clase3, clase4, clase5];

export const classById = Object.fromEntries(classes.map((item) => [item.id, item]));

export const course = {
  title: "Curso de Inteligencia Artificial",
  brand: "Atlas Educacional",
  subtitle: "Cinco clases para comprender, aplicar y verificar la IA.",
  totalClasses: classes.length,
  totalMinutes: classes.reduce((sum, item) => sum + (item.duration || 0), 0),
  totalSlides: classes.reduce((sum, item) => sum + item.slideCount, 0)
};

export default classes;
