import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "temple-story-saved-ids";

function parseIds(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((value): value is string => typeof value === "string"))];
  } catch {
    return [];
  }
}

export async function getSavedTempleIds(): Promise<string[]> {
  try {
    return parseIds(await AsyncStorage.getItem(STORAGE_KEY));
  } catch {
    return [];
  }
}

export async function setTempleSaved(id: string, saved: boolean): Promise<string[]> {
  // Do not turn a storage read failure into an empty list and overwrite prior bookmarks.
  const current = parseIds(await AsyncStorage.getItem(STORAGE_KEY));
  const next = saved ? [...new Set([...current, id])] : current.filter((value) => value !== id);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}
