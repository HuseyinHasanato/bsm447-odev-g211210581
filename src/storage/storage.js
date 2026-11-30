import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = '@bsm447_g211210581_favorites';
const SEARCH_HISTORY_KEY = '@bsm447_g211210581_search_history';

export function formatSavedDate(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  const day = pad(date.getDate());
  const month = pad(date.getMonth() + 1);
  const year = date.getFullYear();
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  return `${day}.${month}.${year} ${hours}:${minutes}`;
}

export async function getFavorites() {
  try {
    const raw = await AsyncStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('getFavorites error:', e);
    return [];
  }
}

export async function saveFavorites(list) {
  try {
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(list));
  } catch (e) {
    console.error('saveFavorites error:', e);
  }
}

export async function toggleFavorite(meal) {
  const current = await getFavorites();
  const exists = current.some((item) => item.idMeal === meal.idMeal);
  const mealWithDate = exists
    ? meal
    : {
        ...meal,
        savedAt: meal.savedAt || formatSavedDate(new Date()),
      };
  const updated = exists
    ? current.filter((item) => item.idMeal !== meal.idMeal)
    : [mealWithDate, ...current];
  await saveFavorites(updated);
  return { updated, isSaved: !exists };
}

export async function getSearchHistory() {
  try {
    const raw = await AsyncStorage.getItem(SEARCH_HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('getSearchHistory error:', e);
    return [];
  }
}

export async function addSearchTerm(term) {
  const cleaned = term.trim();
  if (!cleaned) return await getSearchHistory();

  const current = await getSearchHistory();
  const filtered = current.filter(
    (item) => item.toLowerCase() !== cleaned.toLowerCase()
  );
  const updated = [cleaned, ...filtered].slice(0, 5);

  try {
    await AsyncStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('addSearchTerm error:', e);
  }
  return updated;
}