// API service para integração com o backend

const API_URL = 'http://localhost:5000/api';

// Serviço para agendamentos
export const appointmentService = {
  // Obter todos os agendamentos
  getAll: async () => {
    const response = await fetch(`${API_URL}/appointments`);
    return response.json();
  },
  
  // Obter um agendamento específico
  getById: async (id: string) => {
    const response = await fetch(`${API_URL}/appointments/${id}`);
    return response.json();
  },
  
  // Criar um novo agendamento
  create: async (appointmentData: any) => {
    const response = await fetch(`${API_URL}/appointments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(appointmentData),
    });
    return response.json();
  },
  
  // Verificar disponibilidade de horários
  checkAvailability: async (date: string, specialty: string) => {
    const response = await fetch(`${API_URL}/appointments/availability?date=${date}&specialty=${specialty}`);
    return response.json();
  },
  
  // Cancelar um agendamento
  cancel: async (id: string) => {
    const response = await fetch(`${API_URL}/appointments/${id}/cancel`, {
      method: 'PATCH',
    });
    return response.json();
  },
};

// Serviço para médicos
export const doctorService = {
  // Obter todos os médicos
  getAll: async () => {
    const response = await fetch(`${API_URL}/doctors`);
    return response.json();
  },
  
  // Obter médicos por especialidade
  getBySpecialty: async (specialty: string) => {
    const response = await fetch(`${API_URL}/doctors/specialty/${specialty}`);
    return response.json();
  },
};

// Serviço para especialidades
export const specialtyService = {
  // Obter todas as especialidades
  getAll: async () => {
    const response = await fetch(`${API_URL}/specialties`);
    return response.json();
  },
};