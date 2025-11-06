// src/components/TaskItem.jsx
import React from "react";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="flex items-start justify-between border rounded p-3">
      <div className="flex items-start gap-3">
        <input type="checkbox" checked={task.completed} onChange={onToggle} className="mt-1" />
        <div>
          <div className={`font-medium ${task.completed ? "line-through text-slate-400" : ""}`}>
            {task.title}
          </div>
          {task.description && <div className="text-sm text-slate-500 mt-1">{task.description}</div>}
          <div className="text-xs mt-2">
            <span className="px-2 py-1 rounded text-white text-[11px] mr-2" style={{ backgroundColor: priorityColor(task.priority) }}>
              {task.priority}
            </span>
            <span className="text-slate-400 text-xs">{task.completed ? "Completed" : "Pending"}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button onClick={onDelete} className="text-red-500 text-sm">Delete</button>
      </div>
    </div>
  );
}

function priorityColor(p){
  if (p === "high") return "#ef4444";
  if (p === "medium") return "#f59e0b";
  return "#10b981";
}
