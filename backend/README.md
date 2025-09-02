# MedEase Backend

Backend para o sistema MedEase de agendamento de consultas médicas.

## Tecnologias Utilizadas

- Node.js
- Express
- MongoDB
- Mongoose

## Instalação

1. Instale as dependências:
```
npm install
```

2. Configure o arquivo `.env` com suas variáveis de ambiente:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/medease
NODE_ENV=development
```

3. Inicie o servidor:
```
npm run dev
```

## Populando o Banco de Dados

Para popular o banco de dados com dados iniciais:
```
npm run seed
```

## Endpoints da API

### Agendamentos
- `GET /api/appointments` - Listar todos os agendamentos
- `GET /api/appointments/:id` - Obter um agendamento específico
- `POST /api/appointments` - Criar um novo agendamento
- `PUT /api/appointments/:id` - Atualizar um agendamento
- `PATCH /api/appointments/:id/cancel` - Cancelar um agendamento
- `GET /api/appointments/availability` - Verificar disponibilidade de horários

### Médicos
- `GET /api/doctors` - Listar todos os médicos
- `GET /api/doctors/:id` - Obter um médico específico
- `GET /api/doctors/specialty/:specialty` - Listar médicos por especialidade
- `POST /api/doctors` - Adicionar um novo médico

### Especialidades
- `GET /api/specialties` - Listar todas as especialidades
- `GET /api/specialties/:id` - Obter uma especialidade específica
- `POST /api/specialties` - Adicionar uma nova especialidade