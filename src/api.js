import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔥 TOKEN AUTO ATTACH (IMPORTANT)
API.interceptors.request.use(
  (req) => {
    const token = localStorage.getItem("token");

    if (token) {
      req.headers.Authorization = `Bearer ${token}`;
    }

    return req;
  },
  (error) => Promise.reject(error)
);

// 🔥 RESPONSE ERROR HANDLE (OPTIONAL BUT PRO)
API.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      console.log("Unauthorized - Login required");
      localStorage.removeItem("token");
    }
    return Promise.reject(error);
  }
);

export default API;