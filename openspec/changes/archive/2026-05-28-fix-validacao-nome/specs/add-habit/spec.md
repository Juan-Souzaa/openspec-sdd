# Delta for add-habit

## MODIFIED Requirements

### Requirement: Salvar hábito válido
O sistema SHALL salvar hábito com nome não vazio após trim (até 50 caracteres) e retornar à lista atualizada. Nomes contendo apenas espaços SHALL ser rejeitados com mensagem de erro visível.

#### Scenario: Salvar com sucesso
- **GIVEN** o usuário digitou um nome válido
- **WHEN** toca em Salvar
- **THEN** o hábito é persistido com nome trimado e o usuário volta à tela principal
- **AND** o novo hábito aparece na lista

#### Scenario: Rejeitar espaços em branco
- **GIVEN** o usuário digitou apenas espaços
- **WHEN** toca em Salvar
- **THEN** o hábito não é criado
- **AND** exibe mensagem "Nome é obrigatório" em vermelho abaixo do campo
