# ConsulTech Pro

> Plataforma moderna para servicios de consultoría tecnológica

## 🚀 Descripción

ConsulTech Pro es una aplicación web fullstack diseñada para ofrecer servicios de consultoría tecnológica de vanguardia. La plataforma permite mostrar servicios, proyectos de consultoría, información corporativa y gestionar contactos de clientes potenciales.

## 🛠️ Tecnologías

### Frontend
- **React 18** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático para JavaScript
- **Vite** - Herramienta de construcción moderna
- **React Router DOM** - Enrutamiento del lado cliente
- **CSS3** - Estilos modernos con variables CSS
- **Axios** - Cliente HTTP para APIs

### Backend
- **Node.js** - Runtime de JavaScript
- **Express** - Framework web minimalista
- **TypeScript** - Tipado estático
- **Helmet** - Middleware de seguridad
- **CORS** - Configuración de recursos cruzados
- **Morgan** - Logger de peticiones HTTP
- **Dotenv** - Gestión de variables de entorno

### Herramientas de Desarrollo
- **Concurrently** - Ejecutar múltiples comandos en paralelo
- **Nodemon** - Recarga automática en desarrollo
- **ESLint** - Linter para código JavaScript/TypeScript
- **Rimraf** - Utilidad de limpieza multiplataforma

## 📁 Estructura del Proyecto

```
ConsulTech-Pro/
├── frontend/                 # Aplicación React
│   ├── public/              # Archivos estáticos
│   ├── src/
│   │   ├── components/      # Componentes reutilizables
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── *.css
│   │   ├── pages/           # Páginas de la aplicación
│   │   │   ├── Home.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── ConsultingProjects.tsx
│   │   │   └── *.css
│   │   ├── styles/          # Estilos globales
│   │   │   ├── index.css
│   │   │   └── App.css
│   │   ├── App.tsx          # Componente principal
│   │   └── main.tsx         # Punto de entrada
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── backend/                  # API REST con Express
│   ├── src/
│   │   ├── controllers/     # Lógica de negocio
│   │   │   ├── servicesController.ts
│   │   │   ├── consultingController.ts
│   │   │   └── contactController.ts
│   │   ├── routes/          # Definición de rutas
│   │   │   ├── services.ts
│   │   │   ├── consulting.ts
│   │   │   └── contact.ts
│   │   ├── models/          # Modelos de datos (futuro)
│   │   └── index.ts         # Servidor principal
│   ├── .env                 # Variables de entorno
│   ├── .env.example         # Ejemplo de variables
│   ├── package.json
│   └── tsconfig.json
├── .github/
│   └── copilot-instructions.md
├── package.json              # Scripts del proyecto raíz
└── README.md
```

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js >= 18.0.0
- npm >= 9.0.0

### Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd ConsulTech-Pro
   ```

2. **Instalar todas las dependencias**
   ```bash
   npm run setup
   ```

3. **Configurar variables de entorno**
   ```bash
   cd backend
   cp .env.example .env
   # Editar .env con tus configuraciones
   ```

### Desarrollo

**Iniciar ambos servidores (frontend y backend):**
```bash
npm run dev
```

**O iniciar por separado:**

Frontend (puerto 3000):
```bash
cd frontend
npm run dev
```

Backend (puerto 3001):
```bash
cd backend
npm run dev
```

### Producción

**Compilar ambos proyectos:**
```bash
npm run build
```

**Iniciar en modo producción:**
```bash
npm run start:prod
```

## 📋 Scripts Disponibles

### Proyecto Raíz
- `npm run dev` - Iniciar frontend y backend en desarrollo
- `npm run build` - Compilar ambos proyectos
- `npm run setup` - Instalar todas las dependencias
- `npm run clean` - Limpiar node_modules y archivos compilados
- `npm run reset` - Limpiar e instalar dependencias
- `npm run lint` - Ejecutar linter en ambos proyectos
- `npm run test` - Ejecutar tests en ambos proyectos

### Frontend
- `npm run dev` - Servidor de desarrollo (Vite)
- `npm run build` - Compilar para producción
- `npm run preview` - Vista previa de la compilación
- `npm run lint` - Linter ESLint

### Backend
- `npm run dev` - Servidor de desarrollo (Nodemon)
- `npm run build` - Compilar TypeScript
- `npm run start` - Iniciar servidor compilado
- `npm run test` - Ejecutar tests (Jest)

## 🌐 API Endpoints

### Servicios
- `GET /api/services` - Obtener todos los servicios
- `GET /api/services/:id` - Obtener un servicio específico
- `POST /api/services/inquiry` - Crear consulta sobre un servicio

### Consultoría
- `GET /api/consulting` - Obtener proyectos de consultoría
- `POST /api/consulting/request` - Crear solicitud de consultoría

### Contacto
- `POST /api/contact` - Enviar mensaje de contacto
- `GET /api/contact` - Obtener mensajes (admin)

### Estado de la API
- `GET /api/health` - Estado de la API

## 🎨 Características

### Frontend
- ✅ Diseño responsive y moderno
- ✅ Navegación con React Router
- ✅ Componentes reutilizables
- ✅ Formularios interactivos
- ✅ Consumo de API REST
- ✅ Estados de carga y error
- ✅ Animations y transiciones CSS
- ✅ Accesibilidad (a11y)

### Backend
- ✅ API REST con Express
- ✅ Middleware de seguridad (Helmet)
- ✅ Configuración CORS
- ✅ Logging de peticiones
- ✅ Validación de datos
- ✅ Manejo de errores
- ✅ Variables de entorno
- ✅ Estructura escalable

## 🔧 Configuración Avanzada

### Variables de Entorno (Backend)

```env
# Servidor
PORT=3001
NODE_ENV=development

# Frontend
FRONTEND_URL=http://localhost:3000

# Base de datos (futuro)
DATABASE_URL=postgresql://...

# Email (futuro)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
```

### Proxy de Desarrollo

El frontend está configurado para hacer proxy de las peticiones `/api/*` al backend en desarrollo (puerto 3001).

## 🚀 Próximas Funcionalidades

- [ ] Base de datos (PostgreSQL/MongoDB)
- [ ] Autenticación y autorización
- [ ] Panel de administración
- [ ] Sistema de notificaciones por email
- [ ] Integración con servicios de pago
- [ ] Blog/CMS para contenido
- [ ] Dashboard de métricas
- [ ] API de terceros (CRM, Analytics)
- [ ] Tests automatizados
- [ ] Deployment con Docker
- [ ] CI/CD Pipeline

## 🤝 Contribución

1. Fork del proyecto
2. Crear rama de feature (`git checkout -b feature/AmazingFeature`)
3. Commit de cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👥 Equipo

- **Desarrollo Frontend** - React, TypeScript, CSS
- **Desarrollo Backend** - Node.js, Express, API REST
- **Diseño UX/UI** - Experiencia de usuario moderna
- **DevOps** - Configuración y deployment

## 📞 Contacto

- **Website**: [consultechpro.com](https://consultechpro.com)
- **Email**: contact@consultechpro.com
- **LinkedIn**: [ConsulTech Pro](https://linkedin.com/company/consultechpro)

---

⭐ **¡No olvides darle una estrella al proyecto si te ha sido útil!** ⭐