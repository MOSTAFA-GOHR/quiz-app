function Question(props) {
  return (
    <div className="quest-container">
      <h2 className="quest-header">
        Question {props.currentIndex} of {props.len}
      </h2>
      <p className="quest-content">{props.current.question}</p>

      <ol className="choices" type="A">
        {props.current.options.map((el, i) => {
          return (
            <li
              key={el}
              style={
                props.answer === el
                  ? { backgroundColor: "#0d60cc", color: "#fff" }
                  : {}
              }
            >
              <label htmlFor={`answer-${props.current.id}-${i}`}>
                <input
                  type="radio"
                  value={el}
                  name="answer"
                  id={`answer-${props.current.id}-${i}`}
                  onChange={(e) => props.onAnswer(e.target.value)}
                  checked={props.answer === el}
                />
                {el}
              </label>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
export default Question;
