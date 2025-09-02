import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import Doctor from '../models/Doctor.js';
import Specialty from '../models/Specialty.js';

dotenv.config();

// Dados iniciais para especialidades
const specialties = [
  { name: "Cardiologia", value: "cardiologia", description: "Tratamento de doenças do coração" },
  { name: "Oftalmologia", value: "oftalmologia", description: "Tratamento de doenças dos olhos" },
  { name: "Ortopedia", value: "ortopedia", description: "Tratamento de problemas musculoesqueléticos" },
  { name: "Clínica Geral", value: "clinica-geral", description: "Atendimento médico geral" },
  { name: "Neurologia", value: "neurologia", description: "Tratamento de doenças do sistema nervoso" },
  { name: "Pediatria", value: "pediatria", description: "Cuidados médicos para crianças" }
];

// Dados iniciais para médicos
const doctors = [
  { name: "Dra. Ana Silva", specialty: "cardiologia", price: "R$ 350,00", image: "doctor-1.jpg", description: "Especialista em cardiologia com mais de 10 anos de experiência" },
  { name: "Dr. Pedro Costa", specialty: "oftalmologia", price: "R$ 280,00", image: "doctor-2.jpg", description: "Oftalmologista especializado em cirurgias a laser" },
  { name: "Dr. Carlos Oliveira", specialty: "ortopedia", price: "R$ 320,00", image: "doctor-3.jpg", description: "Ortopedista especializado em medicina esportiva" },
  { name: "Dr. João Santos", specialty: "clinica-geral", price: "R$ 250,00", image: "doctor-1.jpg", description: "Clínico geral com ampla experiência em medicina preventiva" },
  { name: "Dra. Maria Santos", specialty: "neurologia", price: "R$ 400,00", image: "doctor-2.jpg", description: "Neurologista especializada em doenças neurodegenerativas" },
  { name: "Dra. Laura Lima", specialty: "pediatria", price: "R$ 280,00", image: "doctor-3.jpg", description: "Pediatra com foco em desenvolvimento infantil" }
];

// Função para popular o banco de dados
export const seedDatabase = async () => {
  try {
    // Conectar ao MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/medease');
    console.log('Conectado ao MongoDB para seed');

    // Limpar dados existentes
    await Specialty.deleteMany({});
    await Doctor.deleteMany({});
    console.log('Dados existentes removidos');

    // Inserir novos dados
    await Specialty.insertMany(specialties);
    await Doctor.insertMany(doctors);
    console.log('Dados iniciais inseridos com sucesso');

    // Desconectar
    await mongoose.disconnect();
    console.log('Desconectado do MongoDB');

  } catch (error) {
    console.error('Erro ao popular o banco de dados:', error);
  }
};

// Executar o seed se este arquivo for chamado diretamente
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  seedDatabase().then(() => {
    console.log('Processo de seed concluído');
    process.exit(0);
  });
}