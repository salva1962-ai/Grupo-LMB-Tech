import { Router } from 'express';
import { sendContactMessage, getContactMessages } from '../controllers/contactController';

const router = Router();

// POST /api/contact - Enviar mensaje de contacto
router.post('/', sendContactMessage);

// GET /api/contact - Obtener mensajes de contacto (admin)
router.get('/', getContactMessages);

export default router;