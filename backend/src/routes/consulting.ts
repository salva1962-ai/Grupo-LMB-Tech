import { Router } from 'express';
import { getConsultingProjects, createConsultingRequest } from '../controllers/consultingController';

const router = Router();

// GET /api/consulting - Obtener proyectos de consultoría
router.get('/', getConsultingProjects);

// POST /api/consulting/request - Crear solicitud de consultoría
router.post('/request', createConsultingRequest);

export default router;