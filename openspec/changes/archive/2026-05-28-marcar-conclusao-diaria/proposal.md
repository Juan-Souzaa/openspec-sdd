# Proposal: marcar-conclusao-diaria

## Why

Usuários precisam marcar quais hábitos concluíram no dia atual e ver seu progresso diário. Sem isso, a lista de hábitos não cumpre o propósito de acompanhamento.

## What Changes

- Toggle/checkbox em cada hábito na tela principal
- Persistir conclusões por data (YYYY-MM-DD) no AsyncStorage
- Reset automático quando a data muda
- Exibir progresso "X de Y hábitos concluídos hoje"
- **Fora de escopo:** histórico de dias anteriores, streaks, notificações

## Capabilities

### New Capabilities

- `daily-tracking`: Marcação e persistência de conclusão diária com reset por data

### Modified Capabilities

- `habit-list`: Itens da lista passam a incluir controle de conclusão do dia

## Impact

- `src/services/habitStorage.ts` ou novo `completionStorage.ts`
- `src/screens/HomeScreen.tsx` — toggle e contador de progresso
- Nova chave AsyncStorage `@habitos/completions`
