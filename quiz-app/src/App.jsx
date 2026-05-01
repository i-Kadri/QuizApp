import { useState } from "react";

const questions = [
  {
    question: "What is the capital of France?",
    options: ["Paris", "London", "Berlin", "Madrid"],
    correctAnswer: "Paris",
  },

  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
      "Hyperlinking Text Marking Language",
    ],
    correctAnswer: "Hyper Text Markup Language",
  },

  {
    question: "Which hook manages state in React?",
    options: ["useState", "useEffect", "useContext", "useReducer"],
    correctAnswer: "useState",
  },

  {
    question: "What is the virtual DOM in React?",
    options: [
      "A copy of the real DOM that React uses to optimize updates",
      "A new type of DOM that replaces the real DOM",
      "A tool for debugging React applications",
      "A library for managing state in React",
    ],
    correctAnswer: "A copy of the real DOM that React uses to optimize updates",
  },
];

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[currentIndex];

  function handleAnswer(option) {
    setSelectedAnswer(option);
    if (option === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
  }

  function handleNext() {
    setSelectedAnswer(null);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setFinished(true);
    }
  }

  function handleRestart() {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    return (
      <div>
        <h2>
          Your Score: {score} / {questions.length}
        </h2>
        <button onClick={handleRestart}>Restart Quiz</button>
      </div>
    );
  }

  return (
    <div>
      <h2>{currentQuestion.question}</h2>
      <ul>
        {" "}
        {currentQuestion.options.map((option, index) => (
          <li key={index} onClick={() => handleAnswer(option)}>
            {" "}
            {option}
          </li>
        ))}
      </ul>

      {selectedAnswer && (
        <p>
          {selectedAnswer === currentQuestion.correctAnswer
            ? "Correct!"
            : "Wrong!"}
        </p>
      )}
      {selectedAnswer && (
        <button onClick={handleNext}>
          {currentIndex < questions.length - 1
            ? "Next Question"
            : "Finish Quiz"}
        </button>
      )}
    </div>
  );
}

export default App;
