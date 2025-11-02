import { Router } from 'express';
import { getServices, getServiceById, createServiceInquiry } from '../controllers/servicesController';

const router = Router();

// GET /api/services - Obtener todos los servicios
router.get('/', getServices);

// GET /api/services/:id - Obtener un servicio específico
router.get('/:id', getServiceById);

// POST /api/services/inquiry - Crear consulta sobre un servicio
router.post('/inquiry', createServiceInquiry);

export default router;