import legacy from "./slides/legacySlides.js";
import { enhancements } from "./slides/enhancements.js";
import { extraSlides } from "./slides/extraSlides.js";
import { buildClass } from "../../app/buildClass.js";

export default buildClass({
  id: "clase-2-prompting",
  number: 2,
  title: "Prompt Engineering",
  shortTitle: "Prompting",
  subtitle: "Cómo convertir una intención en instrucciones claras, verificables y reproducibles.",
  description:
    "Anatomía de un prompt, técnicas para ordenar el pedido, diferencia entre contexto, RAG, herramientas y MCP, y una rúbrica para evaluar respuestas.",
  duration: 120,
  level: "Introductorio",
  coverPhoto: "c2-cover-desk.webp",
  coverAlt: "Escritorio de trabajo con laptop, cuaderno y una taza de café.",
  topics: [
    "Seis partes del prompt",
    "Few-shot y descomposición",
    "RAG, embeddings y MCP",
    "Rúbrica de evaluación",
    "Actividad integradora final"
  ],
  legacy,
  enhancements,
  extra: extraSlides
});
