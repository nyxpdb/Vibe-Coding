import express from 'express';
import * as appointmentController from '../controllers/appointmentController.js';

const router = express.Router();

// Rotas para agendamentos
router.get('/', appointmentController.getAppointments);
router.get('/availability', appointmentController.checkAvailability);
router.get('/:id', appointmentController.getAppointment);
router.post('/', appointmentController.createAppointment);
router.put('/:id', appointmentController.updateAppointment);
router.patch('/:id/cancel', appointmentController.cancelAppointment);

export default router;