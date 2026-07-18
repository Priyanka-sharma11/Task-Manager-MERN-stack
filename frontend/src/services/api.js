import axios from "axios";

const api = axios.create({
   baseURL: "https://task-manager-mern-stack-1-mr6n.onrender.com/api",
    withCredentials:true
});

export default api;