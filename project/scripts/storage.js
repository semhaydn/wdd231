const FAVORITES_KEY = "romanian-ski-guide:favorites";

export function getFavoriteIds() {
  try {
    const storedValue = localStorage.getItem(FAVORITES_KEY);
    if (!storedValue) {
      return [];
    }

    const favoriteIds = JSON.parse(storedValue);
    if (!Array.isArray(favoriteIds) || favoriteIds.some((id) => typeof id !== "string")) {
      throw new TypeError("Saved resort data is not in the expected format.");
    }

    return [...new Set(favoriteIds)];
  } catch (error) {
    console.warn("Saved resorts could not be read. Starting with an empty shortlist.", error);
    return [];
  }
}

export function saveFavoriteIds(favoriteIds) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...new Set(favoriteIds)]));
    return true;
  } catch (error) {
    console.warn("Saved resorts could not be stored in this browser.", error);
    return false;
  }
}
