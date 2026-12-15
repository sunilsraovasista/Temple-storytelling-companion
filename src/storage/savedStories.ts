import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "temple-story:saved-chapters:v1";

export type SavedStory = {
  id: string;
  templeId: string;
  templeName: string;
  chapterId: string;
  chapterTitle: string;
  language: string;
  body: string;
  savedAt: string;
};

export async function getSavedStories(): Promise<SavedStory[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is SavedStory =>
      Boolean(item && typeof item === "object" &&
        typeof item.id === "string" &&
        typeof item.templeId === "string" &&
        typeof item.templeName === "string" &&
        typeof item.chapterId === "string" &&
        typeof item.chapterTitle === "string" &&
        typeof item.language === "string" &&
        typeof item.body === "string" &&
        typeof item.savedAt === "string")
    );
  } catch {
    return [];
  }
}

export async function isStorySaved(id: string): Promise<boolean> {
  const stories = await getSavedStories();
  return stories.some(story => story.id === id);
}

export async function saveStory(story: SavedStory): Promise<void> {
  const stories = await getSavedStories();
  const next = [story, ...stories.filter(item => item.id !== story.id)];
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export async function removeSavedStory(id: string): Promise<void> {
  const stories = await getSavedStories();
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(stories.filter(item => item.id !== id)));
}
