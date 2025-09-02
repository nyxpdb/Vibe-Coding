import express from 'express';
import * as specialtyController from '../controllers/specialtyController.js';

const router = express.Router();

// Rotas para especialidades
router.get('/', specialtyController.getSpecialties);
router.get('/:id', specialtyController.getSpecialty);
router.post('/', specialtyController.createSpecialty);

export default router;