import { Request, Response } from 'express';

// Datos simulados de servicios
const services = [
  {
    id: 1,
    title: 'Consultoría en Transformación Digital',
    description: 'Ayudamos a las empresas a modernizar sus procesos y tecnologías para el mundo digital.',
    features: [
      'Análisis de procesos actuales',
      'Diseño de arquitectura tecnológica',
      'Plan de migración personalizado',
      'Capacitación del equipo'
    ],
    price: 'Desde $5,000',
    duration: '3-6 meses',
    category: 'transformation'
  },
  {
    id: 2,
    title: 'Desarrollo de Software Personalizado',
    description: 'Creamos soluciones de software a medida para las necesidades específicas de tu negocio.',
    features: [
      'Análisis de requerimientos',
      'Desarrollo ágil',
      'Testing y QA',
      'Soporte post-lanzamiento'
    ],
    price: 'Desde $10,000',
    duration: '4-8 meses',
    category: 'development'
  },
  {
    id: 3,
    title: 'Auditoría de Seguridad IT',
    description: 'Evaluamos y fortalecemos la seguridad de tu infraestructura tecnológica.',
    features: [
      'Evaluación de vulnerabilidades',
      'Análisis de riesgos',
      'Plan de mejoras',
      'Implementación de medidas'
    ],
    price: 'Desde $3,000',
    duration: '1-2 meses',
    category: 'security'
  }
];

export const getServices = async (req: Request, res: Response) => {
  try {
    const { category } = req.query;
    
    let filteredServices = services;
    if (category) {
      filteredServices = services.filter(service => service.category === category);
    }
    
    res.status(200).json({
      success: true,
      data: filteredServices,
      total: filteredServices.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener los servicios',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

export const getServiceById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const service = services.find(s => s.id === parseInt(id));
    
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Servicio no encontrado'
      });
    }
    
    res.status(200).json({
      success: true,
      data: service
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener el servicio',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

export const createServiceInquiry = async (req: Request, res: Response) => {
  try {
    const { name, email, phone, serviceId, message, company } = req.body;
    
    // Validaciones básicas
    if (!name || !email || !serviceId || !message) {
      return res.status(400).json({
        success: false,
        message: 'Faltan campos obligatorios'
      });
    }
    
    // Verificar que el servicio existe
    const service = services.find(s => s.id === parseInt(serviceId));
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Servicio no encontrado'
      });
    }
    
    // Simular creación de consulta
    const inquiry = {
      id: Date.now(),
      name,
      email,
      phone,
      company,
      serviceId: parseInt(serviceId),
      serviceName: service.title,
      message,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    // En una aplicación real, aquí se guardaría en la base de datos
    console.log('Nueva consulta de servicio:', inquiry);
    
    res.status(201).json({
      success: true,
      message: 'Consulta enviada exitosamente',
      data: inquiry
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al procesar la consulta',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};