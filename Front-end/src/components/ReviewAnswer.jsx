import { useEffect, useState } from "react";
import Api from "../Api";

function ReviewAnswer(props) {
  const [myResult, setMyResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const getMyResult = async () => {
      setMyResult(null);
      setError("");
      try {
        const response = await Api.get(
          `/results/myResults/${props.result._id}`,
        );
        setMyResult(response.data.data.result);
      } catch (err) {
        const message =
          err.response?.data?.message ||
          err.message ||
          "Failed to fetch Review";
        setError(message);
      }
    };

    getMyResult();
  }, [props.result._id]);

  if (error) {
    return <p style={{ fontSize: "30px" }}>{error}</p>;
  }
  if (!myResult) {
    return <p style={{ fontSize: "30px" }}>Loading review...</p>;
  }

  return (
    <div className="container-review">
      {myResult.answers.map((el) => {
        return (
          <div className="result-review" key={el._id}>
            <h3>{el.questionText || "Correct answer unavailable"}</h3>
            <p
              style={
                el.isCorrectAnswer
                  ? { backgroundColor: "#0080004d" }
                  : { backgroundColor: "#ff00004d" }
              }
            >
              Your answer : {el.selectedAnswer || "Not Answered"}
            </p>
            <p style={{ backgroundColor: "#0000ff80" }}>
              Correct answer:{" "}
              {el.question?.correctAnswer || "Correct answer unavailable"}
            </p>
            <hr />
          </div>
        );
      })}
      <div className="btn-result">
        <button className="btn-restart" onClick={props.onBack}>
          Back
        </button>
      </div>
    </div>
  );
}

export default ReviewAnswer;
