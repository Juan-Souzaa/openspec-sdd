# Design: fix-validacao-nome

## Context

Bug: `"   "` passa na validação `name.length > 0`.

## Goals / Non-Goals

**Goals:**
- `const trimmed = name.trim()`
- Erro "Nome é obrigatório" se trimmed vazio
- Salvar com trimmed, não raw
- Texto de erro vermelho (#dc2626) abaixo do input

**Non-Goals:**
- Outras validações (caracteres especiais)

## Decisions

1. Validar no submit e desabilitar botão se `name.trim().length === 0`
2. Mostrar erro apenas após tentativa de salvar ou quando campo perde foco com espaços

## Risks / Trade-offs

- [Erro persistente] → Limpar erro quando usuário digita texto válido
