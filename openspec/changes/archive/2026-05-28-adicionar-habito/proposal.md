# Proposal: adicionar-habito

## Why

Usuários precisam cadastrar novos hábitos. A tela principal já tem botão "+" preparado; falta a segunda tela com formulário funcional.

## What Changes

- Segunda tela com campo nome e botão Salvar
- Validação: nome obrigatório, máx 50 caracteres
- Ao salvar, persiste hábito e retorna à tela principal
- Botão cancelar/voltar no header
- **Fora de escopo:** editar, excluir, duplicatas

## Capabilities

### New Capabilities

- `add-habit`: Formulário de criação de hábito com navegação de retorno

### Modified Capabilities

(nenhuma)

## Impact

- Novo `src/screens/AddHabitScreen.tsx`
- Substituir placeholder em `App.tsx`
- Usar `addHabit()` de `habitStorage.ts`
