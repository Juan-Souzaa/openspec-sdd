# Design: listar-habitos

## Context

App Expo blank-typescript sem Expo Router. Primeira feature: listar hábitos persistidos localmente.

## Goals / Non-Goals

**Goals:**
- Tela principal com FlatList de hábitos
- Carregar/salvar hábitos via AsyncStorage
- Header com título e botão "+" (placeholder para navegação futura)
- Estado vazio amigável em pt-BR

**Non-Goals:**
- Marcar conclusão do dia
- Tela de adicionar hábito funcional
- Edição ou exclusão

## Decisions

1. **Native Stack Navigator** — `@react-navigation/native-stack` com uma tela `Home`. Botão "+" no header preparado para `navigation.navigate('AddHabit')` no ciclo futuro.
2. **Modelo de dados** — `Habit { id: string; name: string; createdAt: string }`. Chave AsyncStorage: `@habitos/habits`.
3. **FlatList** — Lista performática nativa, sem biblioteca de UI externa.
4. **StyleSheet** — Estilos inline por componente.

## Risks / Trade-offs

- [Botão "+" sem destino ainda] → No ciclo 3 conectará à tela AddHabit
- [Sem validação de dados corrompidos] → `JSON.parse` com fallback para array vazio
