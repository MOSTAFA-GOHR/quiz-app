import { useEffect, useState } from "react";
import defaultPhoto from "../assets/default.jpg";
import Api from "../Api";
import LogOut from "./LogOut";
import MyResults from "./MyResults";
import Category from "./Category";
import Profile from "./Porfile";

function MainPage() {
  const [isStart, setIsStart] = useState(false);

  const [user, setUser] = useState();
  const [status, setStatus] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [profiel, setProfile] = useState(false);
  useEffect(() => {
    let ignore = false;
    const getUser = async () => {
      setStatus("Loading....");
      try {
        const response = await Api.get("/users/me");
        if (!ignore) {
          setUser(response.data.data.user);
          setStatus("success");
        }
      } catch (err) {
        if (!ignore) {
          const message =
            err.response?.data?.message ||
            err.message ||
            "Failed to fetch user";
          alert(message);
          setStatus("Fail Fetching");
        }
      }
    };

    getUser();

    return () => {
      ignore = true;
    };
  }, []);

  if (showResults) {
    return (
      <MyResults
        user={user}
        status={status}
        onBack={() => setShowResults(false)}
      />
    );
  }

  if (profiel) {
    return <Profile user={user} onUser={setUser} />;
  }

  return (
    <div className="main-container">
      <div className="header">
        <a href="/" className="quiz-title">
          Quiz
        </a>
        <button
          className="user-info"
          onClick={() => {
            setProfile(true);
          }}
          style={{ cursor: "pointer" }}
          disabled={status === "Loading...."}
        >
          <img
            src={
              user?.photo
                ? `http://localhost:3000/img/users/${user.photo}`
                : defaultPhoto
            }
            alt="user"
          />
          <div className="info">
            <h3>{user?.email || `${status}`}</h3>
            <span>{user?.name || `${status}`}</span>
          </div>
        </button>
      </div>

      {isStart ? (
        <Category onBack={() => setIsStart(false)} />
      ) : (
        <div
          className="start-quiz"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <button
            onClick={() => {
              setIsStart(true);
            }}
          >
            Start
          </button>

          <LogOut />

          <button
            style={{ backgroundColor: "blue" }}
            onClick={() => setShowResults(true)}
          >
            Results
          </button>
        </div>
      )}
    </div>
  );
}

export default MainPage;
