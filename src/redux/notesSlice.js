import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  searchTerm: '',
  sortBy: 'newest', // 'newest' | 'oldest' | 'alphabetical'
};

const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    addNote: {
      reducer(state, action) {
        state.items.unshift(action.payload);
      },
      prepare({ title, description }) {
        const now = new Date().toISOString();
        return {
          payload: {
            id: nanoid(),
            title: title.trim(),
            description: description.trim(),
            createdAt: now,
            updatedAt: now,
          },
        };
      },
    },
    updateNote(state, action) {
      const { id, title, description } = action.payload;
      const note = state.items.find((n) => n.id === id);
      if (note) {
        note.title = title.trim();
        note.description = description.trim();
        note.updatedAt = new Date().toISOString();
      }
    },
    deleteNote(state, action) {
      state.items = state.items.filter((n) => n.id !== action.payload);
    },
    setSearchTerm(state, action) {
      state.searchTerm = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
  },
});

export const { addNote, updateNote, deleteNote, setSearchTerm, setSortBy } = notesSlice.actions;

export default notesSlice.reducer;

// ---- Selectors ----
export const selectVisibleNotes = (state) => {
  const { items, searchTerm, sortBy } = state.notes;
  const term = searchTerm.trim().toLowerCase();

  let filtered = items;
  if (term) {
    filtered = items.filter(
      (n) =>
        n.title.toLowerCase().includes(term) ||
        n.description.toLowerCase().includes(term)
    );
  }

  const sorted = [...filtered];
  if (sortBy === 'newest') {
    sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sortBy === 'oldest') {
    sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  } else if (sortBy === 'alphabetical') {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  }
  return sorted;
};

export const selectNotesCount = (state) => state.notes.items.length;
