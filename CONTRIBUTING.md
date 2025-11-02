# Contribuir a ConsulTech Pro

¡Gracias por tu interés en contribuir a ConsulTech Pro! Este documento proporciona las pautas para contribuir al proyecto.

## 🚀 Cómo Contribuir

### 1. Fork del Proyecto
- Haz fork del repositorio en GitHub
- Clona tu fork localmente:
```bash
git clone https://github.com/tu-usuario/Grupo-LMB-Tech.git
```

### 2. Configurar el Entorno de Desarrollo
```bash
cd Grupo-LMB-Tech
npm run setup
```

### 3. Crear una Rama
```bash
git checkout -b feature/nueva-funcionalidad
# o
git checkout -b fix/correccion-bug
```

### 4. Realizar Cambios
- Sigue las convenciones de código del proyecto
- Escribe tests para nuevas funcionalidades
- Asegúrate de que los tests existentes pasen
- Actualiza la documentación si es necesario

### 5. Commit de Cambios
Usa mensajes de commit descriptivos:
```bash
git commit -m "feat: agregar autenticación de usuarios"
git commit -m "fix: corregir error en validación de formularios"
git commit -m "docs: actualizar README con nuevas instrucciones"
```

### 6. Push y Pull Request
```bash
git push origin feature/nueva-funcionalidad
```
Luego crea un Pull Request en GitHub con:
- Descripción clara de los cambios
- Referencias a issues relacionados
- Capturas de pantalla si hay cambios visuales

## 📝 Estándares de Código

### Frontend (React + TypeScript)
- Usa TypeScript para tipado estático
- Componentes funcionales con hooks
- Nombres de archivos en PascalCase para componentes
- CSS modules o archivos CSS separados
- Props interfaces bien definidas

### Backend (Node.js + Express)
- TypeScript en todo el código
- Estructura MVC (Models, Views, Controllers)
- Validación de datos en endpoints
- Manejo adecuado de errores
- Logging apropiado

### Estilos CSS
- Variables CSS para colores y espaciado
- Diseño mobile-first responsive
- Clases con nombres descriptivos
- Consistent spacing y typography

## 🧪 Testing

### Ejecutar Tests
```bash
# Frontend
cd frontend && npm test

# Backend  
cd backend && npm test

# Ambos
npm run test
```

### Escribir Tests
- Tests unitarios para funciones puras
- Tests de integración para APIs
- Tests de componentes para React
- Coverage mínimo del 70%

## 🐛 Reportar Bugs

Cuando reportes un bug, incluye:
- Descripción clara del problema
- Pasos para reproducir
- Comportamiento esperado vs actual
- Capturas de pantalla si aplica
- Información del entorno (OS, Node version, etc.)

## 💡 Sugerir Funcionalidades

Para nuevas funcionalidades:
- Describe el problema que resuelve
- Propón una solución
- Considera el impacto en la UX
- Evalúa la complejidad técnica

## 📋 Checklist para Pull Requests

Antes de enviar un PR, verifica:
- [ ] El código compila sin errores
- [ ] Los tests pasan
- [ ] La documentación está actualizada
- [ ] Los cambios siguen las convenciones del proyecto
- [ ] Se agregaron tests para nuevas funcionalidades
- [ ] El PR tiene una descripción clara

## 🎯 Tipos de Contribuciones Buscadas

- **Funcionalidades**: Autenticación, base de datos, panel admin
- **Mejoras UX/UI**: Animaciones, accesibilidad, responsive design
- **Performance**: Optimizaciones, lazy loading, caching
- **Testing**: Más cobertura, tests E2E
- **Documentación**: Tutoriales, ejemplos, guías
- **DevOps**: CI/CD, Docker, deployment

## 📞 Contacto

¿Preguntas? Contacta al equipo:
- GitHub Issues para bugs y funcionalidades
- Email: dev@consultechpro.com
- Discord: [Enlace al servidor]

¡Esperamos tus contribuciones! 🚀