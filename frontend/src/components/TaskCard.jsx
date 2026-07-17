import React, { useState } from "react";
import {
  FaCalendarAlt,
  FaEdit,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";
import { BiCategory } from "react-icons/bi";
import { MdDelete } from "react-icons/md";
import api from "../services/api";
import { toast } from "react-toastify";

const TaskCard = ({ task, onDelete, onStatusUpdate }) => {
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const taskId = task._id;

  const deleteTask = async () => {
    try {
      const response = await api.delete(`/tasks/${taskId}`);

      onDelete(taskId);
      toast.success(response.data.message);

      setShowConfirmDelete(false);
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  const updateStatus = async (status) => {
    try {
      const response = await api.patch(`/tasks/${taskId}`, {
        status,
      });

      onStatusUpdate(taskId, status);

      toast.success(response.data.message);

      setShowStatusMenu(false);
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-green-500";

      case "pending":
        return "bg-yellow-500 text-black";

      case "in progress":
        return "bg-blue-500";

      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="border border-slate-700 rounded-xl px-5 py-4 my-4 hover:border-purple-500 hover:shadow-lg transition duration-300">

      {/* Top Section */}
      <div className="flex justify-between items-start">

        {/* Left */}
        <div>
          <h3 className="text-xl font-semibold">{task.title}</h3>

          <div className="flex flex-wrap items-center gap-5 mt-2 text-sm text-gray-400">

            <div className="flex items-center gap-2">
              <FaCalendarAlt className="text-purple-400" />
              <span>
                {new Date(task.duedate).toLocaleDateString("en-IN")}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <BiCategory className="text-purple-400" />
              <span>{task.category}</span>
            </div>

          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4 relative">

          {/* Status */}
          <span
            className={`${getStatusColor(
              task.status
            )} px-3 py-1 rounded-full text-sm font-medium`}
          >
            {task.status}
          </span>

          {/* Edit */}
          <button
            onClick={() => {
              setShowStatusMenu(!showStatusMenu);
              setShowConfirmDelete(false);
            }}
            className="text-gray-400 hover:text-purple-400 transition text-lg"
            title="Change Status"
          >
            <FaEdit />
          </button>

          {/* Delete */}
          <button
            onClick={() => {
              setShowConfirmDelete(!showConfirmDelete);
              setShowStatusMenu(false);
            }}
            className="text-gray-400 hover:text-red-500 transition text-lg"
            title="Delete Task"
          >
            <MdDelete />
          </button>

          {/* Expand */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-gray-400 hover:text-purple-400 transition text-lg"
            title="Show Description"
          >
            {expanded ? <FaChevronUp /> : <FaChevronDown />}
          </button>

          {/* Status Menu */}
          {showStatusMenu && (
            <div className="absolute top-10 right-16 bg-slate-800 border border-slate-600 rounded-lg shadow-lg w-40 overflow-hidden z-20">

              <button
                onClick={() => updateStatus("Pending")}
                className="block w-full text-left px-4 py-2 hover:bg-slate-700"
              >
                Pending
              </button>

              <button
                onClick={() => updateStatus("In Progress")}
                className="block w-full text-left px-4 py-2 hover:bg-slate-700"
              >
                In Progress
              </button>

              <button
                onClick={() => updateStatus("Completed")}
                className="block w-full text-left px-4 py-2 hover:bg-slate-700"
              >
                Completed
              </button>

            </div>
          )}

          {/* Delete Confirmation */}
          {showConfirmDelete && (
            <div className="absolute top-10 right-0 bg-slate-800 border border-slate-600 rounded-lg shadow-lg w-44 overflow-hidden z-20">

              <button
                onClick={deleteTask}
                className="block w-full px-4 py-2 text-left hover:bg-red-600 transition"
              >
                Confirm Delete
              </button>

              <button
                onClick={() => setShowConfirmDelete(false)}
                className="block w-full px-4 py-2 text-left hover:bg-slate-700 transition"
              >
                Cancel
              </button>

            </div>
          )}
        </div>
      </div>

      {/* Description */}
      {expanded && (
        <div className="mt-5 border-t border-slate-700 pt-4">

          <div className="bg-slate-800 rounded-lg p-4">

            <p className="text-gray-300 leading-relaxed">
              {task.description || "No description provided."}
            </p>

          </div>

        </div>
      )}
    </div>
  );
};

export default TaskCard;