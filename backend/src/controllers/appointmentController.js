import Appointment from '../models/Appointment.js';

// Obter todos os agendamentos
export const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ date: 1, time: 1 });
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obter um agendamento específico
export const getAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Agendamento não encontrado' });
    }
    res.status(200).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Criar um novo agendamento
export const createAppointment = async (req, res) => {
  try {
    const newAppointment = new Appointment(req.body);
    const savedAppointment = await newAppointment.save();
    res.status(201).json(savedAppointment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Atualizar um agendamento
export const updateAppointment = async (req, res) => {
  try {
    const updatedAppointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedAppointment) {
      return res.status(404).json({ message: 'Agendamento não encontrado' });
    }
    res.status(200).json(updatedAppointment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Cancelar um agendamento
export const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelado' },
      { new: true }
    );
    if (!appointment) {
      return res.status(404).json({ message: 'Agendamento não encontrado' });
    }
    res.status(200).json(appointment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Verificar disponibilidade de horários
export const checkAvailability = async (req, res) => {
  try {
    const { date, specialty } = req.query;
    
    if (!date || !specialty) {
      return res.status(400).json({ message: 'Data e especialidade são obrigatórios' });
    }
    
    // Buscar agendamentos existentes para a data e especialidade
    const existingAppointments = await Appointment.find({
      date: new Date(date),
      specialty,
      status: { $ne: 'cancelado' }
    });
    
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
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};