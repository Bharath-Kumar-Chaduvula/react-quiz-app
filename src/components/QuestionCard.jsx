function QuestionCard({ question, questionNumber, selected, onAnswer }) {
  return (
    <section className="question-card" aria-labelledby="question-title">
      <p className="question-number">QUESTION {String(questionNumber).padStart(2, '0')}</p>
      <h2 id="question-title">{question.question}</h2>

      <div className="options-list">
        {question.options.map((option, index) => {
          const isSelected = selected === option;
          const isCorrect = option === question.answer;
          let optionClass = 'option-button';

          if (selected && isSelected) {
            optionClass += isCorrect ? ' correct' : ' incorrect';
          } else if (selected && isCorrect) {
            optionClass += ' correct';
          }

          return (
            <button
              className={optionClass}
              key={`${questionNumber}-${index}`}
              type="button"
              onClick={() => onAnswer(option)}
              disabled={Boolean(selected)}
              aria-pressed={isSelected}
            >
              <span className="option-letter">{String.fromCharCode(65 + index)}</span>
              <span>{option}</span>
              {selected && isCorrect && <span className="option-status" aria-label="Correct answer">✓</span>}
              {selected && isSelected && !isCorrect && <span className="option-status" aria-label="Incorrect answer">×</span>}
            </button>
          );
        })}
      </div>

      {selected && (
        <div className={`feedback ${selected === question.answer ? 'feedback-correct' : 'feedback-incorrect'}`} role="status">
          <strong>{selected === question.answer ? 'Correct answer!' : 'Not quite!'}</strong>
          <p>{question.explanation}</p>
        </div>
      )}
    </section>
  );
}

export default QuestionCard;
