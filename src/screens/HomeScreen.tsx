import { useCallback, useLayoutEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import {
  getCompletions,
  isCompleted,
  toggleCompletion,
  type DailyCompletions,
} from '../services/completionStorage';
import { getHabits } from '../services/habitStorage';
import type { Habit } from '../types/habit';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [completions, setCompletions] = useState<DailyCompletions>({
    date: '',
    completedIds: [],
  });

  const loadData = useCallback(async () => {
    const [habitsData, completionsData] = await Promise.all([
      getHabits(),
      getCompletions(),
    ]);
    setHabits(habitsData);
    setCompletions(completionsData);
  }, []);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: 'Meus Hábitos',
      headerRight: () => (
        <Pressable
          onPress={() => navigation.navigate('AddHabit')}
          style={styles.headerButton}
          accessibilityLabel="Adicionar hábito"
        >
          <Text style={styles.headerButtonText}>+</Text>
        </Pressable>
      ),
    });
  }, [navigation]);

  useLayoutEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      void loadData();
    });
    return unsubscribe;
  }, [navigation, loadData]);

  const handleToggle = async (habitId: string) => {
    const updated = await toggleCompletion(habitId);
    setCompletions(updated);
  };

  const completedCount = completions.completedIds.length;
  const totalCount = habits.length;

  return (
    <View style={styles.container}>
      {habits.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Nenhum hábito cadastrado</Text>
        </View>
      ) : (
        <>
          <Text style={styles.progressText}>
            {completedCount} de {totalCount} hábitos concluídos hoje
          </Text>
          <FlatList
            data={habits}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => {
              const done = isCompleted(completions, item.id);
              return (
                <View style={styles.habitItem}>
                  <Pressable
                    onPress={() => void handleToggle(item.id)}
                    style={[styles.toggle, done && styles.toggleDone]}
                    accessibilityLabel={
                      done ? `Desmarcar ${item.name}` : `Marcar ${item.name}`
                    }
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: done }}
                  >
                    <Text style={styles.toggleText}>{done ? '✓' : ''}</Text>
                  </Pressable>
                  <Text
                    style={[styles.habitName, done && styles.habitNameDone]}
                  >
                    {item.name}
                  </Text>
                </View>
              );
            }}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  progressText: {
    fontSize: 14,
    color: '#444',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    fontWeight: '500',
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  habitItem: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  toggle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  toggleDone: {
    backgroundColor: '#2563eb',
  },
  toggleText: {
    fontSize: 20,
    color: '#fff',
    fontWeight: '700',
  },
  habitName: {
    flex: 1,
    fontSize: 16,
    color: '#222',
  },
  habitNameDone: {
    color: '#666',
    textDecorationLine: 'line-through',
  },
  headerButton: {
    marginRight: 16,
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerButtonText: {
    fontSize: 28,
    color: '#2563eb',
    fontWeight: '600',
  },
});
