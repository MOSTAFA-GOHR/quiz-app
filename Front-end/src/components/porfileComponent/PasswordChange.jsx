import { useState } from "react";
import Api from "../../Api";

function PasswordChange() {
  const [form, setForm] = useState({
    currentPassword: "",
    password: "",
    passwordConfirm: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isLoading) return;
    setIsLoading(true);
    try {
      await Api.patch("/users/updateMyPassword", form);
      setForm({
        currentPassword: "",
        password: "",
        passwordConfirm: "",
      });
      alert("Password Changed Successfully");
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "Something went wrong";
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="password-change">
      <h3>Password change</h3>
      <form onSubmit={handleSubmit}>
        <div className="input-container">
          <label htmlFor="currentPassword">Current Password:</label>
          <input
            type="password"
            value={form.currentPassword}
            placeholder="Enter your password.."
            id="currentPassword"
            name="currentPassword"
            onChange={handleChange}
            disabled={isLoading}
          />
        </div>
        <div className="input-container">
          <label htmlFor="newPassword">New Password:</label>
          <input
            type="password"
            value={form.password}
            placeholder="Enter your password.."
            id="newPassword"
            name="password"
            onChange={handleChange}
            disabled={isLoading}
          />
        </div>
        <div className="input-container">
          <label htmlFor="passwordConfirm">Confirm Password:</label>
          <input
            type="password"
            value={form.passwordConfirm}
            placeholder="Enter your password.."
            id="passwordConfirm"
            name="passwordConfirm"
            onChange={handleChange}
            disabled={isLoading}
          />
        </div>
        <button className="submit" type="submit" disabled={isLoading}>
          {isLoading ? "updating...." : "Save Change"}
        </button>
      </form>
    </div>
  );
}

export default PasswordChange;
