# Hábitos com OpenSpec

Aplicativo de controle de hábitos em React Native com Expo, construído com **Spec-Driven Development**: cada funcionalidade nasceu de uma proposta, uma especificação e uma lista de tarefas escritas com o [OpenSpec](https://github.com/Fission-AI/OpenSpec) antes do código. Protótipo acadêmico.

<p>
  <img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native">
  <img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
</p>

## Telas

<p>
  <img src="docs/screenshots/01-tela-principal-vazia.png" width="200" alt="Tela principal vazia">
  <img src="docs/screenshots/02-tela-adicionar-habito.png" width="200" alt="Adicionar hábito">
  <img src="docs/screenshots/03-tela-principal-com-habitos.png" width="200" alt="Lista de hábitos">
  <img src="docs/screenshots/04-habito-concluido.png" width="200" alt="Hábito concluído">
</p>

## Funcionalidades

- Lista de hábitos, com estado de lista vazia
- Cadastro de hábito com validação do nome
- Marcar e desmarcar a conclusão do dia
- Progresso diário e reinício automático quando o dia muda
- Dados guardados no próprio aparelho com AsyncStorage, sem servidor

## O fluxo de especificação

A pasta `openspec/` guarda o histórico de como o app foi construído:

```
openspec/
├── config.yaml         Contexto do projeto e regras para as propostas
├── specs/              Especificação atual de cada capacidade
│   ├── add-habit/
│   ├── daily-tracking/
│   └── habit-list/
└── changes/archive/    Mudanças já concluídas
```

Cada mudança arquivada tem quatro arquivos: `proposal.md` (por que e o que muda, com o que fica fora do escopo), `design.md` (decisões técnicas), `specs/` (requisitos e cenários) e `tasks.md` (passos de implementação). As quatro mudanças do projeto foram: listar hábitos, adicionar hábito, marcar conclusão diária e a correção da validação do nome.

## Código

```
App.tsx            Navegação entre as duas telas
src/screens/       HomeScreen e AddHabitScreen
src/services/      Leitura e gravação no AsyncStorage
src/types/         Tipo do hábito
src/navigation/    Tipos das rotas
```

## Como rodar

Pré-requisitos: Node.js e o app Expo Go ou um emulador.

```bash
git clone https://github.com/Juan-Souzaa/openspec-sdd.git
cd openspec-sdd
npm install
npx expo start
```
