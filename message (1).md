# SPA con JavaScript Vanilla

Una Single Page Application (SPA) completa desarrollada con JavaScript vanilla y Express.js para el backend.

##  Estructura del Proyecto

\`\`\`
proyecto_integrador/
├── server/                    # Backend Express
│   ├── server.js              # Servidor principal (Puerto 3000)
│   ├── routes/                # Rutas de la API
│   │   ├── auth.js            # Autenticación (/api/auth/*)
│   │   ├── users.js           # CRUD usuarios (/api/users/*)
│   │   ├── tasks.js           # CRUD técnicas (/api/tasks/*)
│   │   └── community.js       # Comunidad (/api/community/*)
│   ├── middleware/            # Middlewares
│   │   └── auth.js            # Autenticación JWT
│   └── data/                  # Base de datos simulada
│       └── database.js        # Datos en memoria
├── public/                    # Frontend (archivos estáticos)
│   ├── index.html             # Página principal
│   ├── css/
│   │   └── styles.css         # Estilos globales
│   └── js/
│       ├── app.js             # Aplicación principal
│       ├── utils/             # Utilidades
│       │   ├── api.js         # Cliente HTTP
│       │   ├── auth.js        # Manejo de autenticación
│       │   └── router.js      # Router del cliente
│       └── views/             # Vistas de la SPA
│           ├── login.js       # Vista de login
│           ├── register.js    # Vista de registro
│           ├── dashboard.js   # Dashboard principal
│           ├── learning.js    # Ejercicios de aprendizaje
│           ├── community.js   # Comunidad
│           └── admin.js       # Panel de administración
├── package.json               # Dependencias y scripts
└── README.md                  # Este archivo
\`\`\`

##  Instalación y Ejecución

### 1. Instalar Dependencias

\`\`\`bash
npm install
\`\`\`

### 2. Ejecutar el Servidor

\`\`\`bash
# Modo desarrollo (con nodemon)
npm run dev

# Modo producción
npm start
\`\`\`

### 3. Acceder a la Aplicación

Abrir navegador en: `http://localhost:3000`

##  Dependencias

### Dependencias de Producción
- **express**: Framework web para Node.js
- **cors**: Middleware para CORS
- **bcryptjs**: Encriptación de contraseñas
- **jsonwebtoken**: Autenticación JWT
- **body-parser**: Parser de cuerpos HTTP

### Dependencias de Desarrollo
- **nodemon**: Reinicio automático del servidor

##  Cuentas de Prueba

- **Administrador**: admin@app.com / password
- **Usuario**: user@app.com / password

##  Endpoints de la API

### Autenticación (`/api/auth/`)
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario
- `GET /api/auth/verify` - Verificar token

### Usuarios (`/api/users/`) - Solo Admin
- `GET /api/users` - Listar usuarios
- `GET /api/users/:id` - Obtener usuario
- `POST /api/users` - Crear usuario
- `PUT /api/users/:id` - Actualizar usuario
- `DELETE /api/users/:id` - Eliminar usuario

### Ejercicios (`/api/tasks/`)
- `GET /api/tasks` - Listar técnicas (público)
- `GET /api/tasks/:id` - Obtener técnica
- `POST /api/tasks` - Crear técnica (solo admin)
- `PUT /api/tasks/:id` - Actualizar técnica (solo admin)
- `DELETE /api/tasks/:id` - Eliminar técnica (solo admin)

### Comunidad (`/api/community/`)
- `GET /api/community` - Listar posts (público)
- `POST /api/community` - Crear post (autenticado)

##  Sistema de Autenticación

### Guardian de Rutas (Route Guards)

El sistema implementa guards tanto en el frontend como backend:

**Frontend (router.js)**:
\`\`\`javascript
this.guards = {
    'dashboard': () => window.app.auth.isAuthenticated(),
    'learning': () => window.app.auth.isAuthenticated(),
    'community': () => window.app.auth.isAuthenticated(),
    'admin': () => window.app.auth.isAuthenticated() && window.app.auth.isAdmin()
};
\`\`\`

**Backend (middleware/auth.js)**:
- `authenticateToken`: Verifica JWT válido
- `requireAdmin`: Verifica rol de administrador

### Flujo de Autenticación

1. Usuario ingresa credenciales
2. Servidor valida y genera JWT
3. Token se almacena en localStorage
4. Cada petición incluye token en headers
5. Middleware verifica token en rutas protegidas

##  Secciones de la SPA

### 1. **Login/Register**
- Formularios de autenticación
- Validación de credenciales
- Redirección automática

### 2. **Dashboard**
- Vista principal del usuario
- Estadísticas de progreso
- Accesos rápidos
- Panel admin (solo administradores)

### 3. **Ejercicios de Aprendizaje**
- Lista de metodologías de estudio
- Filtros por categoría y dificultad
- Vista detallada de cada técnica

### 4. **Comunidad**
- Posts de usuarios
- Crear nuevas publicaciones
- Interacción social

### 5. **Panel de Administración** (Solo Admin)
- **Gestión de Usuarios**: CRUD completo
- **Gestión de Técnicas**: CRUD completo
- Interfaz con pestañas
- Modales para formularios

##  Características Técnicas

### Frontend
- **SPA pura**: Sin frameworks, solo JavaScript vanilla
- **Router del cliente**: Navegación sin recarga
- **Componentes modulares**: Cada vista es una clase
- **API cliente**: Clase para peticiones HTTP
- **Responsive**: Diseño adaptable
- **Autenticación persistente**: LocalStorage + JWT

### Backend
- **API RESTful**: Endpoints organizados por recursos
- **Middleware de autenticación**: JWT + roles
- **Base de datos simulada**: En memoria (fácil migración)
- **Validación de permisos**: Guards por ruta
- **CORS habilitado**: Para desarrollo

### Seguridad
- **Contraseñas encriptadas**: bcryptjs
- **Tokens JWT**: Autenticación stateless
- **Validación de roles**: Admin vs Usuario
- **Headers de autorización**: Bearer tokens

##  Personalización

### Agregar Nueva Sección

1. **Crear vista**: `public/js/views/nueva-seccion.js`
2. **Registrar ruta**: En `router.js`
3. **Agregar navegación**: En `index.html`
4. **Crear endpoints**: En `server/routes/`

### Cambiar Base de Datos

Reemplazar `server/data/database.js` con:
- MongoDB + Mongoose
- PostgreSQL + Sequelize
- MySQL + Prisma

### Personalizar Estilos

Modificar `public/css/styles.css` o agregar nuevos archivos CSS.

##  Solución de Problemas

### Puerto en uso
\`\`\`bash
# Cambiar puerto en server/server.js
const PORT = 3001; // Cambiar aquí
\`\`\`

### Error de CORS
\`\`\`bash
# Verificar configuración en server/server.js
app.use(cors());
\`\`\`

### Token inválido
\`\`\`bash
# Limpiar localStorage en navegador
localStorage.clear();
\`\`\`

##  Próximas Mejoras

- [ ] Base de datos real (MongoDB/PostgreSQL)
- [ ] Upload de archivos
- [ ] Notificaciones en tiempo real
- [ ] Tests unitarios
- [ ] Docker containerization
- [ ] CI/CD pipeline

---

**¡Tu SPA está lista para usar!** 
