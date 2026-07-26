import axios from "axios";

const api = axios.create({
  baseURL: "https://phishguard-huqa.onrender.com",
});

export default api;