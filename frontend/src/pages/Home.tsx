import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  const services = [
    {
      title: 'Transformación Digital',
      description: 'Moderniza tus procesos y tecnologías para el mundo digital.',
      icon: '🚀',
      features: ['Análisis de procesos', 'Arquitectura tecnológica', 'Plan de migración']
    },
    {
      title: 'Desarrollo de Software',
      description: 'Soluciones de software personalizadas para tu negocio.',
      icon: '💻',
      features: ['Desarrollo ágil', 'Testing y QA', 'Soporte continuo']
    },
    {
      title: 'Auditoría de Seguridad',
      description: 'Protege tu infraestructura con nuestros expertos en seguridad.',
      icon: '🔒',
      features: ['Análisis de vulnerabilidades', 'Plan de mejoras', 'Implementación']
    }
  ]

  const stats = [
    { number: '100+', label: 'Proyectos Completados' },
    { number: '50+', label: 'Clientes Satisfechos' },
    { number: '5+', label: 'Años de Experiencia' },
    { number: '24/7', label: 'Soporte Disponible' }
  ]

  const testimonials = [
    {
      name: 'María González',
      position: 'CTO, TechCorp',
      content: 'ConsulTech Pro transformó completamente nuestra infraestructura. Excelente trabajo y gran profesionalismo.',
      rating: 5
    },
    {
      name: 'Carlos Rodríguez',
      position: 'Director IT, InnovateMX',
      content: 'La mejor decisión que tomamos fue trabajar con ConsulTech Pro. Su expertise es incomparable.',
      rating: 5
    }
  ]

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Transforma tu negocio con 
              <span className="hero-accent"> tecnología de vanguardia</span>
            </h1>
            <p className="hero-description">
              Somos expertos en consultoría tecnológica, ofrecemos soluciones innovadoras 
              para impulsar el crecimiento y la eficiencia de tu empresa en la era digital.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn-primary">
                Solicitar Consulta Gratuita
              </Link>
              <Link to="/services" className="btn-secondary">
                Ver Nuestros Servicios
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-graphic">
              <div className="floating-card">
                <span className="card-icon">📊</span>
                <span className="card-text">Analytics</span>
              </div>
              <div className="floating-card">
                <span className="card-icon">☁️</span>
                <span className="card-text">Cloud</span>
              </div>
              <div className="floating-card">
                <span className="card-icon">🔐</span>
                <span className="card-text">Security</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stats-container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-preview">
        <div className="services-container">
          <div className="section-header">
            <h2 className="section-title">Nuestros Servicios</h2>
            <p className="section-description">
              Ofrecemos soluciones tecnológicas integrales para transformar tu negocio
            </p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex}>{feature}</li>
                  ))}
                </ul>
                <Link to="/services" className="service-link">
                  Saber más →
                </Link>
              </div>
            ))}
          </div>
          <div className="services-cta">
            <Link to="/services" className="btn-primary">
              Ver Todos los Servicios
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="why-container">
          <div className="why-content">
            <h2 className="section-title">¿Por qué elegir ConsulTech Pro?</h2>
            <div className="why-grid">
              <div className="why-item">
                <div className="why-icon">🎯</div>
                <h3>Experiencia Comprobada</h3>
                <p>Más de 5 años transformando empresas con tecnología de punta</p>
              </div>
              <div className="why-item">
                <div className="why-icon">⚡</div>
                <h3>Soluciones Ágiles</h3>
                <p>Implementamos metodologías ágiles para entregas rápidas y eficientes</p>
              </div>
              <div className="why-item">
                <div className="why-icon">🔧</div>
                <h3>Soporte 24/7</h3>
                <p>Nuestro equipo está disponible cuando más nos necesites</p>
              </div>
              <div className="why-item">
                <div className="why-icon">💡</div>
                <h3>Innovación Constante</h3>
                <p>Siempre actualizados con las últimas tendencias tecnológicas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="testimonials-container">
          <div className="section-header">
            <h2 className="section-title">Lo que dicen nuestros clientes</h2>
            <p className="section-description">
              La satisfacción de nuestros clientes es nuestra mayor recompensa
            </p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-content">
                  <div className="testimonial-rating">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <span key={i} className="star">⭐</span>
                    ))}
                  </div>
                  <p className="testimonial-text">"{testimonial.content}"</p>
                </div>
                <div className="testimonial-author">
                  <div className="author-info">
                    <div className="author-name">{testimonial.name}</div>
                    <div className="author-position">{testimonial.position}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-container">
          <div className="cta-content">
            <h2 className="cta-title">¿Listo para transformar tu negocio?</h2>
            <p className="cta-description">
              Agenda una consulta gratuita con nuestros expertos y descubre cómo 
              podemos ayudarte a alcanzar tus objetivos tecnológicos.
            </p>
            <div className="cta-actions">
              <Link to="/contact" className="btn-primary btn-large">
                Solicitar Consulta Gratuita
              </Link>
              <Link to="/consulting" className="btn-secondary">
                Ver Casos de Éxito
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home