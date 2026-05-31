# Delta for daily-tracking

## ADDED Requirements

### Requirement: Marcar conclusão do dia
O sistema SHALL permitir marcar e desmarcar a conclusão de cada hábito para o dia atual.

#### Scenario: Marcar hábito
- **GIVEN** um hábito não concluído hoje
- **WHEN** o usuário toca no toggle do hábito
- **THEN** o hábito fica marcado como concluído

#### Scenario: Desmarcar hábito
- **GIVEN** um hábito concluído hoje
- **WHEN** o usuário toca novamente no toggle
- **THEN** o hábito fica desmarcado

### Requirement: Reset diário automático
O sistema SHALL resetar conclusões quando a data do dispositivo mudar.

#### Scenario: Novo dia
- **GIVEN** hábitos foram concluídos ontem
- **WHEN** o usuário abre o app em um novo dia
- **THEN** nenhum hábito aparece como concluído

### Requirement: Exibir progresso diário
O sistema SHALL mostrar quantos hábitos foram concluídos hoje no formato "X de Y hábitos concluídos hoje".

#### Scenario: Progresso parcial
- **GIVEN** existem 3 hábitos e 1 está concluído
- **WHEN** o usuário visualiza a tela principal
- **THEN** exibe "1 de 3 hábitos concluídos hoje"
