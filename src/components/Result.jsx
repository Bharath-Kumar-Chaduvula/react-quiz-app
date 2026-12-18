function Result({ score, total, onRestart }) {
  const percentage = total === 0 ? 0 : Math.round((score / total) * 100);
  const message = percentage === 100
    ? 'Perfect score. Excellent work!'
    : percentage >= 60
      ? 'Nice work. Keep practising!'
      : 'Good effort. Every attempt helps you learn.';

  return (
    <section className="result-card" aria-labelledby="result-title">
      <div className="result-icon" aria-hidden="true">🏆</div>
      <p className="eyebrow">QUIZ COMPLETED</p>
      <h2 id="result-title">Your results</h2>
      <p className="result-score">{score}<span> / {total}</span></p>
      <p className="result-percentage">{percentage}% correct</p>
      <p className="result-message">{message}</p>
      <button className="primary-button restart-button" onClick={onRestart} type="button">
        Try again
      </button>
    </section>
  );
}

export default Result;
