// "use client";
// import { useState, useEffect, useCallback } from "react";
// import React from "react";
// import "./Trivia.css";

// function TriviaMain() {
//   const [questions, setQuestions] = useState([]);
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
//   const [selectedOption, setSelectedOption] = useState("");
//   const [score, setScore] = useState(0);
//   const [quizCompleted, setQuizCompleted] = useState(false);
//   const [showIntroduction, setShowIntroduction] = useState(true);
//   const [showAnswer, setShowAnswer] = useState(false);
//   const [isCorrect, setIsCorrect] = useState("Correct, you're Awesome!");
//   const [questionLengthIndex, setQuestionLengthIndex] = useState(0);
//   const [questionLength, setQuestionLength] = useState(5);
//   const [questionDifficultyIndex, setQuestionDifficultyIndex] = useState(1);
//   const [questionDifficulty, setQuestionDifficulty] = useState("medium");

//   const fetchQuestions = useCallback(async () => {
//     setQuestions([]);
//     try {
//       const response = await fetch(
//         `https://opentdb.com/api.php?amount=${questionLength}&category=11&difficulty=${questionDifficulty}`
//       );
//       const data = await response.json();

//       if (data.results === undefined) {
//         return fetchQuestions();
//       }

//       setQuestions(data.results);
//     } catch (error) {
//       console.error("Error fetching questions:", error);
//     }
//   }, [questionDifficulty, questionLength]);

//   useEffect(() => {
//     fetchQuestions();
//   }, [questionLength, questionDifficulty, fetchQuestions]);

//   const handleOptionSelect = (option) => {
//     setSelectedOption(option);
//   };

//   const handleNextQuestion = () => {
//     if (selectedOption === questions[currentQuestionIndex].correct_answer) {
//       setScore(score + 1);
//       setIsCorrect("Correct, you're Awesome!");
//     } else {
//       setIsCorrect("Not Quite Right, maybe next time!");
//     }
//     setSelectedOption("");
//     setShowAnswer(true);
//   };

//   const handleRedoQuiz = () => {
//     setCurrentQuestionIndex(0);
//     setSelectedOption("");
//     setScore(0);
//     setQuizCompleted(false);
//     setShowAnswer(false);
//   };

//   const handleStartQuiz = () => {
//     setShowIntroduction(false);
//   };

//   const renderOptions = (options) => {
//     return options.map((option, index) => (
//       <button
//         key={index}
//         onClick={() => handleOptionSelect(option)}
//         className={selectedOption === option ? "option selected" : "option"}
//         dangerouslySetInnerHTML={{ __html: option }}
//       />
//     ));
//   };

//   // const renderQuestion = () => {
//   //   const currentQuestion = questions[currentQuestionIndex];
//   //   return (
//   //     <div>
//   //       <h3
//   //         dangerouslySetInnerHTML={{ __html: currentQuestion.question }}
//   //         id="question"
//   //       />
//   //       <div className="options-container">
//   //         {renderOptions([
//   //           ...currentQuestion.incorrect_answers,
//   //           currentQuestion.correct_answer,
//   //         ])}
//   //       </div>
//   //       <button onClick={handleNextQuestion}>Next</button>
//   //     </div>
//   //   );
//   // };

//   const shuffleArray = (array) => {
//     let currentIndex = array.length,
//       randomIndex;

//     // While there remain elements to shuffle...
//     while (currentIndex !== 0) {
//       // Pick a remaining element...
//       randomIndex = Math.floor(Math.random() * currentIndex);
//       currentIndex--;

//       // And swap it with the current element.
//       [array[currentIndex], array[randomIndex]] = [
//         array[randomIndex],
//         array[currentIndex],
//       ];
//     }

//     return array;
//   };

//   const renderQuestion = () => {
//     const currentQuestion = questions[currentQuestionIndex];

//     // Combine correct answer with incorrect answers
//     const allOptions = [
//       ...currentQuestion.incorrect_answers,
//       currentQuestion.correct_answer,
//     ];

//     // Shuffle options
//     const shuffledOptions = shuffleArray(allOptions);

//     return (
//       <div>
//         <h3
//           dangerouslySetInnerHTML={{ __html: currentQuestion.question }}
//           id="question"
//         />
//         <div className="options-container">
//           {renderOptions(shuffledOptions)}
//         </div>
//         <button onClick={handleNextQuestion}>Next</button>
//       </div>
//     );
//   };

//   const renderResult = () => {
//     return (
//       <div className="complete-main">
//         <h2>Quiz Completed!</h2>
//         <p>
//           Your Score: {score}/{questions.length}
//         </p>
//         <button onClick={handleRedoQuiz}>Redo Quiz</button>
//       </div>
//     );
//   };

//   const removeShowAnswer = () => {
//     setShowAnswer(false);
//     setCurrentQuestionIndex(currentQuestionIndex + 1);
//     if (currentQuestionIndex >= questions.length - 1) {
//       setQuizCompleted(true);
//     }
//   };

//   const questionLengths = [5, 10, 15, 20];
//   const questionDifficultys = ["easy", "medium", "hard"];

//   const changeQuestionLength = () => {
//     if (questionLengthIndex < 3) {
//       setQuestionLengthIndex((prev) => (prev + 1) % questions.length);
//       setQuestionLength(questionLengths[questionLengthIndex + 1]);
//     } else {
//       setQuestionLengthIndex(0);
//       setQuestionLength(5);
//     }
//   };

//   const changeDifficulty = () => {
//     if (questionDifficultyIndex < 2) {
//       setQuestionDifficultyIndex((prev) => (prev + 1) % questions.length);
//       setQuestionDifficulty(questionDifficultys[questionDifficultyIndex + 1]);
//     } else {
//       setQuestionDifficultyIndex(0);
//       setQuestionDifficulty("easy");
//     }
//   };

//   const showAnswerSection = () => {
//     return (
//       <div className="answer-section-main">
//         <h1 className="answer-heading">{isCorrect}</h1>
//         <h2 className="answer-score">
//           Your score is: {score}/{currentQuestionIndex + 1}
//         </h2>
//         <button className="answer-section-button" onClick={removeShowAnswer}>
//           Next Question
//         </button>
//       </div>
//     );
//   };

//   return (
//     <div className="quiz-container">
//       {showIntroduction && (
//         <div className="introduction-overlay">
//           <h1>Welcome to Film Trivia</h1>
//           <p>Test your knowledge of film with our trivia quiz!</p>
//           <button onClick={handleStartQuiz} disabled={questions.length === 0}>
//             {questions.length === 0 ? "Fetching..." : "Start Quiz"}
//           </button>
//           <div className="adjust-settings">
//             <h2>
//               Question Length:{" "}
//               <button
//                 onClick={changeQuestionLength}
//                 disabled={questions.length === 0}
//               >
//                 {questionLengths[questionLengthIndex]}
//               </button>
//             </h2>

//             <h2>
//               Difficulty:{" "}
//               <button
//                 onClick={changeDifficulty}
//                 disabled={questions.length === 0}
//               >
//                 {questionDifficulty}
//               </button>
//             </h2>
//           </div>
//         </div>
//       )}
//       {!showIntroduction && (
//         <div className="quiz">
//           <h1>Film Trivia</h1>
//           <div className="question-answer">
//             {questions &&
//             questions.length > 0 &&
//             !quizCompleted &&
//             currentQuestionIndex < questions.length
//               ? renderQuestion()
//               : renderResult()}
//             <h1 id="current-score-title">Current score: {score}</h1>
//           </div>
//         </div>
//       )}
//       {showAnswer && showAnswerSection()}
//     </div>
//   );
// }

// export default TriviaMain;

"use client";
import { useState, useEffect, useCallback } from "react";
import React from "react";
import "./Trivia.css";

function TriviaMain() {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [showIntroduction, setShowIntroduction] = useState(true);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isCorrect, setIsCorrect] = useState("Correct, you're Awesome!");
  const [shuffledOptions, setShuffledOptions] = useState([]);

  const [questionLengthIndex, setQuestionLengthIndex] = useState(0);
  const [questionLength, setQuestionLength] = useState(5);
  const [questionDifficultyIndex, setQuestionDifficultyIndex] = useState(1);
  const [questionDifficulty, setQuestionDifficulty] = useState("medium");

  const fetchQuestions = useCallback(async () => {
    setQuestions([]);
    try {
      const response = await fetch(
        `https://opentdb.com/api.php?amount=${questionLength}&category=11&difficulty=${questionDifficulty}`
      );
      const data = await response.json();

      if (data.results === undefined) {
        return fetchQuestions();
      }

      setQuestions(data.results);
    } catch (error) {
      console.error("Error fetching questions:", error);
    }
  }, [questionDifficulty, questionLength]);

  useEffect(() => {
    fetchQuestions();
  }, [questionLength, questionDifficulty, fetchQuestions]);

  useEffect(() => {
    if (questions.length > 0 && currentQuestionIndex < questions.length) {
      const currentQuestion = questions[currentQuestionIndex];
      const allOptions = [
        ...currentQuestion.incorrect_answers,
        currentQuestion.correct_answer,
      ];
      setShuffledOptions(shuffleArray(allOptions));
    }
  }, [currentQuestionIndex, questions]);

  const shuffleArray = (array) => {
    let currentIndex = array.length,
      randomIndex;

    // While there remain elements to shuffle...
    while (currentIndex !== 0) {
      // Pick a remaining element...
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;

      // And swap it with the current element.
      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex],
        array[currentIndex],
      ];
    }

    return array;
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
  };

  const handleNextQuestion = () => {
    if (selectedOption === questions[currentQuestionIndex].correct_answer) {
      setScore(score + 1);
      setIsCorrect("Correct, you're Awesome!");
    } else {
      setIsCorrect("Not Quite Right, maybe next time!");
    }
    setSelectedOption("");
    setShowAnswer(true);
  };

  const handleRedoQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption("");
    setScore(0);
    setQuizCompleted(false);
    setShowAnswer(false);
  };

  const handleStartQuiz = () => {
    setShowIntroduction(false);
  };

  const renderOptions = (options) => {
    return options.map((option, index) => (
      <button
        key={index}
        onClick={() => handleOptionSelect(option)}
        className={selectedOption === option ? "option selected" : "option"}
        dangerouslySetInnerHTML={{ __html: option }}
      />
    ));
  };

  const renderQuestion = () => {
    const currentQuestion = questions[currentQuestionIndex];

    return (
      <div>
        <h3
          dangerouslySetInnerHTML={{ __html: currentQuestion.question }}
          id="question"
        />
        <div className="options-container">
          {renderOptions(shuffledOptions)}
        </div>
        <button onClick={handleNextQuestion}>Next</button>
      </div>
    );
  };

  const renderResult = () => {
    return (
      <div className="complete-main">
        <h2>Quiz Completed!</h2>
        <p>
          Your Score: {score}/{questions.length}
        </p>
        <button onClick={handleRedoQuiz}>Redo Quiz</button>
      </div>
    );
  };

  const removeShowAnswer = () => {
    setShowAnswer(false);
    setCurrentQuestionIndex(currentQuestionIndex + 1);
    if (currentQuestionIndex >= questions.length - 1) {
      setQuizCompleted(true);
    }
  };

  const questionLengths = [5, 10, 15, 20];
  const questionDifficultys = ["easy", "medium", "hard"];

  const changeQuestionLength = () => {
    if (questionLengthIndex < 3) {
      setQuestionLengthIndex((prev) => (prev + 1) % questionLengths.length);
      setQuestionLength(questionLengths[questionLengthIndex + 1]);
    } else {
      setQuestionLengthIndex(0);
      setQuestionLength(5);
    }
  };

  const changeDifficulty = () => {
    if (questionDifficultyIndex < 2) {
      setQuestionDifficultyIndex(
        (prev) => (prev + 1) % questionDifficultys.length
      );
      setQuestionDifficulty(questionDifficultys[questionDifficultyIndex + 1]);
    } else {
      setQuestionDifficultyIndex(0);
      setQuestionDifficulty("easy");
    }
  };

  const showAnswerSection = () => {
    return (
      <div className="answer-section-main">
        <h1 className="answer-heading">{isCorrect}</h1>
        <h2 className="answer-score">
          Your score is: {score}/{currentQuestionIndex + 1}
        </h2>
        <button className="answer-section-button" onClick={removeShowAnswer}>
          Next Question
        </button>
      </div>
    );
  };

  return (
    <div className="quiz-container">
      {showIntroduction && (
        <div className="introduction-overlay">
          <h1>Welcome to Film Trivia</h1>
          <p>Test your knowledge of film with our trivia quiz!</p>
          <button onClick={handleStartQuiz} disabled={questions.length === 0}>
            {questions.length === 0 ? "Fetching..." : "Start Quiz"}
          </button>
          <div className="adjust-settings">
            <h2>
              Question Length:{" "}
              <button
                onClick={changeQuestionLength}
                disabled={questions.length === 0}
              >
                {questionLengths[questionLengthIndex]}
              </button>
            </h2>

            <h2>
              Difficulty:{" "}
              <button
                onClick={changeDifficulty}
                disabled={questions.length === 0}
              >
                {questionDifficulty}
              </button>
            </h2>
          </div>
        </div>
      )}
      {!showIntroduction && (
        <div className="quiz">
          <h1>Film Trivia</h1>
          <div className="question-answer">
            {questions &&
            questions.length > 0 &&
            !quizCompleted &&
            currentQuestionIndex < questions.length
              ? renderQuestion()
              : renderResult()}
            <h1 id="current-score-title">Current score: {score}</h1>
          </div>
        </div>
      )}
      {showAnswer && showAnswerSection()}
    </div>
  );
}

export default TriviaMain;
