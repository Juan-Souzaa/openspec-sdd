import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { addHabit } from '../services/habitStorage';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'AddHabit'>;

const MAX_NAME_LENGTH = 50;

export function AddHabitScreen({ navigation }: Props) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const trimmedName = name.trim();
  const isValid = trimmedName.length > 0 && trimmedName.length <= MAX_NAME_LENGTH;

  const handleSave = async () => {
    if (trimmedName.length === 0) {
      setError('Nome é obrigatório');
      return;
    }
    if (trimmedName.length > MAX_NAME_LENGTH) {
      return;
    }
    setError('');
    await addHabit(trimmedName);
    navigation.goBack();
  };

  const handleChangeText = (value: string) => {
    setName(value);
    if (error && value.trim().length > 0) {
      setError('');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.form}>
        <Text style={styles.label}>Nome do hábito</Text>
        <TextInput
          style={[styles.input, error ? styles.inputError : null]}
          value={name}
          onChangeText={handleChangeText}
          placeholder="Ex: Beber água"
          maxLength={MAX_NAME_LENGTH}
          autoFocus
        />
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
        <Pressable
          style={[styles.button, !isValid && styles.buttonDisabled]}
          onPress={() => void handleSave()}
          disabled={!isValid}
        >
          <Text style={styles.buttonText}>Salvar</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  form: {
    padding: 16,
    gap: 8,
  },
  label: {
    fontSize: 14,
    color: '#444',
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 4,
  },
  inputError: {
    borderColor: '#dc2626',
  },
  errorText: {
    color: '#dc2626',
    fontSize: 13,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#2563eb',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
