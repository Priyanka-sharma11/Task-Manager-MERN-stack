import { MdDashboard } from "react-icons/md";
import { IoAddCircle } from "react-icons/io5";
import { FiLogOut } from "react-icons/fi";
import { FaTasks } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

const Navbar = () => {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const handleLogout = async () => {
    try {
      const response = await api.post("/auth/logout");
      
      toast.success(response.data.message);
      setUser(null)
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-slate-900 border-b border-slate-700 px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 text-2xl font-bold text-purple-400">
          <FaTasks />
          <h2>Tasky</h2>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-8 text-gray-300">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 hover:text-purple-400 transition"
          >
            <MdDashboard />
            Dashboard
          </Link>

          <Link
            to="/create-task"
            className="flex items-center gap-2 hover:text-purple-400 transition"
          >
            <IoAddCircle />
            Create
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 hover:text-red-400 transition"
          >
            <FiLogOut />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
