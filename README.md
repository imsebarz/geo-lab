# 🔒 Geo-Lab: Laboratorio de Prevención de Phishing
## Plataforma Educativa de Seguridad Informática

[![Node.js](https://img.shields.io/badge/Node.js-16+-green.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.18+-blue.svg)](https://expressjs.com/)
[![Educational](https://img.shields.io/badge/Purpose-Educational-yellow.svg)](https://github.com/)
[![Security](https://img.shields.io/badge/Focus-Cybersecurity-red.svg)](https://owasp.org/)

> ⚠️ **ADVERTENCIA:** Este proyecto es exclusivamente para fines educativos y de investigación en seguridad informática. El uso inadecuado puede tener consecuencias legales graves.

---

## 🎯 Descripción

Geo-Lab es un laboratorio interactivo diseñado para enseñar técnicas de phishing, ingeniería social y malware por esteganografía en un ambiente controlado. Simula ataques reales para educar a estudiantes y profesionales sobre las amenazas actuales del ciberespacio.

### ✨ Características Principales

- 🎭 **Simulación de Phishing** - Réplica exacta de sitios bancarios (Bancolombia)
- 📍 **Captura de Geolocalización** - Demostración de vulnerabilidades GPS
- 🖼️ **Esteganografía Avanzada** - Ocultación de URLs en imágenes PNG
- 💀 **Malware Educativo** - Archivos ejecutables para demostración
- 📊 **Panel de Administración** - Dashboard de datos capturados
- 🌐 **Túnel Público** - Acceso remoto via localtunnel

---

## 🚀 Instalación Rápida

```bash
# 1. Clonar el repositorio
git clone https://github.com/usuario/geo-lab.git
cd geo-lab

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
nano .env  # Editar configuraciones

# 4. Iniciar el laboratorio
npm start

# 5. Acceder al laboratorio
# Local: http://localhost:3000
# Público: Ver URL generada en consola
```

---

## 📁 Estructura del Proyecto

```
geo-lab/
├── 📄 server.js                 # Servidor Express principal
├── 📄 package.json             # Dependencias y scripts
├── 📄 .env.example             # Variables de entorno
├── 📁 public/                  # Archivos estáticos
│   ├── 📄 index.html           # Laboratorio principal
│   ├── 📄 phishing.html        # Simulación bancaria
│   ├── 📄 admin.html           # Panel administrativo
│   ├── 📁 css/                 # Hojas de estilo
│   │   ├── main.css            # Estilos principales
│   │   ├── phishing.css        # Estilos bancarios
│   │   └── admin.css           # Estilos admin
│   └── 📁 js/                  # Scripts cliente
│       ├── main.js             # Funcionalidades principales
│       ├── phishing.js         # Lógica de captura
│       └── admin.js            # Dashboard
├── 📁 uploads/                 # Archivos generados
└── 📄 INFORME_LABORATORIO.md   # Documentación técnica
```

---

## 🎭 Módulos Implementados

### 1. **Phishing Bancario Avanzado**
- ✅ **Réplica exacta** de Bancolombia (headers, colores, tipografías)
- ✅ **Modal de login auténtico** con campos reales
- ✅ **Captura de credenciales** (documento + clave)
- ✅ **Geolocalización silenciosa** en background
- ✅ **Advertencias educativas** post-captura

### 2. **Esteganografía Sofisticada**
- ✅ **Algoritmo LSB** (Least Significant Bit) en canal rojo
- ✅ **Ocultación de URLs** en imágenes PNG
- ✅ **Extracción automática** de datos embebidos
- ✅ **Archivos ejecutables** multiplataforma

### 3. **Generación de Malware Educativo**

#### 📁 Archivos Ejecutables Estándar:
- **`.command`** (macOS/Linux) - Scripts bash ejecutables
- **`.bat`** (Windows) - Batch files automáticos
- **`.py`** (Python) - Scripts multiplataforma
- **`.html`** (HTML Trojan) - Páginas web maliciosas

#### 💀 PNG Malicioso Avanzado:
- **Chunk PNG malicioso** - JavaScript embebido en metadata
- **Polyglot PNG/HTML** - Archivo válido como ambos formatos
- **SVG disfrazado** - Vector graphics con JavaScript ejecutable
- **Doble extensión** - `.png.html`, `.jpg.exe`
- **Windows Screensaver** - Archivos `.scr` ejecutables

### 4. **Panel de Administración**
- ✅ **Dashboard** en tiempo real de datos capturados
- ✅ **Visualización** de ubicaciones geográficas
- ✅ **Estadísticas** de intentos de phishing
- ✅ **Análisis** de user agents y dispositivos

---

## 🔧 APIs Disponibles

### 🌍 Geolocalización
```javascript
POST /api/location
{
  "latitude": -4.570868,
  "longitude": -74.297333,
  "accuracy": 65,
  "timestamp": "2025-09-19T14:30:00.000Z"
}
```

### 🎣 Captura de Phishing
```javascript
POST /api/phishing
{
  "document": "CC 12345678",
  "password": "****",
  "location": {"latitude": -4.57, "longitude": -74.29},
  "userAgent": "Mozilla/5.0...",
  "timestamp": "2025-09-19T14:30:00.000Z"
}
```

### 🖼️ Esteganografía
```javascript
POST /api/steganography/embed           # Ocultar URL básico
POST /api/steganography/extract         # Extraer URL oculta
POST /api/steganography/create-executable    # Archivos ejecutables
POST /api/steganography/create-malicious-png # PNG malicioso avanzado
```

---

## 🛡️ Características de Seguridad

### ⚠️ Advertencias Educativas
- **Confirmaciones múltiples** para funciones peligrosas
- **Modal educativo** que aparece post-captura
- **Etiquetado claro** de todo contenido malicioso
- **Instrucciones** detalladas de seguridad

### 🔒 Limitaciones Técnicas
- **Solo localhost** - No funciona en producción
- **Archivos temporales** - Se almacenan localmente
- **Sin persistencia** en bases de datos externas
- **Variables de entorno** para configuración segura

---

## 🧪 Experimentos Disponibles

### 1. **Test Visual de Phishing**
¿Qué tan convincente es la réplica bancaria? Evalúa efectividad visual.

### 2. **Captura Geográfica Silenciosa**
Demuestra cómo sitios obtienen ubicación sin consentimiento aparente.

### 3. **Esteganografía Práctica**
Oculta URLs maliciosas en imágenes aparentemente inocentes.

### 4. **Malware por Archivos Multimedia**
Crea archivos que parecen imágenes pero ejecutan código automáticamente.

### 5. **Ingeniería Social**
Simula técnicas de manipulación psicológica para obtener credenciales.

---

## 📊 Panel Administrativo

**URL:** `http://localhost:3000/admin`  
**Password:** Configurado en archivo `.env`

### 📈 Datos Capturados:
- 🎯 Credenciales ingresadas en formularios
- 📍 Coordenadas GPS de usuarios
- 🖥️ User agents y tipos de dispositivos
- ⏰ Timestamps completos de accesos
- 🔗 URLs de referencia (origen del tráfico)

---

## ⚠️ Consideraciones Legales y Éticas

### ✅ **Uso Autorizado:**
- Educación en ciberseguridad
- Investigación académica supervisada
- Training corporativo con consentimiento
- Desarrollo de contramedidas

### ❌ **Uso Prohibido:**
- Ataques contra terceros sin autorización
- Distribución de archivos maliciosos reales
- Actividades ilegales o maliciosas
- Violación de privacidad o datos

### 🎓 **Responsabilidades:**
- Cumplir con leyes locales e internacionales
- Obtener consentimiento explícito de participantes
- Mantener datos seguros y destruir post-laboratorio
- Reportar vulnerabilidades responsablemente

---

## 🔧 Configuración Avanzada

### Variables de Entorno (.env):
```bash
PORT=3000
NODE_ENV=development
ADMIN_PASSWORD=lab_admin_2025
SECRET_KEY=your-secret-key
TUNNEL_SUBDOMAIN=phishing-lab-demo
LAB_MODE=educational
MAX_FILE_SIZE=10MB
```

### Scripts NPM:
```bash
npm start          # Servidor principal
npm run dev        # Desarrollo con auto-restart
npm run clean      # Limpiar archivos temporales
npm run reset      # Resetear datos del laboratorio
```

---

## 🤝 Contribuciones

Las contribuciones educativas son bienvenidas:

1. Fork el repositorio
2. Crea rama feature (`git checkout -b feature/mejora`)
3. Commit cambios (`git commit -am 'Agregar funcionalidad'`)
4. Push (`git push origin feature/mejora`)
5. Crear Pull Request

### Áreas de Mejora:
- Nuevas técnicas de phishing
- Algoritmos de esteganografía avanzados
- Métricas y analytics mejorados
- Interfaces más realistas
- Herramientas de detección

---

## 📚 Recursos Educativos

### Documentación:
- [OWASP Phishing Guide](https://owasp.org/www-community/attacks/Phishing)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
- [Steganography Techniques](https://en.wikipedia.org/wiki/Steganography)

### Herramientas Relacionadas:
- OWASP ZAP (Security Testing)
- Burp Suite (Web Application Security)
- SET (Social Engineering Toolkit)
- Gophish (Phishing Framework)

---

## 🐛 Solución de Problemas

**Puerto en uso:**
```bash
lsof -ti:3000 | xargs kill -9
npm start
```

**Permisos de archivos:**
```bash
chmod +x uploads/*.command
```

**Geolocalización no funciona:**
- Verificar permisos del navegador
- Confirmar soporte de Geolocation API
- Probar en HTTPS si es posible

---

## � Contacto

- 📧 **Email:** academic-support@institution.edu
- 🏫 **Institución:** Universidad
- 🔬 **Departamento:** Seguridad Informática

---

**⚡ Desarrollado para educación | �️ Uso responsable | 🎓 Solo ambiente académico**

*Última actualización: 19 de septiembre de 2025*
- Captura discreta de ubicación del usuario
- Almacenamiento de coordenadas y metadatos
- Análisis de precisión y timestamps

### 🎣 Simulación de Phishing
- Página de login bancario falsa convincente
- Captura de credenciales (solo para demostración)
- Advertencias educativas integradas

### 🖼️ Esteganografía
- Ocultación de URLs en imágenes usando técnica LSB
- Extracción de datos ocultos de imágenes
- Herramientas web para análisis

### 🌐 Túnel Público
- Acceso público via localtunnel
- URLs temporales para demostraciones
- Configuración automática

### 📊 Panel de Administración
- Monitor de datos capturados en tiempo real
- Estadísticas de accesos y ubicaciones
- Exportación de datos para análisis

## 🛠️ Instalación y Configuración

### Prerrequisitos
- Node.js (v14 o superior)
- npm o yarn
- Navegador web moderno

### Instalación
```bash
# Instalar dependencias
npm install

# Configurar variables de entorno (opcional)
cp .env.example .env
```

### Configuración
Edita el archivo `.env` para personalizar:
- `PORT`: Puerto del servidor (default: 3000)
- `TUNNEL_SUBDOMAIN`: Subdominio para localtunnel
- `ADMIN_PASSWORD`: Contraseña del panel admin

## 🏃‍♂️ Ejecución

### Modo Desarrollo
```bash
npm run dev
```

### Modo Producción
```bash
npm start
```

### Con Túnel Público
```bash
npm run tunnel
```

## 📁 Estructura del Proyecto

```
geo-lab/
├── server.js              # Servidor Express principal
├── package.json           # Dependencias y scripts
├── .env                   # Variables de entorno
├── public/                # Archivos estáticos
│   ├── index.html         # Página principal del laboratorio
│   ├── phishing.html      # Demo de phishing bancario
│   └── admin.html         # Panel de administración
├── uploads/               # Archivos subidos (imágenes)
└── README.md             # Este archivo
```

## 🌐 URLs del Laboratorio

- **Principal**: `http://localhost:3000`
- **Demo Phishing**: `http://localhost:3000/secure-login`
- **Panel Admin**: `http://localhost:3000/admin`
- **Túnel Público**: Se genera automáticamente con localtunnel

## 🔧 API Endpoints

### Geolocalización
- `POST /api/location` - Capturar coordenadas GPS
- `POST /api/access-log` - Registrar accesos a páginas

### Esteganografía
- `POST /api/steganography/embed` - Ocultar URL en imagen
- `POST /api/steganography/extract` - Extraer URL de imagen

### Administración
- `GET /api/admin/data` - Obtener datos capturados (requiere contraseña)

## 🎓 Uso en el Aula

### Para Instructores
1. Configura el laboratorio en un servidor local
2. Genera URL pública con localtunnel
3. Comparte enlaces con estudiantes
4. Monitorea actividad desde panel admin
5. Analiza resultados capturados

### Para Estudiantes
1. Accede a la página principal del laboratorio
2. Experimenta con herramientas de geolocalización
3. Prueba la demo de phishing (consciente)
4. Analiza técnicas de esteganografía
5. Observa datos capturados en tiempo real

## 🛡️ Técnicas de Prevención Demostradas

### Detección de Phishing
- Verificación de URLs sospechosas
- Análisis de certificados SSL
- Identificación de formularios falsos
- Reconocimiento de técnicas de ingeniería social

### Protección de Privacidad
- Control de permisos de geolocalización
- Configuración de navegador segura
- Identificación de solicitudes sospechosas
- Análisis de metadatos de imágenes

## 📚 Recursos Adicionales

### Conceptos Técnicos
- **LSB Steganography**: Técnica de bits menos significativos
- **Geolocation API**: API nativa de navegadores
- **Social Engineering**: Técnicas de manipulación psicológica
- **Localtunnel**: Túneles seguros para desarrollo

### Herramientas Recomendadas
- Extensiones de seguridad para navegador
- Herramientas de análisis de imágenes
- Verificadores de SSL/TLS
- Analizadores de tráfico de red

## 🔒 Consideraciones de Seguridad

### En Producción
- **NUNCA** uses este código en producción sin modificaciones
- Implementa autenticación robusta
- Usa HTTPS en todos los endpoints
- Sanitiza todas las entradas de usuario
- Implementa rate limiting

### En el Laboratorio
- Ejecuta solo en redes controladas
- Informa a participantes sobre captura de datos
- Usa contraseñas seguras para panel admin
- Limpia datos regularmente
- Documenta todos los experimentos

## 🤝 Contribuciones

Este es un proyecto educativo. Las contribuciones son bienvenidas para:
- Mejorar técnicas de demostración
- Agregar nuevos vectores de ataque educativos
- Mejorar la documentación
- Corregir bugs de seguridad

## 📄 Licencia

MIT License - Uso exclusivamente educativo

## ⚖️ Responsabilidad Legal

Los desarrolladores y mantenedores de este proyecto:
- No se hacen responsables del uso malicioso
- Recomiendan encarecidamente uso ético y legal
- Proporcionan este código solo para educación
- Esperan que usuarios cumplan leyes locales

---

**Desarrollado para educación en seguridad informática** 🎓🛡️
