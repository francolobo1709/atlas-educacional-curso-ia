import { useState } from "react";

export default function Classify({ classify }) {
  const [answers, setAnswers] = useState({});
  const items = classify?.items || [];
  const buckets = classify?.buckets || [];
  const solved = items.filter((_, i) => answers[i]?.correct).length;

  if (items.length === 0) return null;

  function choose(index, bucket) {
    if (answers[index]?.correct) return;
    const item = items[index];
    setAnswers((prev) => ({
      ...prev,
      [index]: { choice: bucket, correct: bucket === item.bucket }
    }));
  }

  return (
    <div className="classify-wrap">
      <div className="classify-instruction">
        <span>{classify.instruction || "Elegí la categoría que corresponde a cada caso."}</span>
        <span className="classify-progress">
          {solved} de {items.length} clasificados
        </span>
      </div>

      {items.map((item, index) => {
        const answer = answers[index];
        const correct = Boolean(answer?.correct);
        const wrongChoice = answer && !answer.correct ? answer.choice : null;

        return (
          <div className={`classify-item ${correct ? "correct" : ""}`.trim()} key={index}>
            <div className="classify-text">
              {item.text}
              {correct ? <small>{item.explanation}</small> : null}
              {wrongChoice ? (
                <small className="classify-hint-bad">
                  {item.hint || "No es esa categoría. Volvé a intentar."}
                </small>
              ) : null}
            </div>

            <div className="classify-buckets" role="group" aria-label={`Categorías para: ${item.text}`}>
              {buckets.map((bucket) => (
                <button
                  key={bucket}
                  type="button"
                  className={`classify-bucket ${wrongChoice === bucket ? "wrong" : ""}`.trim()}
                  disabled={correct}
                  onClick={() => choose(index, bucket)}
                >
                  {bucket}
                </button>
              ))}
            </div>
          </div>
        );
      })}

      {solved === items.length ? (
        <div className="classify-done" role="status">
          <strong>Clasificación completa</strong>
          {classify.closing || "Volvé a justificar oralmente por qué cada caso pertenece a esa categoría."}
        </div>
      ) : null}
    </div>
  );
}
