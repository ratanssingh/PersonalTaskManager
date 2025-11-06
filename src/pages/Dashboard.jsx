// src/pages/Dashboard.jsx
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/slices/authSlice";
import {
  fetchInitialTasks,
  addTask,
  toggleTask,
  deleteTask,
  setFilter
} from "../store/slices/tasksSlice";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import FilterTabs from "../components/FilterTabs";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";

export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(s => s.auth.user);
  const tasks = useSelector(s => s.tasks.list);
  const status = useSelector(s => s.tasks.status);
  const filter = useSelector(s => s.tasks.filter);

  useEffect(() => {
    // load initial tasks from mock API and merge
    if (status === "idle") {
      dispatch(fetchInitialTasks());
    }
  }, [dispatch, status]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const handleAddTask = ({ title, description, priority }) => {
    const newTask = {
      id: `user-${uuidv4()}`,
      title,
      description,
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    dispatch(addTask(newTask));
  };

  const handleToggle = (id) => dispatch(toggleTask(id));
  const handleDelete = (id) => dispatch(deleteTask(id));
  const handleFilter = (f) => dispatch(setFilter(f));

  return (
    <div className="min-h-screen p-6">
      <header className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Dashboard</h2>
          <p className="text-sm text-slate-600">Welcome, {user?.username}</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded bg-red-500 text-white"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-1 bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-3">Add Task</h3>
          <TaskForm onAdd={handleAddTask} />
        </section>

        <section className="lg:col-span-2 bg-white p-4 rounded shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Tasks</h3>
            <FilterTabs current={filter} onChange={handleFilter} />
          </div>

          <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />
        </section>
      </main>
    </div>
  );
}
