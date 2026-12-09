import { useState } from 'react';

const questions = [
  {
    prompt: 'What is the main purpose of breaking a UI into components?',
    options: ['To make pages load slower', 'To reuse and organize interface pieces', 'To avoid using JavaScript', 'To remove all styling'],
    answer: 1,
  },
  {
    prompt: 'In React, what is state commonly used for?',
    options: ['Storing data that changes over time', 'Defining a CSS file', 'Creating a database table', 'Starting a web server'],
    answer: 0,
  },
  {
    prompt: 'What does a component prop provide?',
    options: ['A way to pass data into a component', 'A database password', 'A browser extension', 'An HTML document type'],
    answer: 0,
  },
];

export default function Quiz({ onComplete }) {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  function submitQuiz(event) {
    event.preventDefault();
    const result = questions.reduce((total, question, index) => total + (answers[index] === question.answer ? 1 : 0), 0);
    setScore(result);
    onComplete?.(Math.round((result / questions.length) * 100));
  }

  function retry() {
    setAnswers({});
    setScore(null);
  }

  return (
    <section className="quiz-panel">
      <div className="section-eyebrow">QUICK CHECK</div>
      <h2>Put your learning to the test</h2>
      {score === null ? (
        <form onSubmit={submitQuiz}>
          {questions.map((question, index) => (
            <fieldset className="quiz-question" key={question.prompt}>
              <legend>{index + 1}. {question.prompt}</legend>
              {question.options.map((option, optionIndex) => (
                <label className="quiz-option" key={option}>
                  <input
                    type="radio"
                    name={`question-${index}`}
                    value={optionIndex}
                    checked={answers[index] === optionIndex}
                    onChange={() => setAnswers((current) => ({ ...current, [index]: optionIndex }))}
                    required
                  />
                  {option}
                </label>
              ))}
            </fieldset>
          ))}
          <button className="button" type="submit">Check my answers</button>
        </form>
      ) : (
        <div className="quiz-result" role="status">
          <strong>{score} / {questions.length} correct</strong>
          <p>{score === questions.length ? 'Excellent work — you’ve got this.' : 'Good practice. Review the course and try again.'}</p>
          <button className="button button-outline" onClick={retry} type="button">Try again</button>
        </div>
      )}
    </section>
  );
}
