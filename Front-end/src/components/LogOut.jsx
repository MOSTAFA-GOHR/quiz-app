import Api from "../Api";

function LogOut() {
  const handleLogout = async () => {
    try {
      await Api.get("users/logout");
      alert("LogOut Successfuly");
      window.location.reload();
    } catch (err) {
      const message =
        err.response?.data?.message || err.message || "Failed to fetch Logout";
      alert(message);
    }
  };

  return (
    <button
      className="btn-restart"
      style={{ backgroundColor: "red" }}
      onClick={handleLogout}
    >
      Log Out
    </button>
  );
}

export default LogOut;
