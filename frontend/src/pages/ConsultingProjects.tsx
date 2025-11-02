import { useState, useEffect } from 'react'
import './ConsultingProjects.css'

interface Project {
  id: number
  title: string
  client: string
  description: string
  technologies: string[]
  duration: string
  team_size: number
  status: string
  results: string[]
}

const ConsultingProjects = () => {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchProjects()
  }, [filter])

  const fetchProjects = async () => {
    try {
      setLoading(true)
      const statusParam = filter !== 'all' ? `?status=${filter}` : ''
      const response = await fetch(`http://localhost:3001/api/consulting${statusParam}`)
      const data = await response.json()
      
      if (data.success) {
        setProjects(data.data)
      }
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '#10b981'
      case 'in-progress': return '#f59e0b'
      case 'planning': return '#6366f1'
      default: return '#6b7280'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Completado'
      case 'in-progress': return 'En Progreso'
      case 'planning': return 'Planificación'
      default: return status
    }
  }

  return (
    <div className="consulting-page">
      <section className="consulting-header">
        <div className="consulting-container">
          <h1>Proyectos de Consultoría</h1>
          <p>Casos de éxito que demuestran nuestra experiencia y capacidad</p>
        </div>
      </section>

      <section className="projects-filter">
        <div className="consulting-container">
          <div className="filter-buttons">
            <button 
              className={filter === 'all' ? 'active' : ''} 
              onClick={() => setFilter('all')}
            >
              Todos
            </button>
            <button 
              className={filter === 'completed' ? 'active' : ''} 
              onClick={() => setFilter('completed')}
            >
              Completados
            </button>
            <button 
              className={filter === 'in-progress' ? 'active' : ''} 
              onClick={() => setFilter('in-progress')}
            >
              En Progreso
            </button>
            <button 
              className={filter === 'planning' ? 'active' : ''} 
              onClick={() => setFilter('planning')}
            >
              Planificación
            </button>
          </div>
        </div>
      </section>

      <section className="projects-grid-section">
        <div className="consulting-container">
          {loading ? (
            <div className="loading-state">Cargando proyectos...</div>
          ) : (
            <div className="projects-grid">
              {projects.map((project) => (
                <div key={project.id} className="project-card">
                  <div className="project-header">
                    <h3>{project.title}</h3>
                    <span 
                      className="project-status"
                      style={{ backgroundColor: getStatusColor(project.status) }}
                    >
                      {getStatusText(project.status)}
                    </span>
                  </div>
                  
                  <div className="project-client">
                    <strong>Cliente:</strong> {project.client}
                  </div>
                  
                  <p className="project-description">{project.description}</p>
                  
                  <div className="project-details">
                    <div className="detail-item">
                      <span>Duración:</span> {project.duration}
                    </div>
                    <div className="detail-item">
                      <span>Equipo:</span> {project.team_size} personas
                    </div>
                  </div>
                  
                  <div className="project-technologies">
                    <h4>Tecnologías:</h4>
                    <div className="tech-tags">
                      {project.technologies.map((tech, index) => (
                        <span key={index} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="project-results">
                    <h4>Resultados:</h4>
                    <ul>
                      {project.results.map((result, index) => (
                        <li key={index}>{result}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default ConsultingProjects