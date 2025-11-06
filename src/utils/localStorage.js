// src/utils/localStorage.js
const KEY = "ptm_tasks_v1";

export function loadTasksFromLocal() {
  try {
    const s = localStorage.getItem(KEY);
    if (!s) return null;
    return JSON.parse(s);
  } catch (err) {
    console.error("Failed to load tasks", err);
    return null;
  }
}

export function saveTasksToLocal(tasks) {
  try {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  } catch (err) {
    console.error("Failed to save tasks", err);
  }
}
