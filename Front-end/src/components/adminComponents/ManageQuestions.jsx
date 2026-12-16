import { useEffect, useState } from "react";
import Api from "../../Api";
import DeleteButton from "./DeleteButton";
import UpdateQuestions from "./UpdateQuestion";

function ManageQuestions() {
  const [questions, setQuestions] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [refresh, setRefresh] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [categoryValue, setCategoryValue] = useState("");
  const [difficultyValue, setDifficultyValue] = useState("");

  useEffect(() => {
    const getQuestions = async () => {
      setIsLoading(true);
      setError("");
      try {
        const response = await Api.get("/questions");
        setQuestions(response.data.data.questions);
      } catch (err) {
        const message =
          err.response?.data?.message ||
          err.message ||
          "Failed to fetch Questions";
        setError(message);
      } finally {
        setIsLoading(false);
      }
    };

    getQuestions();
  }, [refresh]);

  const handleSearchValue = (event) => {
    setSearchValue(event.target.value);
  };
  const handleSelectedDifficulty = (event) => {
    setDifficultyValue(event.target.value);
  };
  const handleSelectedCategory = (event) => {
    setCategoryValue(event.target.value);
  };

  //filter searching
  let filteredQuestions = questions;

  if (categoryValue) {
    filteredQuestions = filteredQuestions.filter((el) => {
      return el.category === categoryValue;
    });
  }
  if (difficultyValue) {
    filteredQuestions = filteredQuestions.filter((el) => {
      return el.difficulty === difficultyValue;
    });
  }
  if (searchValue.trim()) {
    filteredQuestions = filteredQuestions.filter((el) => {
      return el.question
        .toLowerCase()
        .includes(searchValue.toLowerCase().trim());
    });
  }

  // State rendering
  if (error) {
    return <div style={{ fontSize: "30px" }}>{error}</div>;
  }
  if (isLoading) {
    return <p style={{ fontSize: "30px" }}>Loading ...</p>;
  }
  if (selectedQuestion) {
    return (
      <UpdateQuestions
        onBack={() => setSelectedQuestion(null)}
        question={selectedQuestion}
        onUpdate={() => setRefresh((pre) => !pre)}
      />
    );
  }
  return (
    <div>
      <h2>Questions</h2>
      <div className="search-container">
        <h3>Search By Question.</h3>
        <div
          style={{
            display: "flex",
            justifyContent: "space-evenly",
            margin: "20px 0",
          }}
        >
          <div className="select-group">
            <label htmlFor="difficulty-select">
              <h3>Select Difficulty</h3>
            </label>
            <select
              value={difficultyValue}
              id="difficulty-select"
              onChange={handleSelectedDifficulty}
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
              value={categoryValue}
              id="category-select"
              onChange={handleSelectedCategory}
            >
              <option value="">All</option>
              <option value="HTML">HTML</option>
              <option value="CSS">CSS</option>
              <option value="JavaScript">JavaScript</option>
              <option value="Node.js">Node.js</option>
              <option value="React.js">React.js</option>
            </select>
          </div>
        </div>
        <input
          type="text"
          name="search"
          value={searchValue}
          onChange={handleSearchValue}
        />
      </div>
      {filteredQuestions.length === 0 ? (
        <p>
          {questions.length === 0
            ? " No questions found."
            : "No matching questions found."}
        </p>
      ) : (
        filteredQuestions.map((el, index) => (
          <div className="manage-questions" key={el._id}>
            <p>
              question No {index + 1}:▶️ {el.question}
            </p>
            <hr
              style={{
                height: "3px",
                margin: "20px 0",
                backgroundColor: "black",
              }}
            />
            <div>
              <h3>Choices</h3>
              <div className="options">
                {el.options.map((option, i) => {
                  return <p key={`${el._id}-${i}`}>{option}</p>;
                })}
              </div>
            </div>
            <hr
              style={{
                height: "3px",
                margin: "20px 0",
                backgroundColor: "black",
              }}
            />
            <p>Correct Answer: {el.correctAnswer}</p>
            <hr
              style={{
                height: "3px",
                margin: "20px 0",
                backgroundColor: "black",
              }}
            />
            <div>
              <p>Category: {el.category}</p>
              <p>Difficulty: {el.difficulty}</p>
            </div>
            <hr
              style={{
                height: "3px",
                margin: "20px 0",
                backgroundColor: "black",
              }}
            />
            <div className="question-actions">
              <button
                type="button"
                className="edit"
                onClick={() => {
                  setSelectedQuestion(el);
                }}
              >
                Edit
              </button>
              <DeleteButton
                id={el._id}
                onUpdate={() => setRefresh((pre) => !pre)}
              />
            </div>
          </div>
        ))
      )}
      <div style={{ margin: "20px 0", textAlign: "center" }}>
        <button
          type="button"
          className="back"
          onClick={() => {
            setSearchValue("");
            setCategoryValue("");
            setDifficultyValue("");
          }}
        >
          Clear
        </button>
      </div>
    </div>
  );
}

export default ManageQuestions;
