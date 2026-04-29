# NIST SP 800-171r3 Tracker

Una herramienta de auditoría **Offline-First**, moderna y segura para el seguimiento de cumplimiento con el estándar NIST SP 800-171 Rev. 3.

🚀 **Demo en vivo:** [nist-tracker.seguridades.org](https://nist-tracker.seguridades.org)

## ✨ Características Principales

- **Privacidad Total (Offline-First):** Tus datos nunca abandonan tu navegador. No hay servidores, no hay bases de datos externas.
- **Cifrado Local:** Protección de datos mediante cifrado de grado militar (AES-GCM de 256 bits) con contraseña maestra almacenada solo en memoria.
- **Catálogo NIST Actualizado:** Incluye los 97 requisitos de la SP 800-171r3, organizados por familias.
- **Dashboard Bento:** Visualización moderna del progreso mediante una grilla tipo bento e indicadores circulares SVG.
- **Búsqueda Spotlight:** Acceso instantáneo a cualquier control mediante el atajo `⌘K` o `Ctrl+K`.
- **Modo Oscuro:** Soporte completo para temas claro y oscuro que respetan las preferencias del sistema.
- **Exportación/Importación:** Genera respaldos en formato JSON para portabilidad total entre dispositivos.
- **Reportes Listos para PDF:** Genera el informe de hallazgos y POA&M directamente desde la función de impresión del navegador.

## 🛠️ Tecnologías

- **Core:** [Vue 3](https://vuejs.org/) (Composition API)
- **Estilos:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Estado:** [Pinia](https://pinia.vuejs.org/)
- **Persistencia:** [IndexedDB](https://developer.mozilla.org/es/docs/Web/API/IndexedDB_API) (vía localforage)
- **Criptografía:** Web Crypto API (Nativa)
- **Iconos:** [Heroicons](https://heroicons.com/)

## 🚀 Desarrollo Local

1. Instala las dependencias:
   ```bash
   npm install
   ```

2. Ejecuta el servidor de desarrollo:
   ```bash
   npm run dev
   ```

3. Para construir la versión de producción (distribuible como carpeta local):
   ```bash
   npm run build
   ```

4. Para generar un paquete ZIP listo para uso 100% offline:
   ```bash
   npm run zip
   ```
   Esto creará un archivo `nist-tracker-offline.zip`. Debido a restricciones de seguridad de los navegadores modernos (CORS/ES Modules), no se puede abrir el archivo `index.html` directamente haciendo doble clic. Debes usar el script incluido:
   - Descomprime el ZIP.
   - Ejecuta `python3 start-offline.py`.
   - La app se abrirá automáticamente en `http://localhost:8080`.

## 🔐 Seguridad

Esta aplicación utiliza la **Web Crypto API** nativa del navegador para derivar una clave mediante **PBKDF2** (100,000 iteraciones) y cifrar el estado completo en **AES-GCM**. Al ser una aplicación estática (SPA), el código es auditable y garantiza que la información sensible de la auditoría permanezca bajo el control exclusivo del auditor.

## 📄 Licencia

Este proyecto es una herramienta de uso profesional. Los datos de NIST son propiedad del National Institute of Standards and Technology.
