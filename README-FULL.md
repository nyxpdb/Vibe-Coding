# MedEase - Sistema de Agendamento de Consultas Médicas

Este projeto consiste em um sistema completo para agendamento de consultas médicas, com frontend em React e backend em Node.js.

## Estrutura do Projeto

- `medease-ui/` - Frontend em React com Vite e TypeScript
- `medease-ui/backend/` - Backend em Node.js com Express

## Requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn

## Instalação e Execução

### Backend

1. Navegue até a pasta do backend:
```
cd backend
```

2. Instale as dependências:
```
npm install
```

3. Inicie o servidor mock (sem necessidade de banco de dados):
```
npm run dev:mock
```

O servidor estará disponível em http://localhost:5000

### Frontend

1. Em outro terminal, na pasta raiz do projeto, instale as dependências:
```
npm install
```

2. Inicie o servidor de desenvolvimento:
```
npm run dev
```

O frontend estará disponível em http://localhost:5173

## Funcionalidades

### Backend

- API RESTful para gerenciamento de agendamentos
- Endpoints para médicos e especialidades
- Verificação de disponibilidade de horários

### Frontend

- Interface moderna e responsiva
- Fluxo de agendamento de consultas em etapas
- Seleção de especialidade, médico, data e horário
- Confirmação de agendamento

## Tecnologias Utilizadas

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- Shadcn UI

### Backend
- Node.js
- Express
- RESTful API

## Próximos Passos

- Implementar autenticação de usuários
- Adicionar painel administrativo
- Integrar com banco de dados MongoDB
- Implementar notificações por email