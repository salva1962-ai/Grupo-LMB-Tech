import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Services.css'

interface Service {
  id: number
  title: string
  description: string
  features: string[]
  price: string
  duration: string
  category: string
}

const Services = () => {
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const categories = [
    { id: 'all', name: 'Todos los Servicios' },
    { id: 'transformation', name: 'Transformación Digital' },
    { id: 'development', name: 'Desarrollo' },
    { id: 'security', name: 'Seguridad' }
  ]

  useEffect(() => {
    fetchServices()
  }, [selectedCategory])

  const fetchServices = async () => {
    try {
      setLoading(true)
      const categoryParam = selectedCategory !== 'all' ? `?category=${selectedCategory}` : ''
      const response = await fetch(`http://localhost:3001/api/services${categoryParam}`)
      const data = await response.json()
      
      if (data.success) {
        setServices(data.data)
      }
    } catch (error) {
      console.error('Error fetching services:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
  }

  return (
    <div className="services-page">
      {/* Header Section */}
      <section className="services-header">
        <div className="services-header-container">
          <h1 className="services-title">Nuestros Servicios</h1>
          <p className="services-subtitle">
            Soluciones tecnológicas integrales para impulsar tu negocio hacia el futuro
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="services-filter">
        <div className="filter-container">
          <div className="filter-tabs">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`filter-tab ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => handleCategoryChange(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-grid-section">
        <div className="services-container">
          {loading ? (
            <div className="loading-state">
              <div className="loading-spinner"></div>
              <p>Cargando servicios...</p>
            </div>
          ) : (
            <div className="services-grid">
              {services.map((service) => (
                <div key={service.id} className="service-card">
                  <div className="service-card-header">
                    <h3 className="service-card-title">{service.title}</h3>
                    <div className="service-price">{service.price}</div>
                  </div>
                  
                  <div className="service-card-body">
                    <p className="service-card-description">{service.description}</p>
                    
                    <div className="service-features">
                      <h4>Incluye:</h4>
                      <ul>
                        {service.features.map((feature, index) => (
                          <li key={index}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="service-duration">
                      <span className="duration-label">Duración:</span>
                      <span className="duration-value">{service.duration}</span>
                    </div>
                  </div>
                  
                  <div className="service-card-footer">
                    <Link to={`/contact?service=${service.id}`} className="btn-primary">
                      Solicitar Información
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {!loading && services.length === 0 && (
            <div className="empty-state">
              <p>No se encontraron servicios para esta categoría.</p>
            </div>
          )}
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="process-container">
          <h2 className="section-title">Nuestro Proceso</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Análisis</h3>
              <p>Evaluamos tus necesidades y objetivos específicos</p>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Estrategia</h3>
              <p>Desarrollamos un plan personalizado para tu empresa</p>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Implementación</h3>
              <p>Ejecutamos la solución con metodologías ágiles</p>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Soporte</h3>
              <p>Brindamos soporte continuo y optimización</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta">
        <div className="cta-container">
          <h2>¿No encuentras lo que buscas?</h2>
          <p>Ofrecemos soluciones personalizadas para cada negocio. Contáctanos para una consulta gratuita.</p>
          <Link to="/contact" className="btn-primary btn-large">
            Consulta Personalizada
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Services