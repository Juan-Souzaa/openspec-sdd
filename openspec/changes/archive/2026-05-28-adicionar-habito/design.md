# Design: adicionar-habito

## Context

Placeholder AddHabit existe. Implementar formulário real conectado ao storage.

## Goals / Non-Goals

**Goals:**
- TextInput para nome
- Botão Salvar e header back
- Validar nome não vazio e ≤ 50 chars
- `navigation.goBack()` após salvar

**Non-Goals:**
- Validação avançada de duplicatas
- Teclado customizado

## Decisions

1. **Native Stack** — AddHabit como segunda rota, `headerBackTitle: "Voltar"`
2. **ID** — `Date.now().toString()` via addHabit
3. **Validação inicial** — Checar `name.length > 0` (trim pendente no ciclo fix)

## Risks / Trade-offs

- [Espaços em branco aceitos] → Corrigido no ciclo fix-validacao-nome
