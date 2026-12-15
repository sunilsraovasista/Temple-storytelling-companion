import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "temple-story-saved-ids";

export async function getSavedTempleIds(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((value): value is string => typeof value === "string"))];
  } catch {
    return [];
  }
}

export async function setTempleSaved(id: string, saved: boolean): Promise<string[]> {
  const current = await getSavedTempleIds();
  const next = saved ? [...new Set([...current, id])] : current.filter((value) => value !== id);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}
