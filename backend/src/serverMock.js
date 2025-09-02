import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';

// Configuração
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));
app.use(express.json());
app.use(morgan('dev'));

// Dados mockados
const specialties = [
  { id: "1", name: "Cardiologia", value: "cardiologia", description: "Tratamento de doenças do coração" },
  { id: "2", name: "Oftalmologia", value: "oftalmologia", description: "Tratamento de doenças dos olhos" },
  { id: "3", name: "Ortopedia", value: "ortopedia", description: "Tratamento de problemas musculoesqueléticos" },
  { id: "4", name: "Clínica Geral", value: "clinica-geral", description: "Atendimento médico geral" },
  { id: "5", name: "Neurologia", value: "neurologia", description: "Tratamento de doenças do sistema nervoso" },
  { id: "6", name: "Pediatria", value: "pediatria", description: "Cuidados médicos para crianças" }
];

const doctors = [
  { id: "1", name: "Dra. Ana Silva", specialty: "cardiologia", price: "R$ 350,00", image: "doctor-1.jpg", description: "Especialista em cardiologia com mais de 10 anos de experiência" },
  { id: "2", name: "Dr. Pedro Costa", specialty: "oftalmologia", price: "R$ 280,00", image: "doctor-2.jpg", description: "Oftalmologista especializado em cirurgias a laser" },
  { id: "3", name: "Dr. Carlos Oliveira", specialty: "ortopedia", price: "R$ 320,00", image: "doctor-3.jpg", description: "Ortopedista especializado em medicina esportiva" },
  { id: "4", name: "Dr. João Santos", specialty: "clinica-geral", price: "R$ 250,00", image: "doctor-1.jpg", description: "Clínico geral com ampla experiência em medicina preventiva" },
  { id: "5", name: "Dra. Maria Santos", specialty: "neurologia", price: "R$ 400,00", image: "doctor-2.jpg", description: "Neurologista especializada em doenças neurodegenerativas" },
  { id: "6", name: "Dra. Laura Lima", specialty: "pediatria", price: "R$ 280,00", image: "doctor-3.jpg", description: "Pediatra com foco em desenvolvimento infantil" }
];

let appointments = [];

// Rotas para especialidades
app.get('/api/specialties', (req, res) => {
  res.json(specialties);
});

app.get('/api/specialties/:id', (req, res) => {
  const specialty = specialties.find(s => s.id === req.params.id);
  if (!specialty) {
    return res.status(404).json({ message: 'Especialidade não encontrada' });
  }
  res.json(specialty);
});

// Rotas para médicos
app.get('/api/doctors', (req, res) => {
  res.json(doctors);
});

app.get('/api/doctors/:id', (req, res) => {
  const doctor = doctors.find(d => d.id === req.params.id);
  if (!doctor) {
    return res.status(404).json({ message: 'Médico não encontrado' });
  }
  res.json(doctor);
});

app.get('/api/doctors/specialty/:specialty', (req, res) => {
  const filteredDoctors = doctors.filter(d => d.specialty === req.params.specialty);
  res.json(filteredDoctors);
});

// Rotas para agendamentos
app.get('/api/appointments', (req, res) => {
  res.json(appointments);
});

app.get('/api/appointments/:id', (req, res) => {
  const appointment = appointments.find(a => a.id === req.params.id);
  if (!appointment) {
    return res.status(404).json({ message: 'Agendamento não encontrado' });
  }
  res.json(appointment);
});

app.post('/api/appointments', (req, res) => {
  const newAppointment = {
    id: Date.now().toString(),
    ...req.body,
    status: 'pendente',
    createdAt: new Date().toISOString()
  };
  appointments.push(newAppointment);
  res.status(201).json(newAppointment);
});

app.put('/api/appointments/:id', (req, res) => {
  const index = appointments.findIndex(a => a.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Agendamento não encontrado' });
  }
  appointments[index] = { ...appointments[index], ...req.body };
  res.json(appointments[index]);
});

app.patch('/api/appointments/:id/cancel', (req, res) => {
  const index = appointments.findIndex(a => a.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Agendamento não encontrado' });
  }
  appointments[index].status = 'cancelado';
  res.json(appointments[index]);
});

app.get('/api/appointments/availability', (req, res) => {
  const { date, specialty } = req.query;
  
  if (!date || !specialty) {
    return res.status(400).json({ message: 'Data e especialidade são obrigatórios' });
  }
  
  // Buscar agendamentos existentes para a data e especialidade
  const existingAppointments = appointments.filter(
    app => app.date === date && app.specialty === specialty && app.status !== 'cancelado'
  );
  
  // Extrair horários já agendados
  const bookedTimes = existingAppointments.map(app => app.time);
  
  // Lista de todos os horários disponíveis
  const allTimeSlots = [
    "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30"
  ];
  
  // Filtrar horários disponíveis
  const availableTimeSlots = allTimeSlots.filter(time => !bookedTimes.includes(time));
  
  res.status(200).json({ availableTimeSlots });
});

// Rota padrão
app.get('/', (req, res) => {
  res.json({ message: 'API MedEase funcionando!' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

export default app;