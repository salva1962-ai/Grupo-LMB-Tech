import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    services: [
      { name: 'Transformación Digital', href: '/services#digital-transformation' },
      { name: 'Desarrollo de Software', href: '/services#software-development' },
      { name: 'Auditoría de Seguridad', href: '/services#security-audit' },
      { name: 'Consultoría Cloud', href: '/services#cloud-consulting' },
    ],
    company: [
      { name: 'Sobre Nosotros', href: '/about' },
      { name: 'Nuestro Equipo', href: '/about#team' },
      { name: 'Casos de Éxito', href: '/consulting' },
      { name: 'Blog', href: '/blog' },
    ],
    support: [
      { name: 'Contacto', href: '/contact' },
      { name: 'Soporte', href: '/support' },
      { name: 'FAQ', href: '/faq' },
      { name: 'Documentación', href: '/docs' },
    ],
  }

  const socialLinks = [
    { name: 'LinkedIn', href: '#', icon: '💼' },
    { name: 'Twitter', href: '#', icon: '🐦' },
    { name: 'Github', href: '#', icon: '🐙' },
    { name: 'Email', href: 'mailto:contact@consultechpro.com', icon: '📧' },
  ]

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-content">
          {/* Company Info */}
          <div className="footer-section footer-brand">
            <div className="footer-logo">
              <Link to="/" className="footer-logo-link">
                <span className="footer-logo-text">ConsulTech</span>
                <span className="footer-logo-accent">Pro</span>
              </Link>
            </div>
            <p className="footer-description">
              Transformamos empresas a través de soluciones tecnológicas innovadoras 
              y consultoría especializada. Tu socio estratégico en la era digital.
            </p>
            <div className="social-links">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="social-link"
                  aria-label={link.name}
                  target={link.href.startsWith('http') ? '_blank' : '_self'}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : ''}
                >
                  <span className="social-icon">{link.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Services Links */}
          <div className="footer-section">
            <h3 className="footer-title">Servicios</h3>
            <ul className="footer-links">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="footer-link">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="footer-section">
            <h3 className="footer-title">Empresa</h3>
            <ul className="footer-links">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="footer-link">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div className="footer-section">
            <h3 className="footer-title">Soporte</h3>
            <ul className="footer-links">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="footer-link">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h3 className="footer-title">Contacto</h3>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <span>Ciudad de México, México</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <span>+52 55 1234 5678</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <span>contact@consultechpro.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} ConsulTech Pro. Todos los derechos reservados.
            </p>
            <div className="footer-bottom-links">
              <Link to="/privacy" className="footer-bottom-link">
                Política de Privacidad
              </Link>
              <Link to="/terms" className="footer-bottom-link">
                Términos de Servicio
              </Link>
              <Link to="/cookies" className="footer-bottom-link">
                Política de Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer