const FAVORITES_KEY = 'agenda_favorites';
const SEARCH_KEY = 'agenda_search';
const SORT_KEY = 'agenda_sort_order';

function readStorage(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw == null ? fallback : JSON.parse(raw);
  } catch (error) {
    console.error(`Error leyendo ${key} desde localStorage:`, error);
    return fallback;
  }
}

function writeStorage(key, value) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error guardando ${key} en localStorage:`, error);
  }
}

export function getFavorites() {
  const value = readStorage(FAVORITES_KEY, []);
  return Array.isArray(value) ? value.map(String) : [];
}

export function saveFavorites(favoriteIds) {
  writeStorage(FAVORITES_KEY, Array.isArray(favoriteIds) ? favoriteIds.map(String) : []);
}

export function toggleFavorite(contactId) {
  const id = String(contactId);
  const favorites = getFavorites();
  const nextFavorites = favorites.includes(id)
    ? favorites.filter((favoriteId) => favoriteId !== id)
    : [...favorites, id];
  saveFavorites(nextFavorites);
  return nextFavorites;
}

export function getSearchPreference() {
  return readStorage(SEARCH_KEY, '');
}

export function saveSearchPreference(query) {
  writeStorage(SEARCH_KEY, String(query ?? ''));
}

export function getSortPreference() {
  const value = readStorage(SORT_KEY, 'asc');
  return value === 'desc' ? 'desc' : 'asc';
}

export function saveSortPreference(sortOrder) {
  writeStorage(SORT_KEY, sortOrder === 'desc' ? 'desc' : 'asc');
}
