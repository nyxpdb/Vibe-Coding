import express from 'express';
import * as doctorController from '../controllers/doctorController.js';

const router = express.Router();

// Rotas para médicos
router.get('/', doctorController.getDoctors);
router.get('/specialty/:specialty', doctorController.getDoctorsBySpecialty);
router.get('/:id', doctorController.getDoctor);
router.post('/', doctorController.createDoctor);

export default router;