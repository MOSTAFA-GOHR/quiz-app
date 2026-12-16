import { useState } from "react";
import ReviewAnswer from "./ReviewAnswer";

function Finish(props) {
  const [showReview, setShowReview] = useState(false);
  const formatDuration = () => {
    const duration =
      new Date(props.result.completedAt).getTime() -
      new Date(props.result.startAt).getTime();
    const minutes = Math.floor(duration / (1000 * 60));
    const seconds = Math.floor((duration % (1000 * 60)) / 1000);

    return ` Your Time : ${String(minutes).padStart(2, "0")} :
            ${String(seconds).padStart(2, "0")}`;
  };

  if (props.status === "loading") {
    return (
      <div className="finish-overlay">
        <h2>Submitting your answers...</h2>
        <p>Please wait.</p>
      </div>
    );
  }

  if (props.status === "error") {
    return (
      <div
        className="finish-overlay"
        style={{ fontSize: "60px", display: "flex", flexDirection: "column" }}
      >
        <h2>Something went wrong!</h2>
        <p>{props.errorText}</p>
        <button className="btn" onClick={() => props.onRetry()}>
          Retry
        </button>
        <button className="btn-restart" onClick={props.onRestart}>
          Restart Quiz
        </button>
      </div>
    );
  }

  if (props.status === "success" && props.result) {
    return (
      <div
        className="finish-overlay"
        style={showReview ? { position: "sticky" } : { position: "fixed" }}
      >
        {showReview ? (
          <ReviewAnswer
            result={props.result}
            onBack={() => setShowReview(false)}
          />
        ) : (
          <div className="finish">
            <h3>
              Your Score: {props.result.score}/{props.result.totalQuestions}
            </h3>
            <p>Your Percentage : {props.result.percentage}%</p>
            <p>{formatDuration()}</p>
            <button className="btn-restart" onClick={props.onRestart}>
              Start Again
            </button>
            <button className="btn-restart" onClick={() => setShowReview(true)}>
              Review Answers
            </button>
          </div>
        )}
      </div>
    );
  }

  return null;
}

export default Finish;
