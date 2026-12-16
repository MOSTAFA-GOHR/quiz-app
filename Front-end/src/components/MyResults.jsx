import { useEffect, useState } from "react";
import Api from "../Api";
import Progress from "./Progress";
import ReviewAnswer from "./ReviewAnswer";

function MyResults(props) {
  const [myResults, setMyResults] = useState(null);
  const [error, setError] = useState("");
  const [selectedResult, setSelectedResult] = useState(null);

  const formatDuration = (completedAt, startAt) => {
    const duration =
      new Date(completedAt).getTime() - new Date(startAt).getTime();
    const minutes = Math.floor(duration / (1000 * 60));
    const seconds = Math.floor((duration % (1000 * 60)) / 1000);

    return ` ${String(minutes).padStart(2, "0")} min:
            ${String(seconds).padStart(2, "0")} sec`;
  };

  useEffect(() => {
    const getMyResults = async () => {
      setMyResults(null);
      setError("");
      try {
        const response = await Api.get("/results/myResults");

        setMyResults(response.data.data?.results);
      } catch (err) {
        const message =
          err.response?.data?.message ||
          err.message ||
          "Failed to fetch Results";
        setError(message);
      }
    };

    getMyResults();
  }, []);
  if (selectedResult) {
    return (
      <ReviewAnswer
        result={selectedResult}
        onBack={() => setSelectedResult(null)}
      />
    );
  }
  if (error) {
    return <h1 style={{ fontSize: "30px" }}>{error}</h1>;
  }
  if (!myResults) {
    return <h1 style={{ fontSize: "30px" }}>Loading.....</h1>;
  }
  if (myResults.length === 0) {
    return <p>You haven't taken any quizzes yet.</p>;
  }
  return (
    <div className="main-container">
      <div className="header" style={{ marginBottom: "30px" }}>
        <a href="/" className="quiz-title" style={{ marginRight: "50px" }}>
          Quiz
        </a>
        <div className="user-info">
          <div className="info">
            <h3>{props.user?.email || `${props.status}`}</h3>
            <span>{props.user?.name || `${props.status}`}</span>
          </div>
        </div>
      </div>

      <div className="results-container">
        {myResults.map((el) => {
          return (
            <div key={el._id} className="result-card">
              <div className="card-head">
                <p className="card-title">Quiz attempt</p>
                <p className="completed">Completed</p>
              </div>

              <Progress current={el.score} len={el.totalQuestions} />

              <div className="result-info">
                <h3 style={{ margin: "10px 0 0" }}>
                  <span style={{ color: "blue" }}>Date</span>:{" "}
                  {new Date(el.startAt).toLocaleString()}
                </h3>
                <p>
                  <span style={{ color: "blue", fontWeight: "bold" }}>
                    Your Percentage
                  </span>
                  :{el.percentage}%
                </p>
                <p>
                  <span style={{ color: "blue", fontWeight: "bold" }}>
                    Your Time
                  </span>
                  :{formatDuration(el.completedAt, el.startAt)}
                </p>
              </div>
              <button
                className="btn-restart"
                onClick={() => setSelectedResult(el)}
              >
                Review Answers
              </button>
            </div>
          );
        })}
      </div>
      {props.onBack && (
        <button
          className="btn-restart"
          style={{ width: "100%" }}
          onClick={props.onBack}
        >
          Back
        </button>
      )}
    </div>
  );
}

export default MyResults;
