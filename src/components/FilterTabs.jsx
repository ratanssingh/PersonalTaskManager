// src/components/FilterTabs.jsx
import React from "react";

export default function FilterTabs({ current, onChange }) {
  const tabs = [
    { id: "ALL", label: "All" },
    { id: "COMPLETED", label: "Completed" },
    { id: "PENDING", label: "Pending" },
  ];

  return (
    <div className="flex gap-2">
      {tabs.map(t => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={`px-3 py-1 rounded ${current === t.id ? "bg-indigo-600 text-white" : "bg-slate-100"}`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
