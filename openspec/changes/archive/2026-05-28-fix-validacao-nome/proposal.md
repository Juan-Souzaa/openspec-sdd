# Proposal: fix-validacao-nome

## Why

O formulário aceita nomes compostos apenas de espaços em branco, criando hábitos inválidos invisíveis na lista.

## What Changes

- Aplicar trim antes de validar
- Rejeitar nomes vazios após trim
- Exibir mensagem de erro inline em vermelho abaixo do campo

## Capabilities

### New Capabilities

(nenhuma)

### Modified Capabilities

- `add-habit`: Validação de nome deve usar trim e exibir erro inline

## Impact

- `src/screens/AddHabitScreen.tsx`
