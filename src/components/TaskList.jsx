// src/components/TaskList.jsx
import React from "react";
import TaskItem from "./TaskItem";
import { useSelector } from "react-redux";

export default function TaskList({ tasks, onToggle, onDelete }) {
  const filter = useSelector(s => s.tasks.filter);

  const visible = tasks.filter(t => {
    if (filter === "ALL") return true;
    if (filter === "COMPLETED") return t.completed;
    if (filter === "PENDING") return !t.completed;
    return true;
  });

  if (!visible.length) {
    return <div className="py-6 text-center text-slate-500">No tasks to show</div>;
  }

  return (
    <div className="space-y-3">
      {visible.map(task => (
        <TaskItem key={task.id} task={task} onToggle={() => onToggle(task.id)} onDelete={() => onDelete(task.id)} />
      ))}
    </div>
  );
}
