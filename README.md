# 🌿 EcoTurismo Histórico Libertador

Una plataforma web integral para el descubrimiento turístico, histórico y de biodiversidad del departamento de Boyacá (Colombia), diseñada bajo principios de sostenibilidad y construida con tecnologías de vanguardia orientadas al despliegue en el *Edge*.

---

## 🚀 Arquitectura y Tecnologías Clave

Este proyecto ha sido estructurado meticulosamente para demostrar un dominio avanzado de patrones de diseño empresarial y tecnologías *Edge-native*. 

### 1. Arquitectura de Software
- **Arquitectura Hexagonal (Ports & Adapters):** La lógica de negocio está completamente aislada de los frameworks externos y bases de datos. Cada funcionalidad principal se divide en **Dominio**, **Puertos (Interfaces)** y **Adaptadores**.
- **Microservicios Independientes:** El backend no es un monolito. El sistema está dividido en múltiples microservicios (Workers) autónomos: `worker-sitios`, `worker-auth`, `worker-itinerarios`, `worker-biodiversidad`, entre otros.
- **Monorepo:** Organización escalable que unifica bajo un solo repositorio el frontend y la colección de microservicios backend, facilitando un flujo CI/CD cohesivo.

### 2. Stack Tecnológico (Backend)
- **Cloudflare Workers:** Despliegue de microservicios nativos en el *edge*, logrando tiempos de arranque (cold starts) de 0ms y escalabilidad global automática.
- **Hono.js:** Framework web ultrarrápido diseñado específicamente para entornos *Edge* (como Cloudflare Workers), manejando el enrutamiento HTTP en los *Adaptadores de Entrada*.
- **TypeScript:** Tipado estático estricto en toda la aplicación para garantizar robustez y facilitar el mantenimiento.
- **Zod:** Validación de esquemas y datos en las fronteras de los puertos de entrada, brindando seguridad y coherencia.
- **Drizzle ORM & Turso (SQLite Edge):** Persistencia de datos moderna y compatible con arquitecturas sin servidor (Serverless/Edge).

### 3. Stack Tecnológico (Frontend)
- **Vanilla JS & HTML5 Semántico:** Construcción robusta sin sobrecarga de frameworks innecesarios, maximizando el rendimiento SEO (PageSpeed) y la accesibilidad.
- **Cloudflare Pages:** Despliegue global del frontend estático a través del CDN de Cloudflare.
- **Diseño UI/UX Premium (CSS Nativo):** Interfaz visual altamente pulida, con paletas de color inspiradas en la naturaleza (Glassmorphism, transiciones fluidas, tipografías modernas como *Inter* y *Playfair Display*).

---

## 📂 Estructura del Proyecto

```text
ecoturismo-libertador/
├── frontend/                     # Aplicación SPA/Estática (Cloudflare Pages)
│   ├── index.html                # Interfaz principal de usuario
│   ├── css/style.css             # UI/UX, animaciones y diseño responsivo
│   └── js/, assets/, pages/      # Scripts, imágenes y sub-rutas
│
├── workers/                      # Backend (Cloudflare Workers)
│   └── worker-sitios/            # Microservicio de Sitios Turísticos
│       ├── src/domain/           # Casos de uso y Entidades (Core)
│       ├── src/ports/            # Interfaces de Entrada y Salida
│       ├── src/adapters/         # Hono.js (In) y Repositorios (Out)
│       ├── src/index.ts          # Entrypoint del Worker
│       └── wrangler.toml         # Configuración del Worker
│
└── shared/                       # Tipos y esquemas compartidos
```

---

## 🎯 Habilidades Demostradas (Para Reclutadores)

Al revisar este código, un líder técnico o reclutador podrá evidenciar las siguientes competencias:
1. **Diseño de Sistemas Distribuidos:** Capacidad para desglosar un monolito en microservicios independientes desplegados en Cloudflare.
2. **Código Limpio y SOLID:** Implementación real de la Arquitectura Hexagonal; el núcleo de la aplicación no depende del framework Hono.js ni de la base de datos de turno.
3. **Desarrollo Edge-Native:** Comprensión profunda de las limitaciones y ventajas de los entornos *Serverless/Edge* frente al tradicional Node.js/Docker.
4. **Maquetación Avanzada:** Traducción de *mockups* visuales a código CSS nativo altamente responsivo, escalable y con atención a la tipografía y el micro-interactuado.

---

## ⚙️ Desarrollo Local

1. Instalar las dependencias del monorepo:
   ```bash
   npm install
   ```
2. Para levantar la interfaz gráfica (Frontend), puedes servir el directorio `frontend/` mediante cualquier servidor estático local (ej. Live Server).
3. Para ejecutar el entorno de microservicios en local:
   ```bash
   cd workers/worker-sitios
   npx wrangler dev
   ```
   *El worker estará disponible en `http://localhost:8787/api/sitios` sirviendo la información desde los adaptadores.*
