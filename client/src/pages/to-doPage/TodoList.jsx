import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  fetchTodos,
  createTodo,
  deleteTodo,
  toggleTodo,
} from "../../store/todo-slice";


const initialForm = {
  title: "",
  description: "",
  category: "Personal",
  priority: "Medium",
  dueDate: "",
};

function TodoList() {
  const dispatch = useDispatch();

  const {
    todos = [],
    isLoading,
    error,
  } = useSelector((state) => state.todo || {});

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
 

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) return;

    setSaving(true);

    try {
      await dispatch(
        createTodo({
          ...formData,
          title: formData.title.trim(),
          dueDate: formData.dueDate || undefined,
        })
      ).unwrap();

      setFormData(initialForm);
      setShowForm(false);
    } catch (err) {
      console.error("Failed to create task:", err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    setDeletingId(id);

    try {
      await dispatch(deleteTodo(id)).unwrap();
    } catch (err) {
      console.error("Delete failed:", err);
    } finally {
      setDeletingId(null);
    }
  };
  const navigate = useNavigate();
  



  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              My Tasks
            </h1>
            <p className="text-slate-500 mt-1">
              Organize your daily activities.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold shadow-md transition"
          >
            {showForm ? "Close Form" : "+ Add New Task"}
          </button>
        </div>

        {/* Add Task Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-2xl shadow-md border border-slate-200 mb-8"
          >
            <h2 className="text-xl font-bold text-slate-800 mb-5">
              Create New Task
            </h2>

            <div className="space-y-4">

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Task Title *
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="What do you need to do?"
                  required
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your task..."
                  rows="3"
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Category and Priority */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Category
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 bg-white"
                  >
                    <option value="Study">Study</option>
                    <option value="Work">Work</option>
                    <option value="Personal">Personal</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Priority
                  </label>

                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 bg-white"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              {/* Due Date */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Due Date
                </label>

                <input
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg px-4 py-3"
                />
              </div>

              {/* Submit */}
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-3 rounded-lg font-semibold"
                >
                  {saving ? "Saving..." : "Create Task"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-3 bg-slate-100 hover:bg-slate-200 rounded-lg font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Error */}
        {error && (
          <div className="mb-5 p-4 bg-red-100 text-red-700 rounded-lg">
            {typeof error === "string" ? error : "Something went wrong."}
          </div>
        )}

        {/* Task Count */}
        <div className="bg-white p-5 rounded-xl shadow-sm mb-6 flex justify-between">
          <span className="text-slate-600">Total Tasks</span>
          <span className="font-bold text-blue-600">{todos.length}</span>
        </div>

        {/* Todo List */}
        <div className="space-y-4">
          {isLoading && todos.length === 0 ? (
            <p className="text-center text-slate-500 py-8">
              Loading tasks...
            </p>
          ) : todos.length > 0 ? (
            todos.map((todo) => (
              <div
                key={todo._id}
                className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between gap-4"
                onClick={() => navigate(`/list/todo/${todo._id}`)}
              >
                <div className="flex gap-3">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => dispatch(toggleTodo(todo._id))}
                    className="w-5 h-5 mt-1 accent-blue-600"
                  />

                  <div>
                    <h2
                      className={`font-semibold text-lg ${
                        todo.completed
                          ? "line-through text-slate-400"
                          : "text-slate-800"
                      }`}
                    >
                      {todo.title}
                    </h2>

                    <p className="text-sm text-slate-500 mt-1">
                      {todo.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-3">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs">
                        {todo.category}
                      </span>

                      <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs">
                        {todo.priority}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleDelete(todo._id)}
                  disabled={deletingId === todo._id}
                  className="bg-red-100 hover:bg-red-200 disabled:opacity-50 text-red-600 px-4 py-2 rounded-lg h-fit"
                >
                  {deletingId === todo._id ? "Deleting..." : "Delete"}
                </button>
              </div>
            ))
          ) : (
            <div className="text-center bg-white p-10 rounded-xl border border-dashed border-slate-300">
              <h2 className="text-xl font-semibold text-slate-700">
                No tasks yet!
              </h2>
              <p className="text-slate-500 mt-2">
                Click Add New Task to create your first task.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TodoList;