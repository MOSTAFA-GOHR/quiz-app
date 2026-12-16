import { useState } from "react";
import Api from "../../Api";

function DeleteButton({ id, onUpdate }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleDeletedQuestion = async () => {
    if (!window.confirm("Are you sure you want to delete this question?")) {
      return;
    }
    setIsLoading(true);
    try {
      await Api.delete(`/questions/${id}`);
      alert("Question Deleted Successfully.");
      onUpdate();
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        "Failed to Delete Question";
      alert(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      type="button"
      className="delete"
      onClick={handleDeletedQuestion}
      disabled={isLoading}
    >
      Delete
    </button>
  );
}

export default DeleteButton;
