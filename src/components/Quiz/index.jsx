import { useMemo, useState } from "react";

const LETTERS = ["A", "B", "C", "D", "E"];

export default function Quiz({ quiz }) {
  const questions = quiz?.questions || [];
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(() => Array(questions.length).fill(null));
  const [finished, setFinished] = useState(false);

  const score = useMemo(
    () => answers.reduce((total, answer, i) => total + (answer === questions[i]?.answer ? 1 : 0), 0),
    [answers, questions]
  );

  if (questions.length === 0) return null;

  if (finished) {
    const percent = Math.round((score / questions.length) * 100);
    let title = "Buen punto de partida";
    let text = "Volvé a mirar las diapositivas de los conceptos que fallaron y probá de nuevo.";
    if (percent >= 80) {
      title = "Comprensión sólida";
      text = "Podés explicar los conceptos centrales y reconocer sus límites. Pasá al resumen y anotá una duda para llevar.";
    } else if (percent >= 60) {
      title = "Comprensión en construcción";
      text = "La base está. Revisá las explicaciones de las respuestas incorrectas y volvé a intentarlo.";
    }

    return (
      <div className="quiz-result">
        <div className="quiz-result-number">
          {score}/{questions.length}
        </div>
        <h3>{title}</h3>
        <p>
          {percent}% de respuestas correctas. {text}
        </p>
        <div className="quiz-actions">
          <button
            type="button"
            className="quiz-btn"
            onClick={() => {
              setAnswers(Array(questions.length).fill(null));
              setCurrent(0);
              setFinished(false);
            }}
          >
            Reintentar
          </button>
          <span className="quiz-hint">Cada intento es una nueva oportunidad para explicar.</span>
        </div>
      </div>
    );
  }

  const question = questions[current];
  const selected = answers[current];
  const answered = selected !== null;
  const isCorrect = answered && selected === question.answer;

  function choose(optionIndex) {
    if (answered) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[current] = optionIndex;
      return next;
    });
  }

  function next() {
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1);
    } else {
      setFinished(true);
    }
  }

  return (
    <div className="quiz-card">
      <div className="quiz-meta">
        <span>
          Pregunta {current + 1} de {questions.length}
        </span>
        <span className="quiz-dots" aria-hidden="true">
          {questions.map((_, i) => (
            <span
              key={i}
              className={`quiz-dot ${answers[i] !== null ? "done" : ""} ${i === current ? "current" : ""}`}
            />
          ))}
        </span>
      </div>

      <h3 className="quiz-question">{question.question}</h3>

      <div className="quiz-options" role="group" aria-label="Opciones de respuesta">
        {question.options.map((option, i) => {
          let stateClass = "";
          if (answered && i === question.answer) stateClass = "correct";
          else if (answered && i === selected) stateClass = "wrong";
          return (
            <button
              key={i}
              type="button"
              className={`quiz-option ${stateClass}`.trim()}
              disabled={answered}
              onClick={() => choose(i)}
              aria-pressed={selected === i}
            >
              <span className="quiz-option-letter">{LETTERS[i]}</span>
              <span>{option}</span>
            </button>
          );
        })}
      </div>

      {answered ? (
        <div className={`quiz-feedback ${isCorrect ? "ok" : "bad"}`} role="status">
          <strong>{isCorrect ? "Correcto" : "Revisá esta idea"}</strong>
          {question.explanation}
        </div>
      ) : null}

      <div className="quiz-actions">
        {answered ? (
          <button type="button" className="quiz-btn" onClick={next}>
            {current < questions.length - 1 ? "Siguiente pregunta" : "Ver resultado"}
          </button>
        ) : (
          <span className="quiz-hint">Elegí una opción para recibir retroalimentación.</span>
        )}
        <span className="quiz-hint">
          Aciertos: {score}/{answers.filter((a) => a !== null).length || 0}
        </span>
      </div>
    </div>
  );
}
