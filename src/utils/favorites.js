
import { isLoggedIn } from "./auth";

const STORAGE_KEY = "kostfind_favorites";

export function getFavorites() {
  if (!isLoggedIn()) {
    return [];
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isFavorite(kostId) {
  if (!isLoggedIn()) {
    return false;
  }

  return getFavorites().some(
    (id) => String(id) === String(kostId)
  );
}

export function toggleFavorite(kostId) {
  if (!isLoggedIn()) {
    return false;
  }

  const favorites = getFavorites();

  const exists = favorites.some(
    (id) => String(id) === String(kostId)
  );

  const updated = exists
    ? favorites.filter((id) => String(id) !== String(kostId))
    : [...favorites, kostId];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

  window.dispatchEvent(new Event("favoritesUpdated"));

  return !exists;
}
