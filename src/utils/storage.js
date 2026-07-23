const STORAGE_KEY = 'bloom-notes-state-v1';

/**
 * Loads persisted Redux state from Local Storage.
 * Returns undefined if nothing is stored or parsing fails,
 * so Redux falls back to each slice's initial state.
 */
export function loadState() {
  try {
    const serialized = window.localStorage.getItem(STORAGE_KEY);
    if (!serialized) return undefined;
    return JSON.parse(serialized);
  } catch (err) {
    console.warn('Bloom Notes: could not read saved data, starting fresh.', err);
    return undefined;
  }
}

/**
 * Persists the given Redux state to Local Storage.
 */
export function saveState(state) {
  try {
    const serialized = JSON.stringify(state);
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch (err) {
    console.warn('Bloom Notes: could not save your data.', err);
  }
}
