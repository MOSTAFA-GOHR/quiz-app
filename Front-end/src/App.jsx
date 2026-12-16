import { useEffect, useState } from "react";
import Login from "./components/Login";
import SignUp from "./components/Signup";
import MainPage from "./components/MainPage";
import Api from "./Api";

function App() {
  const [view, setView] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const getMe = async () => {
      try {
        await Api.get("users/me");
        setView("main");
      } catch (err) {
        err.response?.data?.message || err.message || "Failed to fetch Results";
      } finally {
        setIsLoading(false);
      }
    };
    getMe();
  }, []);

  if (isLoading) {
    return <div className="finish-overlay">Loading....</div>;
  }

  if (view === "signup") {
    return <SignUp setView={setView} />;
  }

  if (view === "login") {
    return <Login setView={setView} />;
  }
  if (view === "main") {
    return <MainPage />;
  }
  return (
    <div className="start-app">
      <h1>Welcome to Quiz App</h1>
      <button
        onClick={() => {
          setView("signup");
        }}
        className="btn-sign"
      >
        Sign Up
      </button>
      <button
        onClick={() => {
          setView("login");
        }}
        className="btn-log"
      >
        Log In
      </button>
    </div>
  );
}

export default App;
