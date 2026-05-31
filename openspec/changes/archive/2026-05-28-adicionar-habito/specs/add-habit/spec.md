# Delta for add-habit

## ADDED Requirements

### Requirement: Formulário de novo hábito
O sistema SHALL exibir tela com campo de texto para nome e botão Salvar.

#### Scenario: Tela acessível
- **GIVEN** o usuário está na tela principal
- **WHEN** toca no botão "+"
- **THEN** navega para tela "Adicionar Hábito" com campo nome

### Requirement: Salvar hábito válido
O sistema SHALL salvar hábito com nome não vazio (até 50 caracteres) e retornar à lista atualizada.

#### Scenario: Salvar com sucesso
- **GIVEN** o usuário digitou um nome válido
- **WHEN** toca em Salvar
- **THEN** o hábito é persistido e o usuário volta à tela principal
- **AND** o novo hábito aparece na lista

### Requirement: Cancelar criação
O sistema SHALL permitir voltar sem salvar usando botão de navegação.

#### Scenario: Voltar sem salvar
- **GIVEN** o usuário está na tela de adicionar
- **WHEN** toca em Voltar
- **THEN** retorna à tela principal sem criar hábito
