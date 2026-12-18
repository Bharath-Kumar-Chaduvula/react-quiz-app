function ProgressBar({ current, total }) {
  const percentage = total === 0 ? 0 : (current / total) * 100;

  return (
    <div className="progress-section">
      <div className="progress-label">
        <span>Quiz progress</span>
        <span>{current} of {total}</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuemin="0"
        aria-valuemax={total}
        aria-valuenow={current}
        aria-label="Quiz progress"
      >
        <div className="progress-fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

export default ProgressBar;
