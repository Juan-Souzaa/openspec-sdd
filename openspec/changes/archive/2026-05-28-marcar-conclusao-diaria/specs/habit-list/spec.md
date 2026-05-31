# Delta for habit-list

## MODIFIED Requirements

### Requirement: Exibir lista de hábitos
O sistema SHALL exibir na tela principal todos os hábitos cadastrados, mostrando o nome de cada um e um controle para marcar conclusão do dia.

#### Scenario: Lista com hábitos
- **GIVEN** existem hábitos salvos no dispositivo
- **WHEN** o usuário abre a tela principal
- **THEN** cada hábito aparece como item da lista com seu nome e toggle de conclusão

#### Scenario: Lista vazia
- **GIVEN** não existem hábitos cadastrados
- **WHEN** o usuário abre a tela principal
- **THEN** o sistema exibe a mensagem "Nenhum hábito cadastrado"
