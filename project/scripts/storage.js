const FAVORITES_KEY = "romanian-ski-guide:favorites";

export function getFavoriteIds() {
  const storedValue = localStorage.getItem(FAVORITES_KEY);
  if (!storedValue) {
    return [];
  }

  const favoriteIds = JSON.parse(storedValue);
  if (!Array.isArray(favoriteIds) || favoriteIds.some((id) => typeof id !== "string")) {
    throw new TypeError("Saved resort data is not in the expected format.");
  }

  return [...new Set(favoriteIds)];
}

export function saveFavoriteIds(favoriteIds) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify([...new Set(favoriteIds)]));
}
