import { useEffect, useState } from "react";
import Api from "../../Api";
function Dashboard() {
  const [statistics, setStatistics] = useState({
    totalUsers: 0,
    totalQuestions: 0,
    totalResults: 0,
    average: 0,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [activity, setActivity] = useState([]);

  useEffect(() => {
    const getDashboardStats = async () => {
      setIsLoading(true);
      try {
        const response = await Api.get("/admins/admin-dashboard");
        setStatistics({
          totalUsers: response.data.data.users,
          totalQuestions: response.data.data.questions,
          totalResults: response.data.data.results,
          average: Math.floor(response.data.data.average[0].averageScore),
        });
      } catch (err) {
        const message =
          err.response?.data?.message || err.message || "Something went wrong";
        alert(message);
      } finally {
        setIsLoading(false);
      }
    };

    getDashboardStats();
  }, []);

  useEffect(() => {
    const year = new Date().getFullYear();
    const getActivity = async () => {
      try {
        const response = await Api.get(`/admins/admin-activity/${year}`);
        setActivity(response.data.data.statistics);
      } catch (err) {
        const message =
          err.response?.data?.message || err.message || "Something went wrong";
        alert(message);
      }
    };

    getActivity();
  }, []);

  const maxActivity = Math.max(...activity.map((el) => el.total), 0);
  const chartMax = Math.ceil(maxActivity / 5) * 5;
  return (
    <div className="dashboard">
      <h2>Admin Dashboard</h2>
      <h3>Overview</h3>
      <div className="overview">
        <div className="users">
          <i className="fa-solid fa-users"></i>
          <p>{isLoading ? "Loading..." : statistics.totalUsers}</p>
          <p className="text">Total Users</p>
        </div>
        <div className="questions">
          <i className="fa-solid fa-square-poll-horizontal"></i>
          <p>{isLoading ? "Loading..." : statistics.totalQuestions}</p>
          <p className="text">Total Questions</p>
        </div>
        <div className="completed">
          <i className="fa-solid fa-list-check"></i>
          <p>{isLoading ? "Loading..." : statistics.totalResults}</p>
          <p className="text">Completed Quizzes</p>
        </div>
        <div className="average">
          <i className="fa-solid fa-chart-line"></i>
          <p>{isLoading ? "Loading..." : statistics.average}%</p>
          <p className="text">Average Score</p>
        </div>
      </div>
      <h3>Quiz activity</h3>
      {activity.length > 0 && maxActivity > 0 ? (
        <div className="activity">
          <div className="statistics">
            <div className="total">
              <span>{chartMax}</span>
              <span>{chartMax * 0.8}</span>
              <span>{chartMax * 0.6}</span>
              <span>{chartMax * 0.4}</span>
              <span>{chartMax * 0.2}</span>
            </div>
            <div className="status">
              {activity.map((el) => {
                const height = chartMax ? (el.total / chartMax) * 100 : 0;

                return (
                  <div key={el.months} data-value={`${el.total} Quizzes`}>
                    <span style={{ height: `${height}%` }}></span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="months">
            {activity.map((el) => (
              <span key={el.months}>
                {new Date(2000, el.months - 1).toLocaleString("en", {
                  month: "short",
                })}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <p>No quiz activity recorded this year yet.</p>
      )}
    </div>
  );
}

export default Dashboard;
