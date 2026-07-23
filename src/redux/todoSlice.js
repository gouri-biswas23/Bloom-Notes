import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  searchTerm: '',
  filter: 'all', // 'all' | 'pending' | 'completed' | 'high'
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        state.items.unshift(action.payload);
      },
      prepare({ title, description, dueDate, priority }) {
        const now = new Date().toISOString();
        return {
          payload: {
            id: nanoid(),
            title: title.trim(),
            description: (description || '').trim(),
            dueDate: dueDate || null,
            priority: priority || 'Medium',
            completed: false,
            createdAt: now,
            updatedAt: now,
            completedAt: null,
          },
        };
      },
    },
    updateTask(state, action) {
      const { id, title, description, dueDate, priority } = action.payload;
      const task = state.items.find((t) => t.id === id);
      if (task) {
        task.title = title.trim();
        task.description = (description || '').trim();
        task.dueDate = dueDate || null;
        task.priority = priority || 'Medium';
        task.updatedAt = new Date().toISOString();
      }
    },
    deleteTask(state, action) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    toggleComplete(state, action) {
      const task = state.items.find((t) => t.id === action.payload);
      if (task) {
        task.completed = !task.completed;
        task.completedAt = task.completed ? new Date().toISOString() : null;
      }
    },
    setTaskSearchTerm(state, action) {
      state.searchTerm = action.payload;
    },
    setTaskFilter(state, action) {
      state.filter = action.payload;
    },
  },
});

export const {
  addTask,
  updateTask,
  deleteTask,
  toggleComplete,
  setTaskSearchTerm,
  setTaskFilter,
} = todoSlice.actions;

export default todoSlice.reducer;

const priorityRank = { High: 0, Medium: 1, Low: 2 };

// ---- Selectors ----
export const selectVisibleTasks = (state) => {
  const { items, searchTerm, filter } = state.todos;
  const term = searchTerm.trim().toLowerCase();

  let filtered = items;
  if (term) {
    filtered = filtered.filter(
      (t) =>
        t.title.toLowerCase().includes(term) ||
        t.description.toLowerCase().includes(term)
    );
  }

  if (filter === 'pending') filtered = filtered.filter((t) => !t.completed);
  else if (filter === 'completed') filtered = filtered.filter((t) => t.completed);
  else if (filter === 'high') filtered = filtered.filter((t) => t.priority === 'High' && !t.completed);

  const pending = filtered
    .filter((t) => !t.completed)
    .sort((a, b) => priorityRank[a.priority] - priorityRank[b.priority] || new Date(b.createdAt) - new Date(a.createdAt));
  const completed = filtered
    .filter((t) => t.completed)
    .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));

  return { pending, completed };
};

export const selectTaskCounts = (state) => {
  const { items } = state.todos;
  return {
    total: items.length,
    pending: items.filter((t) => !t.completed).length,
    completed: items.filter((t) => t.completed).length,
    high: items.filter((t) => t.priority === 'High' && !t.completed).length,
  };
};
