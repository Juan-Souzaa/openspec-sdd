import AsyncStorage from '@react-native-async-storage/async-storage';

const COMPLETIONS_KEY = '@habitos/completions';

export type DailyCompletions = {
  date: string;
  completedIds: string[];
};

export function getTodayDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function emptyCompletions(): DailyCompletions {
  return { date: getTodayDate(), completedIds: [] };
}

export async function getCompletions(): Promise<DailyCompletions> {
  try {
    const raw = await AsyncStorage.getItem(COMPLETIONS_KEY);
    if (!raw) {
      return emptyCompletions();
    }
    const parsed = JSON.parse(raw) as DailyCompletions;
    if (parsed.date !== getTodayDate()) {
      const fresh = emptyCompletions();
      await AsyncStorage.setItem(COMPLETIONS_KEY, JSON.stringify(fresh));
      return fresh;
    }
    return {
      date: parsed.date,
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
    };
  } catch {
    return emptyCompletions();
  }
}

export async function toggleCompletion(habitId: string): Promise<DailyCompletions> {
  const completions = await getCompletions();
  const index = completions.completedIds.indexOf(habitId);
  if (index >= 0) {
    completions.completedIds.splice(index, 1);
  } else {
    completions.completedIds.push(habitId);
  }
  await AsyncStorage.setItem(COMPLETIONS_KEY, JSON.stringify(completions));
  return completions;
}

export function isCompleted(completions: DailyCompletions, habitId: string): boolean {
  return completions.completedIds.includes(habitId);
}
