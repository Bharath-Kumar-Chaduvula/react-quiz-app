import { useState } from 'react';
import Header from './components/Header.jsx';
import ProgressBar from './components/ProgressBar.jsx';
import QuestionCard from './components/QuestionCard.jsx';
import Result from './components/Result.jsx';
import questions from './data/questions.js';
import './App.css';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const currentQuestion = questions[currentIndex];

  function handleAnswer(option) {
    // Ignore repeated clicks after an answer has been chosen.
    if (selectedAnswer || isComplete) return;

    setSelectedAnswer(option);

    if (option === currentQuestion.answer) {
      setScore((previousScore) => previousScore + 1);
    }
  }

  function handleNext() {
    if (!selectedAnswer) return;

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((previousIndex) => previousIndex + 1);
      setSelectedAnswer('');
    } else {
      setIsComplete(true);
    }
  }

  function handleRestart() {
    setCurrentIndex(0);
    setSelectedAnswer('');
    setScore(0);
    setIsComplete(false);
  }

  return (
    <main className="page-shell">
      <div className="quiz-container">
        <Header />

        <div className="quiz-panel">
          {!isComplete ? (
            <>
              <div className="panel-topline">
                <span className="topic-pill">General knowledge</span>
                <span className="score-label">Score: <strong>{score}</strong></span>
              </div>

              <ProgressBar current={currentIndex + 1} total={questions.length} />

              <QuestionCard
                question={currentQuestion}
                questionNumber={currentIndex + 1}
                selected={selectedAnswer}
                onAnswer={handleAnswer}
              />

              <div className="quiz-actions">
                <span className="hint-text">
                  {selectedAnswer ? 'Answer saved. Continue when ready.' : 'Choose one answer to continue.'}
                </span>
                <button
                  className="primary-button"
                  onClick={handleNext}
                  disabled={!selectedAnswer}
                  type="button"
                >
                  {currentIndex === questions.length - 1 ? 'See results' : 'Next question'}
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </>
          ) : (
            <Result score={score} total={questions.length} onRestart={handleRestart} />
          )}
        </div>

        <footer className="page-footer">Built with React + Vite</footer>
      </div>
    </main>
  );
}

export default App;
