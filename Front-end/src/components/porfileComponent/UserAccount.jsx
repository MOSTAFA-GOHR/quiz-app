import { useState } from "react";

import Api from "../../Api";

function UserAccount({ user, onUser }) {
  const [form, setForm] = useState({
    name: user.name || "",
    email: user.email || "",
  });
  const [photo, setPhoto] = useState(null);
  const [me, setMe] = useState(user);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handlePhotoChange = (e) => {
    setPhoto(e.target.files[0]);
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("email", form.email);
    if (photo) {
      formData.append("photo", photo);
    }
    try {
      const response = await Api.patch("/users/updateMe", formData);
      setMe(response.data.data.user);
      setForm({
        name: response.data.data.user.name,
        email: response.data.data.user.email,
      });
      onUser(response.data.data.user);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "Something went wrong";
      alert(errorMessage);
    }
  };

  return (
    <div className="user-details">
      <h2>Your account settings</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-container">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            value={form.name}
            id="name"
            name="name"
            onChange={handleChange}
          />
        </div>
        <div className="input-container">
          <label htmlFor="email">Email address:</label>
          <input
            type="email"
            value={form.email}
            id="email"
            name="email"
            onChange={handleChange}
          />
        </div>
        <div className="input-container photo-div">
          <img
            src={`http://localhost:3000/img/users/${me.photo}`}
            alt="user-img"
          />
          <label htmlFor="image" className="photo-label">
            Choose new photo
          </label>
          <input
            className="photo"
            type="file"
            accept="image/*"
            placeholder="Choose new photo"
            id="image"
            name="photo"
            onChange={handlePhotoChange}
          />
        </div>
        <button className="submit" type="submit">
          Save Change
        </button>
      </form>
    </div>
  );
}

export default UserAccount;
