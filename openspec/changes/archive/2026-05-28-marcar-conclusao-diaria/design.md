# Design: marcar-conclusao-diaria

## Context

Lista de hábitos já funciona. Agora adicionar tracking diário com reset automático.

## Goals / Non-Goals

**Goals:**
- Checkbox/toggle por hábito (área de toque ≥ 44px)
- Armazenar `{ date: "YYYY-MM-DD", completedIds: string[] }`
- Ao carregar, se `date !== hoje`, resetar `completedIds`
- Texto de progresso no topo da lista

**Non-Goals:**
- Histórico de dias passados
- Animações complexas

## Decisions

1. **Chave separada** — `@habitos/completions` independente de `@habitos/habits`
2. **Formato de data** — `toISOString().slice(0, 10)` ou locale independente via UTC/local consistente
3. **Toggle** — Pressable com ícone ✓/○, min 44x44

## Risks / Trade-offs

- [Fuso horário] → Usar data local do dispositivo via `new Date()` formatado localmente
