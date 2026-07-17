import React, { useState } from "react";
import api from "../../services/api";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const Register = () => {
  const {setUser} = useContext(AuthContext)


  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await api.post("/auth/register", {
        name,
        email,
        password,
      });

      setUser(response.data.user)
      toast.success(response.data.message);
      navigate("/dashboard");

      setName("");
      setEmail("");
      setPassword("");
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="border-2 rounded border-purple-400 px-15 py-15 bg-slate-950">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-4xl font-extrabold text-purple-200">
            Create Account
          </h1>
          <h2>Sign up to get started</h2>
        </div>
        <div className="mt-7">
          <form
            onSubmit={submitHandler}
            className="flex flex-col items-center justify-center space-y-5"
          >
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              required
              className="w-full border-2 px-4 py-2 font-medium text-lg rounded-lg "
              type="text"
              placeholder="Enter your Name"
            />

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
              disabled={submitting}
              className="w-full bg-purple-600 px-10 py-1 rounded-lg font-semibold text-lg hover:bg-purple-700 transition duration-300"
            >
              {submitting ? "Creating Account..." : "Register"}
            </button>
            <p>
              Already have an account?
              <Link to="/" className="text-purple-400 cursor-pointer ml-2">
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;

