import React, { useContext, useEffect, useState } from "react";
import api from "../../services/api";
import TaskStats from "../../components/TaskStats";
import TaskCard from "../../components/TaskCard";
import { AuthContext } from "../../context/AuthContext";


const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const {user} = useContext(AuthContext)

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await api.get("/tasks");
        setTasks(response.data.tasks);
      } catch (err) {
        console.log(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((task) => task._id !== id));
  };

  const handleStatusUpdate = (id, status) => {
    setTasks((prev) =>
      prev.map((task) => (task._id === id ? { ...task, status } : task)),
    );
  };
  const taskCounts = {
    pendingTasks: tasks.filter((task) => task.status === "Pending").length,
    completedTasks: tasks.filter((task) => task.status === "Completed").length,
    progressTasks: tasks.filter((task) => task.status === "In Progress").length,
    totalTasks: tasks.length,
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">Loading...</h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-5 py-6">

      {/* Header */}
      <div className="bg-purple-300 border-b-2 border-purple-800 rounded-xl p-6">
        <h1 className="text-3xl font-bold">
          👋 Welcome back, <span className="text-purple-800">{user?.name}</span>
        </h1>

        <p className="mt-2 text-gray-800">
          You have {taskCounts.pendingTasks} pending tasks today.
        </p>
      </div>

      {/* Stats */}
      <div className="mt-8">
        <TaskStats taskCounts={taskCounts} />
      </div>

      {/* Recent Tasks */}
      <div className="mt-10">
        <h2 className="text-center text-2xl font-bold mb-6">📝 Recent Tasks</h2>

        {tasks.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-400 text-lg">No Tasks Found</p>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onDelete={handleDelete}
              onStatusUpdate={handleStatusUpdate}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
