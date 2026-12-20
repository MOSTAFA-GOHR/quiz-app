import axios from "axios";

const Api = axios.create({
  baseURL: "https://quiz-app-mostafa-3db0.vercel.app/api/v1",
  withCredentials: true,
});

export default Api;
