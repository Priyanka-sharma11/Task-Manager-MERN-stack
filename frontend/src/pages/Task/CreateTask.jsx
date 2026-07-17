import React, { useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const CreateTask = () => {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("Pending");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await api.post("/tasks", {
        title,
        category,
        description,
        duedate: dueDate,
        status,
      });
      toast.success(response.data.message);
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }

    setTitle("");
    setCategory("");
    setDescription("");
    setDueDate("");
    setStatus("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-xl shadow-xl p-8">
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-purple-300">
            Create New Task
          </h1>

          <p className="text-slate-400 mt-2">
            Fill in the details below to create a new task.
          </p>
        </div>

        <form onSubmit={submitHandler} className="space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <label className="font-medium">📝 Task Title</label>

            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              className="w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="font-medium">📄 Description</label>

            <textarea
              rows="4"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your task..."
              className="w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Category & Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="font-medium">📂 Category</label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">Select Category</option>
                <option value="Study">Study</option>
                <option value="Work">Work</option>
                <option value="Exercise">Exercise</option>
                <option value="Meeting">Meeting</option>
                <option value="Personal">Personal</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="font-medium">📌 Status</label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          {/* Due Date */}
          <div className="space-y-2">
            <label className="font-medium">📅 Due Date</label>

            <input
              type="date"
              required
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Button */}
          <button
            disabled={submitting}
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 transition duration-300 rounded-lg py-3 text-lg font-semibold"
          >
            {submitting ? "creating..." : "+ Create Task"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateTask;
