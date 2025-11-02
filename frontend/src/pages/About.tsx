import './About.css'

const About = () => {
  const team = [
    {
      name: 'Ana García',
      role: 'CEO & Fundadora',
      experience: '15+ años en consultoría tecnológica',
      image: '👩‍💼'
    },
    {
      name: 'Carlos López',
      role: 'CTO',
      experience: '12+ años en desarrollo y arquitectura',
      image: '👨‍💻'
    },
    {
      name: 'María Rodríguez',
      role: 'Head of Security',
      experience: '10+ años en ciberseguridad',
      image: '👩‍🔬'
    }
  ]

  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-container">
          <h1>Sobre ConsulTech Pro</h1>
          <p className="about-intro">
            Somos una empresa líder en consultoría tecnológica, comprometida con transformar 
            negocios a través de soluciones innovadoras y estratégicas.
          </p>
        </div>
      </section>

      <section className="mission-vision">
        <div className="about-container">
          <div className="mission-vision-grid">
            <div className="mission">
              <h2>Nuestra Misión</h2>
              <p>
                Ayudar a las empresas a alcanzar su máximo potencial mediante la implementación 
                de tecnologías de vanguardia y estrategias digitales personalizadas.
              </p>
            </div>
            <div className="vision">
              <h2>Nuestra Visión</h2>
              <p>
                Ser la empresa de consultoría tecnológica más confiable y reconocida, 
                liderando la transformación digital en América Latina.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="about-container">
          <h2>Nuestro Equipo</h2>
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-member">
                <div className="member-avatar">{member.image}</div>
                <h3>{member.name}</h3>
                <p className="member-role">{member.role}</p>
                <p className="member-experience">{member.experience}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="about-container">
          <h2>Nuestros Valores</h2>
          <div className="values-grid">
            <div className="value">
              <h3>🚀 Innovación</h3>
              <p>Siempre buscamos las mejores y más modernas soluciones</p>
            </div>
            <div className="value">
              <h3>🤝 Confianza</h3>
              <p>Construimos relaciones duraderas basadas en la transparencia</p>
            </div>
            <div className="value">
              <h3>⚡ Excelencia</h3>
              <p>Nos comprometemos con la calidad en cada proyecto</p>
            </div>
            <div className="value">
              <h3>🎯 Resultados</h3>
              <p>Nos enfocamos en entregar valor real y medible</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About