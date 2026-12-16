import { useState } from "react";
import Api from "../Api";
import ContentContainer from "./ContentContainer";

function Category(props) {
  const [questions, setQuestions] = useState([]);
  const [startTime, setStartTime] = useState(null);
  const [isStart, setIsStart] = useState(false);
  const [error, setError] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [category, setCategory] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  //handler
  const handleSelectDifficulty = (event) => {
    setDifficulty(event.target.value);
  };
  const handleSelectCategory = (event) => {
    setCategory(event.target.value);
  };
  //Get all questions

  const questionsFetch = async () => {
    setQuestions([]);
    try {
      setIsLoading(true);
      const params = new URLSearchParams();

      if (category) params.append("category", category);
      if (difficulty) params.append("difficulty", difficulty);

      const response = await Api.get(`/questions?${params.toString()}`);
      const fetchedQuestions = response.data.data.questions;
      setQuestions(response.data.data.questions);
      return fetchedQuestions;
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch Questions";

      setError(message);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  //handle Stat

  const startHandle = async () => {
    setError("");
    const fetchedQuestions = await questionsFetch();
    if (!fetchedQuestions || fetchedQuestions.length === 0) {
      return;
    }
    setStartTime(Date.now());
    setIsStart(true);
  };

  if (error) {
    return (
      <div>
        <p style={{ fontSize: "30px" }}>{error}</p>
        <button
          className="btn-restart"
          style={{ backgroundColor: "red" }}
          onClick={props.onBack}
        >
          Back
        </button>
      </div>
    );
  }
  if (isLoading) {
    return <p style={{ fontSize: "30px" }}>Loading ...</p>;
  }

  return (
    <>
      {isStart ? (
        <ContentContainer
          isStart={isStart}
          questions={questions}
          startTime={startTime}
          onStartTime={() => setStartTime(Date.now())}
        />
      ) : (
        <div className="questions-selection">
          <h3>Select the Category of questions and its Level</h3>

          <div className="select-group">
            <label htmlFor="difficulty-select">
              <h3>Select Difficulty</h3>
            </label>

            <select
              value={difficulty}
              id="difficulty-select"
              onChange={handleSelectDifficulty}
            >
              <option value="">select..</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <div className="select-group">
            <label htmlFor="category-select">
              <h3>Select Category </h3>
            </label>
            <select
              value={category}
              id="category-select"
              onChange={handleSelectCategory}
            >
              <option value="">All</option>
              <option value="HTML">HTML</option>
              <option value="CSS">CSS</option>
              <option value="JavaScript">JavaScript</option>
              <option value="Node.js">Node.js</option>
              <option value="React.js">React.js</option>
            </select>
          </div>

          <button className="btn-restart" onClick={startHandle}>
            Start
          </button>
        </div>
      )}
    </>
  );
}

export default Category;
