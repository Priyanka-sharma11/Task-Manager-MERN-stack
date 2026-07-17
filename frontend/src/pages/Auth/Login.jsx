import React, { useContext, useState } from "react";
import api from "../../services/api";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";


const Login = () => {
  const {setUser} = useContext(AuthContext)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);


  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      setUser(response.data.user)
      
      toast.success(response.data.message);

      navigate("/dashboard");
      setEmail("");
      setPassword("");


    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong")
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="border-2 rounded border-purple-400 px-15 py-15 bg-slate-950">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-4xl font-extrabold text-purple-200">
            Welcome Back
          </h1>
          <h2>Login to manage your tasks</h2>
        </div>
        <div className="mt-7">
          <form
            onSubmit={submitHandler}
            action=""
            className="flex flex-col items-center justify-center space-y-5"
          >
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              required
              className="w-full border-2 px-4 py-2 font-medium text-lg rounded-lg "
              type="email"
              placeholder="Enter your Email"
            />

            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
              className=" w-full border-2 px-4 py-2 font-medium text-lg rounded-lg"
              type="password"
              placeholder="Enter your password"
            />

            <button
              disabled={loading}
              className="w-full bg-purple-600 px-10 py-1 rounded-lg font-semibold text-lg hover:bg-purple-700 transition duration-300"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
<p>
  Don't have an account?

  <Link
    to="/register"
    className="text-purple-400 ml-2"
  >
    Register
  </Link>
</p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
