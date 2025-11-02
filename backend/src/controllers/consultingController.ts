import { Request, Response } from 'express';

// Datos simulados de proyectos de consultoría
const consultingProjects = [
  {
    id: 1,
    title: 'Modernización Sistema Bancario',
    client: 'Banco Nacional',
    description: 'Migración completa de sistema legacy a arquitectura moderna basada en microservicios.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'Kubernetes'],
    duration: '8 meses',
    team_size: 12,
    status: 'completed',
    results: [
      'Reducción del 60% en tiempo de respuesta',
      'Mejora del 85% en disponibilidad del sistema',
      'Implementación de CI/CD completo'
    ]
  },
  {
    id: 2,
    title: 'Plataforma E-commerce Enterprise',
    client: 'RetailCorp',
    description: 'Desarrollo de plataforma de comercio electrónico escalable para múltiples marcas.',
    technologies: ['Vue.js', 'Python', 'MongoDB', 'Redis', 'AWS'],
    duration: '6 meses',
    team_size: 8,
    status: 'in-progress',
    results: [
      'Soporte para 50,000 usuarios concurrentes',
      'Integración con 15 sistemas de pago',
      'Dashboard analítico en tiempo real'
    ]
  },
  {
    id: 3,
    title: 'Sistema de Gestión Hospitalaria',
    client: 'Hospital Central',
    description: 'Implementación de sistema integral para gestión de pacientes, citas y expedientes médicos.',
    technologies: ['Angular', 'Java Spring', 'MySQL', 'Azure', 'HL7 FHIR'],
    duration: '10 meses',
    team_size: 15,
    status: 'planning',
    results: [
      'Digitalización completa de expedientes',
      'Reducción del 40% en tiempos administrativos',
      'Cumplimiento con normativas de salud'
    ]
  }
];

export const getConsultingProjects = async (req: Request, res: Response) => {
  try {
    const { status, limit } = req.query;
    
    let filteredProjects = consultingProjects;
    
    if (status) {
      filteredProjects = consultingProjects.filter(project => project.status === status);
    }
    
    if (limit) {
      const limitNum = parseInt(limit as string);
      filteredProjects = filteredProjects.slice(0, limitNum);
    }
    
    res.status(200).json({
      success: true,
      data: filteredProjects,
      total: filteredProjects.length,
      available_statuses: ['completed', 'in-progress', 'planning']
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener los proyectos de consultoría',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

export const createConsultingRequest = async (req: Request, res: Response) => {
  try {
    const { 
      name, 
      email, 
      phone, 
      company, 
      project_type, 
      budget_range, 
      timeline, 
      description, 
      technologies_interest 
    } = req.body;
    
    // Validaciones básicas
    if (!name || !email || !company || !project_type || !description) {
      return res.status(400).json({
        success: false,
        message: 'Faltan campos obligatorios: name, email, company, project_type, description'
      });
    }
    
    // Simular creación de solicitud
    const consultingRequest = {
      id: Date.now(),
      name,
      email,
      phone,
      company,
      project_type,
      budget_range,
      timeline,
      description,
      technologies_interest: technologies_interest || [],
      status: 'received',
      priority: 'medium',
      createdAt: new Date().toISOString(),
      estimated_response_time: '24-48 horas'
    };
    
    // En una aplicación real, aquí se guardaría en la base de datos
    console.log('Nueva solicitud de consultoría:', consultingRequest);
    
    // Simular notificación por email
    console.log(`📧 Notificación enviada a: ${email}`);
    
    res.status(201).json({
      success: true,
      message: 'Solicitud de consultoría recibida exitosamente',
      data: consultingRequest
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al procesar la solicitud de consultoría',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};