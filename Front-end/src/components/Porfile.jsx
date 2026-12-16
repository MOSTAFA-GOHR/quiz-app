import { useState } from "react";
import PasswordChange from "./porfileComponent/PasswordChange";
import UserAccount from "./porfileComponent/UserAccount";
import MyResults from "./MyResults";
import AddQuestion from "./adminComponents/AddQuestion";
import ManageQuestions from "./adminComponents/ManageQuestions";
import Dashboard from "./adminComponents/Dashboard";
function Profile({ user, onUser }) {
  const [show, setShow] = useState("settings");
  const [openSettings, setOpenSettings] = useState(false);
  return (
    <div className="profile">
      <a href="/" className="title">
        Quiz
      </a>

      <div className="content">
        <div
          className="settings"
          style={
            openSettings
              ? { transform: "translateX(-270px)" }
              : { transform: "translateX(0px)" }
          }
        >
          <div style={{ position: "relative" }}>
            <i
              className="fa-solid fa-gear"
              onClick={() => setOpenSettings((perv) => !perv)}
            ></i>
          </div>
          <ul>
            <li className={show === "settings" ? "active" : ""}>
              <button onClick={() => setShow("settings")}>settings</button>
            </li>
            <li className={show === "results" ? "active" : ""}>
              <button onClick={() => setShow("results")}>My Results</button>
            </li>
          </ul>
          <h2>🕵️‍♂️Admin</h2>
          {user?.role === "admin" && (
            <ul>
              <li className={show === "addQuestion" ? "active" : ""}>
                <button onClick={() => setShow("addQuestion")}>
                  Add Question
                </button>
              </li>
              <li className={show === "manageQuestions" ? "active" : ""}>
                <button onClick={() => setShow("manageQuestions")}>
                  Manage Questions
                </button>
              </li>
              <li className={show === "AdminDashboard" ? "active" : ""}>
                <button onClick={() => setShow("AdminDashboard")}>
                  Admin Dashboard Statistics
                </button>
              </li>
            </ul>
          )}
        </div>
        {show === "settings" && (
          <div className="user-info">
            <UserAccount user={user} onUser={onUser} />
            <hr
              style={{
                height: "3px",
                margin: "20px 0",
                backgroundColor: "black",
              }}
            />
            <PasswordChange />
          </div>
        )}
        {show === "results" && <MyResults user={user} />}
        {show === "addQuestion" && <AddQuestion />}
        {show === "manageQuestions" && <ManageQuestions />}
        {show === "AdminDashboard" && <Dashboard />}
      </div>
    </div>
  );
}

export default Profile;
