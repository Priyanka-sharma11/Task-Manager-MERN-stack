import axios from "axios";

const api = axios.create({
   baseURL: "https://task-manager-mern-stack-pz1s.onrender.com/api",
    withCredentials:true
});

export default api;