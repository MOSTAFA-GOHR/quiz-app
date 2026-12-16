import { useState } from "react";
import Api from "../../Api";

function UpdateQuestions({ question, onBack, onUpdate }) {
  const [form, setForm] = useState({
    question: question.question || "",
    options: question.options || ["", "", "", ""],
    correctAnswer: question.correctAnswer || "",
    category: question.category || "",
    difficulty: question.difficulty || "easy",
  });
  const [isLoading, setIsLoading] = useState(false);
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOptionChange = (event, index) => {
    const { value } = event.target;

    setForm((prev) => {
      const updateOptions = prev.options.map((option, i) =>
        i === index ? value : option,
      );
      return {
        ...prev,
        options: updateOptions,
        correctAnswer: updateOptions.includes(prev.correctAnswer)
          ? prev.correctAnswer
          : "",
      };
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return;
    setIsLoading(true);
    try {
      await Api.patch(`/questions/${question._id}`, form);
      alert("Question updated successfully");
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        "Failed to fetch Questions";
      alert(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="add-container">
      <h2>Edit Question</h2>
      <form onSubmit={handleSubmit}>
        <div className="question-text">
          <label htmlFor="quest-text">Question</label>
          <input
            type="text"
            id="quest-text"
            name="question"
            required
            value={form.question}
            onChange={handleChange}
          />
        </div>
        <hr
          style={{
            width: "100%",
            height: "3px",
            margin: "20px 0",
            backgroundColor: "black",
          }}
        />
        <div className="answers">
          <h3>Edit Answers</h3>
          <input
            type="text"
            value={form.options[0]}
            onChange={(event) => handleOptionChange(event, 0)}
            required
          />
          <input
            type="text"
            value={form.options[1]}
            onChange={(event) => handleOptionChange(event, 1)}
            required
          />
          <input
            type="text"
            value={form.options[2]}
            onChange={(event) => handleOptionChange(event, 2)}
            required
          />
          <input
            type="text"
            value={form.options[3]}
            onChange={(event) => handleOptionChange(event, 3)}
            required
          />
        </div>
        <hr
          style={{
            width: "100%",
            height: "3px",
            margin: "20px 0",
            backgroundColor: "black",
          }}
        />
        <div className="question-text">
          <label htmlFor="correct-answer">
            <h3>Select Correct Answer</h3>
          </label>
          <select
            value={form.correctAnswer}
            id="correct-answer"
            onChange={handleChange}
            name="correctAnswer"
            required
            style={{
              width: "50%",
              padding: "5px",
              borderRadius: "5px",
              fontSize: "20px",
            }}
          >
            <option value="" disabled>
              Select the correct answer
            </option>
            {form.options.map((el, index) => {
              return (
                <option key={index} value={el} disabled={!el.trim()}>
                  {el || `Answer ${index + 1}`}
                </option>
              );
            })}
          </select>
        </div>
        <div className="cate-diffi">
          <div className="select-group">
            <label htmlFor="difficulty-select">
              <h3>Select Difficulty</h3>
            </label>

            <select
              value={form.difficulty}
              id="difficulty-select"
              onChange={handleChange}
              name="difficulty"
              required
            >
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
              value={form.category}
              id="category-select"
              onChange={handleChange}
              name="category"
              required
            >
              <option value="">Select category</option>
              <option value="HTML">HTML</option>
              <option value="CSS">CSS</option>
              <option value="JavaScript">JavaScript</option>
              <option value="Node.js">Node.js</option>
              <option value="React.js">React.js</option>
            </select>
          </div>
        </div>
        <button className="submit-btn" type="submit" disabled={isLoading}>
          {isLoading ? "updating..." : "Submit"}
        </button>
      </form>
      <div style={{ textAlign: "center", margin: "10px" }}>
        <button
          className="back"
          disabled={isLoading}
          onClick={() => {
            onBack();
            onUpdate();
          }}
        >
          Back
        </button>
      </div>
    </div>
  );
}

export default UpdateQuestions;
