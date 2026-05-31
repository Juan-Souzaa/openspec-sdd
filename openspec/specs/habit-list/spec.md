# habit-list Specification

## Requirements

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

### Requirement: Persistir hábitos localmente
O sistema SHALL carregar e salvar hábitos usando AsyncStorage para manter dados entre sessões.

#### Scenario: Carregar ao abrir
- **GIVEN** hábitos foram salvos anteriormente
- **WHEN** o app é reiniciado
- **THEN** a lista exibe os mesmos hábitos

### Requirement: Preparar navegação para adicionar
O sistema SHALL exibir um botão no header da tela principal indicando ação de adicionar hábito.

#### Scenario: Botão visível
- **GIVEN** o usuário está na tela principal
- **WHEN** visualiza o header
- **THEN** um botão "+" ou "Adicionar" está visível
