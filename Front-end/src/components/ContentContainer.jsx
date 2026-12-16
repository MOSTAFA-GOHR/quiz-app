import { useState, useRef } from "react";
import Progress from "./Progress";
import Question from "./Question";
import Timer from "./Timer";
import Finish from "./Finish";
import Api from "../Api";

function ContentContainer(props) {
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [answers, setAnswers] = useState({});
  const [isSubmit, setIsSubmit] = useState(false);
  const [timerKey, setTimerKey] = useState(false);
  const [showResult, setShowResult] = useState(null);
  const [status, setStatus] = useState("idle");
  const [errorText, setErrorText] = useState("");
  const payloadRef = useRef(null);
  const submitLock = useRef(false);
  const requestId = useRef(0);
  // navigate the questions
  function goToQuestion(questionNumber) {
    if (questionNumber < 1 || questionNumber > props.questions.length) {
      return;
    }

    setCurrentQuestion(questionNumber);
  }

  // submit the quiz

  const handleSubmit = async () => {
    if (submitLock.current) return;

    submitLock.current = true;

    const currentRequest = ++requestId.current;

    setIsSubmit(true);
    setStatus("loading");

    const finalResult = props.questions.map((question, index) => {
      const questionNumber = index + 1;
      return {
        question,
        selectedAnswer: answers[questionNumber] || "not choice",
      };
    });

    payloadRef.current = {
      answers: finalResult.map((el) => {
        return {
          question: el.question._id,
          selectedAnswer: el.selectedAnswer,
        };
      }),
      startAt: props.startTime,
    };

    await sendingResult(currentRequest);
    setErrorText("");
  };

  //sending Result fucntion
  const sendingResult = async (currentRequest) => {
    try {
      const response = await Api.post("/results", payloadRef.current);
      if (currentRequest !== requestId.current) return;
      setShowResult(response.data.data.result);

      setStatus("success");
    } catch (err) {
      if (currentRequest !== requestId.current) return;
      const message =
        err.response?.data?.message || err.message || "Failed to fetch Results";
      setStatus("error");
      setErrorText(message);
      console.log(err.response?.data?.message);
    }
  };

  // Reset quiz
  const handleRestart = () => {
    submitLock.current = false;
    setCurrentQuestion(1);
    setAnswers({});
    setShowResult(null);
    setIsSubmit(false);
    props.onStartTime();
    setTimerKey(!timerKey);
    setStatus("loading");
    requestId.current++;
    payloadRef.current = null;
  };
  const handleRetry = () => {
    if (!payloadRef.current || status === "loading") return;

    setStatus("loading");
    sendingResult(requestId.current);
    setErrorText("");
  };

  return (
    <div className="content-container">
      <div className="header">
        <Timer
          isRunning={props.isStart}
          key={timerKey}
          onTimeUp={handleSubmit}
          isSubmit={isSubmit}
        />
        <button
          className="btn-submit"
          onClick={handleSubmit}
          disabled={isSubmit}
        >
          Submit
        </button>
      </div>
      <div className="quest-progress">
        <Question
          currentIndex={currentQuestion}
          current={props.questions[currentQuestion - 1]}
          answer={answers[currentQuestion]}
          len={props.questions.length}
          onAnswer={(answer) => {
            setAnswers((a) => ({ ...a, [currentQuestion]: answer }));
          }}
        />
        <Progress
          len={props.questions.length}
          current={currentQuestion}
          isSubmit={isSubmit}
        />
      </div>

      <div className="btn-container">
        <button
          onClick={() => goToQuestion(currentQuestion - 1)}
          disabled={currentQuestion === 1 || isSubmit}
        >
          Prev
        </button>
        {props.questions.map((_, index) => {
          return (
            <button
              key={props.questions[index].id}
              className="btn-display"
              disabled={isSubmit}
              style={
                index + 1 === currentQuestion
                  ? { backgroundColor: "#075b10", color: "#fff" }
                  : {}
              }
              onClick={() => goToQuestion(index + 1)}
            >
              {index + 1}
            </button>
          );
        })}
        <button
          onClick={() => goToQuestion(currentQuestion + 1)}
          disabled={currentQuestion === props.questions.length || isSubmit}
        >
          Next
        </button>
      </div>
      {isSubmit && (
        <Finish
          errorText={errorText}
          result={showResult}
          len={props.questions.length}
          onRestart={handleRestart}
          status={status}
          onRetry={handleRetry}
        />
      )}
    </div>
  );
}

export default ContentContainer;
