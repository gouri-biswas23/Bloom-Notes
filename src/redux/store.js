import { configureStore } from '@reduxjs/toolkit';
import notesReducer from './notesSlice';
import todosReducer from './todoSlice';
import themeReducer from './themeSlice';
import { loadState, saveState } from '../utils/storage';

const persistedState = loadState();

export const store = configureStore({
  reducer: {
    notes: notesReducer,
    todos: todosReducer,
    theme: themeReducer,
  },
  preloadedState: persistedState,
});

// Persist relevant slices to Local Storage on every change.
// Search terms and filters are intentionally left out of persistence's
// "priority" concerns, but kept simple by saving the whole slices here.
let saveTimeout = null;
store.subscribe(() => {
  clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    const state = store.getState();
    saveState({
      notes: { items: state.notes.items, searchTerm: '', sortBy: state.notes.sortBy },
      todos: { items: state.todos.items, searchTerm: '', filter: state.todos.filter },
      theme: state.theme,
    });
  }, 150);
});
