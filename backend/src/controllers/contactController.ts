import { Request, Response } from 'express';

// Simular base de datos de mensajes de contacto
let contactMessages: any[] = [];

export const sendContactMessage = async (req: Request, res: Response) => {
  try {
    const { name, email, phone, subject, message, company, preferred_contact } = req.body;
    
    // Validaciones básicas
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Faltan campos obligatorios: name, email, subject, message'
      });
    }
    
    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Formato de email inválido'
      });
    }
    
    // Crear mensaje de contacto
    const contactMessage = {
      id: Date.now(),
      name,
      email,
      phone,
      company,
      subject,
      message,
      preferred_contact: preferred_contact || 'email',
      status: 'unread',
      priority: determinePriority(subject, message),
      createdAt: new Date().toISOString(),
      ip_address: req.ip,
      user_agent: req.get('User-Agent')
    };
    
    // Guardar en "base de datos" simulada
    contactMessages.push(contactMessage);
    
    // Simular envío de notificaciones
    console.log('📧 Nuevo mensaje de contacto recibido:', {
      from: `${name} <${email}>`,
      subject: subject,
      company: company || 'No especificada',
      priority: contactMessage.priority
    });
    
    // Simular respuesta automática
    console.log(`📤 Respuesta automática enviada a: ${email}`);
    
    res.status(201).json({
      success: true,
      message: 'Mensaje enviado exitosamente',
      data: {
        id: contactMessage.id,
        status: contactMessage.status,
        estimated_response_time: getEstimatedResponseTime(contactMessage.priority),
        reference_number: `CT-${contactMessage.id}`
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al enviar el mensaje',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

export const getContactMessages = async (req: Request, res: Response) => {
  try {
    const { status, priority, limit, offset } = req.query;
    
    let filteredMessages = [...contactMessages];
    
    // Filtrar por estado
    if (status) {
      filteredMessages = filteredMessages.filter(msg => msg.status === status);
    }
    
    // Filtrar por prioridad
    if (priority) {
      filteredMessages = filteredMessages.filter(msg => msg.priority === priority);
    }
    
    // Ordenar por fecha (más recientes primero)
    filteredMessages.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    
    // Paginación
    const offsetNum = parseInt(offset as string) || 0;
    const limitNum = parseInt(limit as string) || 10;
    const paginatedMessages = filteredMessages.slice(offsetNum, offsetNum + limitNum);
    
    // Estadísticas
    const stats = {
      total: contactMessages.length,
      unread: contactMessages.filter(msg => msg.status === 'unread').length,
      high_priority: contactMessages.filter(msg => msg.priority === 'high').length,
      today: contactMessages.filter(msg => {
        const today = new Date().toDateString();
        const msgDate = new Date(msg.createdAt).toDateString();
        return today === msgDate;
      }).length
    };
    
    res.status(200).json({
      success: true,
      data: paginatedMessages,
      pagination: {
        total: filteredMessages.length,
        limit: limitNum,
        offset: offsetNum,
        has_more: offsetNum + limitNum < filteredMessages.length
      },
      stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener los mensajes',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

// Funciones auxiliares
function determinePriority(subject: string, message: string): 'high' | 'medium' | 'low' {
  const urgentKeywords = ['urgente', 'emergency', 'crítico', 'inmediato', 'asap'];
  const highKeywords = ['importante', 'prioritario', 'cuanto antes'];
  
  const text = (subject + ' ' + message).toLowerCase();
  
  if (urgentKeywords.some(keyword => text.includes(keyword))) {
    return 'high';
  }
  
  if (highKeywords.some(keyword => text.includes(keyword))) {
    return 'medium';
  }
  
  return 'low';
}

function getEstimatedResponseTime(priority: string): string {
  switch (priority) {
    case 'high':
      return '2-4 horas';
    case 'medium':
      return '8-12 horas';
    default:
      return '24-48 horas';
  }
}