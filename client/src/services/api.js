import axios from "axios";

const API = import.meta.env.VITE_API_URL;

fetch(`${API}/api/scan`, {
  // ...
});

export default api;