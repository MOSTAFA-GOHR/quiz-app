import { useEffect, useState } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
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
    return (
      <>
        <SignUp setView={setView} />
        <SpeedInsights />
      </>
    );
  }

  if (view === "login") {
    return (
      <>
        <Login setView={setView} />
        <SpeedInsights />
      </>
    );
  }
  if (view === "main") {
    return (
      <>
        <MainPage />
        <SpeedInsights />
      </>
    );
  }
  return (
    <>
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
      <SpeedInsights />
    </>
  );
}

export default App;
