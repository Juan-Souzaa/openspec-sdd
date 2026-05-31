# Proposal: listar-habitos

## Why

O app de hábitos precisa de uma tela principal que mostre os hábitos cadastrados para o usuário acompanhar sua rotina diária. Esta é a base do protótipo antes de adicionar marcação de conclusão ou formulário de criação.

## What Changes

- Criar tela principal com lista de hábitos (nome)
- Persistir hábitos em AsyncStorage
- Exibir estado vazio com mensagem "Nenhum hábito cadastrado"
- Preparar navegação com botão no header para futura tela de adicionar
- **Fora de escopo neste ciclo:** marcar conclusão, formulário de adicionar, editar/excluir

## Capabilities

### New Capabilities

- `habit-list`: Exibição da lista de hábitos na tela principal com persistência local

### Modified Capabilities

(nenhuma)

## Impact

- Novos arquivos: `src/types/habit.ts`, `src/services/habitStorage.ts`, `src/screens/HomeScreen.tsx`
- Modificação de `App.tsx` para Native Stack Navigator
- Dependência já instalada: `@react-native-async-storage/async-storage`
