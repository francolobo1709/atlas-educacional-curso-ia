/**
 * Diagram: capa visual para el contenido pedagógico heredado (tablas, flujos,
 * líneas de tiempo y tarjetas). El HTML ya fue producido y saneado en la etapa
 * anterior; aquí solo se envuelve con los estilos de la presentación.
 */
export default function Diagram({ html, className = "" }) {
  if (!html) return null;
  return (
    <div
      className={`legacy-content diagram-content ${className}`.trim()}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
