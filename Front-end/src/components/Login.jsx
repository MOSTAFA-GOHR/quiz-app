import { useState } from "react";
import Api from "../Api";

function Login(props) {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      const response = await Api.post("/users/login", form);
      if (response.data.status !== "success") throw new Error("Log in failed");

      alert("Log in successfully.");
      props.setView("main");
    } catch (err) {
      const errorMessage =
        err.response.data.message || err.message || "Something went wrong";
      alert(errorMessage);
    } finally {
      setIsLoading(false);
      setForm({ email: "", password: "" });
    }
  };

  return (
    <div className="sign-up">
      <h2>Log in</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-container">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            value={form.email}
            placeholder="Enter your email.."
            id="email"
            name="email"
            onChange={handleChange}
          />
        </div>

        <div className="input-container">
          <label htmlFor="pass">Password:</label>
          <input
            type="password"
            value={form.password}
            placeholder="Enter your password.."
            id="pass"
            name="password"
            onChange={handleChange}
          />
        </div>

        <button className="submit-btn" type="submit" disabled={isLoading}>
          {isLoading ? "Loading..." : "Submit"}
        </button>
      </form>
    </div>
  );
}

export default Login;
