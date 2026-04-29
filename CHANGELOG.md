# Changelog

Todos los cambios notables en este proyecto serán documentados en este archivo.

## [1.0.0] - 2026-04-29

### ✨ Añadido
- **Fase de Datos:** Extracción y normalización de los 97 requisitos de NIST SP 800-171r3 desde el dataset oficial de NIST CPRT.
- **Fase de Persistencia:** Implementación de IndexedDB con `localforage` para almacenamiento persistente de hasta 2GB en el navegador.
- **Fase de Seguridad:** Sistema de cifrado local AES-GCM (256-bit) opcional con desbloqueo mediante contraseña.
- **Fase de UI:** Layout moderno con soporte para Modo Oscuro y diseño responsivo.
- **Dashboard:** Nueva vista de familias con layout tipo **Bento Grid** y anillos de progreso circulares SVG.
- **Búsqueda:** Buscador global "Spotlight" (Atajo `⌘K`) con búsqueda por ID y contenido.
- **Editor de Requisitos:** Formulario completo para evaluación de estatus, ODPs, Objetivos y evidencias.
- **Reportes:** Generación de Dashboard de métricas y lista de Gaps (POA&M) optimizada para impresión en PDF.
- **Distribución Offline:** Script para generar paquete ZIP (`npm run zip`) con servidor local Python incluido para evitar bloqueos de CORS.
- **Documentación:** Creación de README, Changelog y Favicon personalizado.

### 🔧 Corregido
- Corregida la extracción de títulos y descripciones de controles NIST que estaban fragmentados en el JSON original.
- Corregido el soporte de modo oscuro en Tailwind v4 forzando la variante por clase.
- Eliminadas advertencias de consola sobre accesibilidad en formularios de contraseña (`autocomplete` y campos de usuario ocultos).
- **Seguridad:** Añadida verificación de Contexto Seguro (HTTPS) para evitar errores silenciosos en la Web Crypto API.

---
*NIST Tracker v1.0.0 - "Cyber Shield"*
