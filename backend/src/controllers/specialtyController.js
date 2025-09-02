import Specialty from '../models/Specialty.js';

// Obter todas as especialidades
export const getSpecialties = async (req, res) => {
  try {
    const specialties = await Specialty.find();
    res.status(200).json(specialties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obter uma especialidade específica
export const getSpecialty = async (req, res) => {
  try {
    const specialty = await Specialty.findById(req.params.id);
    if (!specialty) {
      return res.status(404).json({ message: 'Especialidade não encontrada' });
    }
    res.status(200).json(specialty);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Criar uma nova especialidade
export const createSpecialty = async (req, res) => {
  try {
    const newSpecialty = new Specialty(req.body);
    const savedSpecialty = await newSpecialty.save();
    res.status(201).json(savedSpecialty);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};