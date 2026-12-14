
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchTodoById,
  toggleTodo,
  deleteTodo,
} from "../../store/todo-slice";

import {
  ArrowLeft,
  Calendar,
  Clock,
  Tag,
  Flag,
  CheckCircle2,
  Circle,
  Pencil,
  Trash2,
} from "lucide-react";

function TodoDetail() {
  const { id } = useParams();
// Use the correct parameter name from the route
  const dispatch = useDispatch();
  const navigate = useNavigate();

    useEffect(() => {
    dispatch(fetchTodoById(id));
    console.log(id);
  }, [dispatch, id]);

  const { currentTodo, isLoading, error } = useSelector(
    (state) => state.todo
  );



  const handleToggle = async () => {
    try {
      await dispatch(toggleTodo(id)).unwrap();
    } catch (error) {
      console.error("Failed to toggle todo:", error);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await dispatch(deleteTodo(id)).unwrap();
      navigate("/todos");
    } catch (error) {
      console.error("Failed to delete todo:", error);
    }
  };

  if (isLoading && !currentTodo) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-500 text-lg">Loading task...</p>
      </div>
    );
  }

  if (!currentTodo) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <h2 className="text-2xl font-bold text-slate-800">
          Task not found
        </h2>

        <button
          onClick={() => navigate("/todos")}
          className="mt-5 text-blue-600 hover:underline"
        >
          Back to tasks
        </button>
      </div>
    );
  }

  const {
    title,
    description,
    category,
    priority,
    dueDate,
    completed,
    createdAt,
  } = currentTodo;

  const priorityStyles = {
    Low: "bg-green-100 text-green-700",
    Medium: "bg-yellow-100 text-yellow-700",
    High: "bg-red-100 text-red-700",
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="max-w-3xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate("/list/todos")}
          className="flex items-center gap-2 text-slate-600 hover:text-blue-600 mb-8 transition"
        >
          <ArrowLeft size={20} />
          Back to tasks
        </button>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

          {/* Header */}
          <div className="p-6 sm:p-8 border-b border-slate-200">
            <div className="flex flex-col sm:flex-row justify-between gap-4">

              <div>
                <div className="flex items-center gap-2 mb-3">
                  {completed ? (
                    <CheckCircle2 className="text-green-600" size={22} />
                  ) : (
                    <Circle className="text-blue-600" size={22} />
                  )}

                  <span
                    className={`text-sm font-semibold ${
                      completed ? "text-green-600" : "text-blue-600"
                    }`}
                  >
                    {completed ? "Completed" : "In Progress"}
                  </span>
                </div>

                <h1
                  className={`text-3xl font-bold ${
                    completed
                      ? "text-slate-400 line-through"
                      : "text-slate-800"
                  }`}
                >
                  {title}
                </h1>
              </div>

              <span
                className={`h-fit px-4 py-2 rounded-full text-sm font-semibold ${
                  priorityStyles[priority] ||
                  "bg-slate-100 text-slate-600"
                }`}
              >
                {priority} Priority
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="p-6 sm:p-8">
            <h2 className="text-lg font-bold text-slate-800 mb-3">
              Description
            </h2>

            <p className="text-slate-600 leading-7 whitespace-pre-wrap">
              {description || "No description provided."}
            </p>
          </div>

          {/* Task Information */}
          <div className="px-6 sm:px-8 pb-8">
            <h2 className="text-lg font-bold text-slate-800 mb-5">
              Task Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              {/* Category */}
              <div className="bg-slate-50 p-4 rounded-xl">
                <div className="flex items-center gap-2 text-slate-500 mb-2">
                  <Tag size={18} />
                  <span className="text-sm">Category</span>
                </div>

                <p className="font-semibold text-slate-800">
                  {category}
                </p>
              </div>

              {/* Priority */}
              <div className="bg-slate-50 p-4 rounded-xl">
                <div className="flex items-center gap-2 text-slate-500 mb-2">
                  <Flag size={18} />
                  <span className="text-sm">Priority</span>
                </div>

                <p className="font-semibold text-slate-800">
                  {priority}
                </p>
              </div>

              {/* Due Date */}
              <div className="bg-slate-50 p-4 rounded-xl">
                <div className="flex items-center gap-2 text-slate-500 mb-2">
                  <Calendar size={18} />
                  <span className="text-sm">Due Date</span>
                </div>

                <p className="font-semibold text-slate-800">
                  {dueDate
                    ? new Date(dueDate).toLocaleDateString()
                    : "No due date"}
                </p>
              </div>

              {/* Created Date */}
              <div className="bg-slate-50 p-4 rounded-xl">
                <div className="flex items-center gap-2 text-slate-500 mb-2">
                  <Clock size={18} />
                  <span className="text-sm">Created At</span>
                </div>

                <p className="font-semibold text-slate-800">
                  {createdAt
                    ? new Date(createdAt).toLocaleDateString()
                    : "Unknown"}
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-slate-50 border-t border-slate-200 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row gap-3">

              <button
                onClick={handleToggle}
                disabled={isLoading}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition disabled:opacity-50 ${
                  completed
                    ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                    : "bg-green-600 text-white hover:bg-green-700"
                }`}
              >
                <CheckCircle2 size={18} />
                {completed ? "Mark as Incomplete" : "Mark as Complete"}
              </button>

              <button
                onClick={() => navigate(`/todos/edit/${id}`)}
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 font-semibold transition"
              >
                <Pencil size={18} />
                Edit
              </button>

              <button
                onClick={handleDelete}
                disabled={isLoading}
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-red-100 text-red-600 hover:bg-red-200 font-semibold transition disabled:opacity-50"
              >
                <Trash2 size={18} />
                Delete
              </button>

            </div>
          </div>
        </div>

        {error && (
          <p className="mt-4 text-red-600 text-sm">{error}</p>
        )}

      </div>
    </div>
  );
}

export default TodoDetail;
