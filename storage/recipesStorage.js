import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@fastcook_recipes_v1';

export async function loadRecipes() {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function saveRecipes(recipes) {
  await AsyncStorage.setItem(KEY, JSON.stringify(recipes));
}
