import legacy from "./slides/legacySlides.js";
import { enhancements } from "./slides/enhancements.js";
import { extraSlides as extra } from "./slides/extraSlides.js";
import { buildClass } from "../../app/buildClass.js";

export default buildClass({
  id: "clase-5-medicina-autocad",
  number: 5,
  title: "OpenCode en Medicina e Ingeniería",
  shortTitle: "Medicina e ingeniería",
  subtitle:
    "Datos clínicos con HL7 FHIR y MCP, y dibujo técnico con Autodesk y MCP: qué existe, qué es hipótesis y dónde manda la persona.",
  description:
    "Aplicación de OpenCode y MCP en dos dominios regulados: FHIR, registros clínicos, laboratorio y conciliación de medicamentos; AutoCAD, Civil 3D, Fusion y servidores comunitarios. Se distingue hecho verificado, hipótesis y responsabilidad humana.",
  duration: 120,
  level: "Avanzado",
  coverPhoto: "c5-cover-medicina.webp",
  coverAlt: "Profesional de la salud con guardapolvo y estetoscopio revisando información en un teléfono.",
  topics: ["HL7 FHIR", "MCP en salud", "AutoCAD y Civil 3D", "Fusion MCP", "Validación y supervisión humana"],
  legacy,
  enhancements,
  extra
});
