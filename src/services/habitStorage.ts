import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Habit } from '../types/habit';

const HABITS_KEY = '@habitos/habits';

export async function getHabits(): Promise<Habit[]> {
  try {
    const raw = await AsyncStorage.getItem(HABITS_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as Habit[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveHabits(habits: Habit[]): Promise<void> {
  await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(habits));
}

export async function addHabit(name: string): Promise<Habit> {
  const habits = await getHabits();
  const habit: Habit = {
    id: Date.now().toString(),
    name,
    createdAt: new Date().toISOString(),
  };
  habits.push(habit);
  await saveHabits(habits);
  return habit;
}
