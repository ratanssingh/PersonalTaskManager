// src/store/slices/tasksSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { loadTasksFromLocal, saveTasksToLocal } from "../../utils/localStorage";
import toast from "react-hot-toast";

// Async action to fetch initial tasks from jsonplaceholder
export const fetchInitialTasks = createAsyncThunk(
  "tasks/fetchInitialTasks",
  async (_, { getState }) => {
    const resp = await axios.get("https://jsonplaceholder.typicode.com/todos?_limit=10");
    // Map to our task shape
    return resp.data.map(t => ({
      id: `api-${t.id}`,
      title: t.title,
      description: "",
      priority: "low",
      completed: t.completed,
    }));
  }
);

const initialState = {
  list: loadTasksFromLocal() || [], // load from localStorage if exists
  status: "idle",
  filter: "ALL", // ALL | COMPLETED | PENDING
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask(state, action) {
      state.list.unshift(action.payload);
      saveTasksToLocal(state.list);
      toast.success("Task added");
    },
    toggleTask(state, action) {
      const id = action.payload;
      const t = state.list.find(x => x.id === id);
      if (t) {
        t.completed = !t.completed;
        saveTasksToLocal(state.list);
        toast.success(t.completed ? "Task completed" : "Marked pending");
      }
    },
    deleteTask(state, action) {
      const id = action.payload;
      state.list = state.list.filter(x => x.id !== id);
      saveTasksToLocal(state.list);
      toast.success("Task deleted");
    },
    setFilter(state, action) {
      state.filter = action.payload;
    },
    importTasks(state, action) {
      // Merge but avoid duplicate ids
      const existingIds = new Set(state.list.map(t => t.id));
      const newOnes = action.payload.filter(t => !existingIds.has(t.id));
      state.list = [...newOnes, ...state.list];
      saveTasksToLocal(state.list);
    },
    loadTasks(state, action) {
      state.list = action.payload;
    }
  },
  extraReducers(builder) {
    builder
      .addCase(fetchInitialTasks.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchInitialTasks.fulfilled, (state, action) => {
        state.status = "succeeded";
        // merge while avoiding duplicates
        const existingIds = new Set(state.list.map(t => t.id));
        const merged = action.payload.filter(t => !existingIds.has(t.id));
        state.list = [...merged, ...state.list];
        saveTasksToLocal(state.list);
        toast.success("Initial tasks loaded");
      })
      .addCase(fetchInitialTasks.rejected, (state) => {
        state.status = "failed";
        toast.error("Failed to load initial tasks");
      });
  }
});

export const { addTask, toggleTask, deleteTask, setFilter, importTasks, loadTasks } = tasksSlice.actions;
export default tasksSlice.reducer;
