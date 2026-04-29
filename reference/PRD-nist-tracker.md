# NIST SP 800-171r3 Compliance Tracker — PRD

> Documento de requerimientos, flujo, modelo de datos y criterios de aceptación.
> Destinatario: Claude Code (en terminal) para desarrollo.
> Versión 2 — incorpora datasets oficiales de CPRT + SP 800-171A r3 + ajustes de UX.

---

## 1. Visión

Webapp **single-page, 100% client-side**, distribuida como ZIP. Permite a un consultor de seguridad llevar el seguimiento del cumplimiento de **NIST SP 800-171r3** para **una** organización por instalación. Cero servidor, cero instalación: descomprimir el zip, abrir `index.html`, funciona.

**Usuario único**: el consultor (offline, single-user, single-org).

**Objetivo no funcional principal**: portabilidad y privacidad. Los datos sensibles (gaps, evidencias) **nunca salen del dispositivo**.

---

## 2. Stack técnico (fijo)

| Capa | Tecnología |
|---|---|
| Build tool | Vite (con `base: './'`) |
| Framework | Vue 3 (Composition API + `<script setup>`) |
| Estilos | Tailwind CSS (con `darkMode: 'class'`) |
| Estado | Pinia |
| Ruteo | Vue Router (modo `hash` — `createWebHashHistory`) |
| Persistencia | `localStorage` |
| Backup / portabilidad | Export/Import JSON (descarga de archivo) |
| Distribución | `npm run build` → zippear `dist/` |

**No usar**: nada que requiera servidor, nada que requiera instalación, nada que use rutas absolutas.

---

## 3. Decisiones arquitectónicas

### 3.1 Por qué client-side puro
- ZIP descargable, abre con `file://`
- Datos en localStorage, no salen del dispositivo
- Cero superficie server-side

### 3.2 Por qué Vue Router en modo hash
`file://` no soporta el modo `history` (no hay servidor que reescriba rutas). Usar:
```js
import { createRouter, createWebHashHistory } from 'vue-router'
createRouter({ history: createWebHashHistory(), routes: [...] })
```

### 3.3 Por qué Vite con `base: './'`
Genera rutas relativas en el `index.html` final, indispensable para `file://`. En `vite.config.js`:
```js
export default defineConfig({ base: './', plugins: [vue()] })
```

### 3.4 Persistencia: localStorage + export/import JSON
- LocalStorage para estado vivo
- **Export JSON descargable es CRÍTICO, no opcional**. Si el usuario limpia datos del navegador, su único respaldo es ese JSON.
- Autosave con debounce (~500ms) al editar; banner persistente con fecha del último export y warning si pasaron > 7 días.

### 3.5 Cifrado: out of scope MVP
Datos en plano en localStorage. Mitigación documentada: FileVault (macOS) o equivalente. Si en el futuro se requiere, se puede agregar AES-GCM con Web Crypto API y password unlock — el schema no cambia, solo la capa de serialización.

### 3.6 Evidencias: solo referencias en MVP
LocalStorage no maneja blobs eficientemente. Para evidencias se guardan **referencias** (path local, URL, o solo descripción) — no archivos binarios. Si se requieren adjuntos, fase 2 con IndexedDB.

### 3.7 Internacionalización: preparar, no implementar
UI 100% en español en MVP, pero todos los strings de UI viven en `src/i18n/es.js` (no hardcoded en componentes). Esto deja el camino abierto para inglés (donantes) sin refactor mayor. No se carga `vue-i18n` en MVP — solo un objeto exportado y un composable `useT()` minimalista.

**Nota**: los textos de los requisitos NIST permanecen en inglés (es la fuente autoritativa). Se traduce solo la UI.

### 3.8 Confidencialidad básica de la pestaña
- `<title>` por defecto: `"NIST 800-171 Tracker"` — sin nombre de la org. La org aparece dentro de la app, no en el título visible al hacer screen-share o ver pestañas.
- `<meta name="robots" content="noindex,nofollow">` (defensa en profundidad por si se sirve por accidente desde un servidor).
- No incluir nombre de la org en URLs ni en exports cuyo nombre de archivo se vea fácil — el archivo de export sí incluye org pero en formato controlado.

---

## 4. User flow

### 4.1 Estado: sin proyecto cargado

#### Vista: Home (`/#/`)

Secciones, en orden:

1. **Hero / introducción a la app** (1 párrafo): qué es, qué hace, para quién.

2. **¿Qué es NIST SP 800-171r3?** (2-3 párrafos):
   - Estándar para proteger CUI (Controlled Unclassified Information) en sistemas no federales
   - 17 familias de requisitos de seguridad (~100 requisitos)
   - Aplicable cuando una org no federal procesa, almacena o transmite CUI
   - Mencionar que esta app NO sustituye al estándar oficial — es una herramienta de seguimiento

3. **Anatomía de un control NIST** (sección educativa, no glosario):
   - **ID**: formato `03.XX.YY` donde XX = familia, YY = control. Ejemplo: `03.01.01` = Access Control / Account Management
   - **Componentes** de cada requisito:
     - *Requirement* (texto normativo, lo que debe cumplirse)
     - *Discussion* (informativo, contexto)
     - *References* (control fuente en SP 800-53)
     - *ODPs* (Organization-Defined Parameters) — valores que la organización debe fijar
     - *Assessment Objectives* (de SP 800-171A r3) — los "Determine if..." que se palomean al evaluar
   - **Las 17 familias** (tabla simple con código y nombre, con enlaces internos)
   - **Estados de evaluación** que esta app maneja (ver §8)
   - **POA&M y SSP** — qué son, breve mención

4. **Links oficiales** (lista clickable):
   - Publicación SP 800-171r3 (página oficial): <https://csrc.nist.gov/pubs/sp/800/171/r3/final>
   - PDF directo: <https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-171r3.pdf>
   - Versión HTML oficial: <https://nvlpubs.nist.gov/nistpubs/SpecialPublications/800-171r3/NIST.SP.800-171r3.html>
   - SP 800-171A r3 (procedimientos de evaluación): <https://csrc.nist.gov/pubs/sp/800/171/a/r3/final>
   - FAQ oficial: <https://csrc.nist.gov/files/projects/protecting-controlled-unclassified-information/documents/FAQ/FAQ-SP800-171R3-171AR3.pdf>
   - CPRT (datasets oficiales): <https://csrc.nist.gov/projects/cprt/catalog#/cprt/framework/version/SP_800_171_3_0_0/home>
   - CUI Registry (NARA): <https://www.archives.gov/cui>

5. **Tutorial de uso** (acordeón colapsable, 5 pasos):
   1. Configura los datos del proyecto (org, encargado, auditor)
   2. Recorre las 17 familias y evalúa cada requisito (palomeando los assessment objectives)
   3. Documenta evidencias y gaps
   4. Genera el reporte y POA&M
   5. **Exporta el JSON regularmente** — es tu único respaldo

6. **Acciones primarias** (botones grandes):
   - **Empezar nueva auditoría** → navega a `/#/setup`
   - **Importar JSON existente** → input file, valida y carga, navega a `/#/familias`

### 4.2 Estado: proyecto cargado

Si ya existe proyecto en localStorage, el Home muestra resumen + acceso directo a las vistas operativas. Layout principal con navegación:

```
[Logo/título]  Familias · Reportes · Configuración    [Buscar] [🌓] [Estado: guardado · Exportar]
```

Componente `<SaveStatusBadge>` siempre visible: muestra "guardado", "guardando…" durante autosave, y un warning ámbar si pasaron > 7 días sin export con CTA "Exportar ahora".

#### Vista: Setup (`/#/setup`)

Form único con validación. Campos:

- **Organización**
  - Nombre (requerido)
  - País / región
  - Sector (texto libre)
- **Representante de la organización**
  - Nombre (requerido)
  - Rol / cargo
  - Email
- **Auditor / Consultor (yo)**
  - Nombre (requerido)
  - Email
  - Organización del consultor (opcional)
  - Logo del consultor (opcional, archivo → base64 inline; máx 200KB)
- **Sistema en alcance** (textarea, requerido)
  Descripción de los componentes que procesan/almacenan/transmiten CUI.
- **Fecha de inicio** (date, default = hoy)
- **Notas** (textarea, opcional)

Botón "Guardar y continuar" → escribe a localStorage, navega a `/#/familias`.

#### Vista: Familias (`/#/familias`)

Header con:
- Resumen global: % completitud, distribución global de estados (donut pequeño)
- **Búsqueda global**: input que filtra por ID, título, o texto del requisito (busca dentro de TODAS las familias y desplegará resultados con su contexto)
- **Chips de filtro por estado**: clickables, multi-select. Filtra el grid debajo.
- **Indicador de validaciones pendientes**: si hay findings con N/A sin justificación, o requisitos con ODPs sin definir, badge rojo con conteo + link a vista filtrada.

Grid de 17 cards. Cada card:
- Código de familia (ej. `AC`)
- Nombre completo (ej. "Access Control")
- Conteo: `N / Total evaluados`
- Mini-bar de distribución de estados (los 6 colores de §8)
- Click → `/#/familias/:codigo`

#### Vista: Detalle de familia (`/#/familias/:codigo`)

- Encabezado: código, nombre, descripción de la familia
- Filtros locales (mismos chips de estado)
- Lista de requisitos de esa familia:
  - ID, título
  - Pill de estado (color)
  - Iconos de alerta si hay validaciones pendientes en ese requisito
  - Acciones: "Editar"
- Click en "Editar" → `/#/requisitos/:id`

#### Vista: Edición de requisito (`/#/requisitos/:id`)

Layout en dos columnas (responsive: stack en móvil):

**Columna izquierda — referencia (read-only)**:
- ID y título
- Texto del requisito (`requirement`)
- Acordeón: *Discussion*
- Acordeón: *References* (source control + supporting publications)
- Acordeón: **Assessment Objectives** (de SP 800-171A r3) — visualización en árbol

**Columna derecha — evaluación (editable)**:

- **Estado**: dropdown con los 6 valores (§8)
- **Assessment Objectives** (checklist interactivo): cada objetivo con tres estados:
  - `satisfied` (palomita verde)
  - `other_than_satisfied` (X roja)
  - `not_applicable` (n/a azul)
  - El estado del finding puede sugerirse automáticamente desde el agregado de objectives, pero el consultor lo confirma.
- **ODPs** (si el requisito tiene): por cada ODP, campo `value` + `justification`.
  Si vacío, badge "ODP sin definir" rojo.
- **Notas de implementación** (textarea): cómo se cumple hoy
- **Notas de gap** (textarea): qué falta
- **Justificación N/A** (textarea, requerida si estado = `not_applicable`)
- **Referencias a evidencias** (lista dinámica, agregar/eliminar):
  - Etiqueta (texto)
  - Ref (texto: ruta, URL, o descripción)
  - Notas
- **Acciones de remediación** (lista dinámica, alimenta POA&M):
  - Milestone (texto)
  - Dueño (texto)
  - Fecha objetivo (date)
  - Estado (`open` / `in_progress` / `resolved` / `risk_accepted`)
  - Recursos requeridos (texto)

**Atajos de teclado** (visibles en un help discreto):
- `←` / `→` o `j` / `k` → requisito anterior / siguiente
- `⌘S` / `Ctrl+S` → forzar guardado y mostrar confirmación
- `⌘K` / `Ctrl+K` → abrir búsqueda global
- `Esc` → cerrar modales

Botones: "Guardar", "Guardar y siguiente", "Cancelar".

Estado dirty visible (asterisco al lado del título o badge "no guardado").

#### Vista: Reportes (`/#/reportes`)

Tabs:
1. **Dashboard ejecutivo**
   - % global de cumplimiento
   - Donut chart por estado
   - Barra horizontal por familia (% implementado)
   - KPIs: total requisitos, evaluados, gaps abiertos, items en POA&M, ODPs sin definir
2. **POA&M**
   - Tabla con todas las acciones de remediación de findings con estado != `implemented` y != `not_applicable`
   - Filtros: por estado, por dueño, por familia
   - Export: JSON, CSV, Markdown
3. **Reporte completo** (vista imprimible)
   - Encabezado con branding del consultor (logo + nombre + contacto)
   - Info del proyecto (org, sistema en alcance, fechas, auditor)
   - Resumen ejecutivo
   - Por cada familia: lista de requisitos con estado, notas, evidencias, ODPs definidos
   - Toggle "Incluir assessment objectives evaluados" (off por defecto, lo prende si quiere reporte exhaustivo)
   - Botón "Imprimir / guardar como PDF" (usa `window.print()` con CSS de impresión: media print)

#### Vista: Configuración (`/#/configuracion`)

- **Datos del proyecto**: editar la info del Setup
- **Branding del consultor**: editar logo, nombre, contacto que se imprimen en reportes
- **Apariencia**: toggle modo claro / oscuro / sistema (persistido en localStorage como `nist171-prefs`)
- **Backup**:
  - Botón "Exportar proyecto a JSON" (descarga `nist171-<orgNameSlug>-<yyyymmdd>.json`)
  - Botón "Importar JSON" (reemplaza estado actual, con confirmación + preview de qué se va a sobrescribir)
- **Mantenimiento**:
  - Última fecha de export (warning si > 7 días)
  - Versión de la semilla NIST cargada (`seedVersion` de §5.1)
  - Botón "Reiniciar proyecto" (borra solo `nist171-project`, NO la semilla; doble confirmación)

---

## 5. Modelo de datos

Tres keys en localStorage, **separadas a propósito**: la semilla es grande y read-only; el proyecto se escribe seguido; las preferencias de UI son globales.

### 5.1 Key `nist171-seed` (referencia, read-only)

Cargada al primer arranque desde `public/seed/*.json` y cacheada. Generada por el script de §11.

```jsonc
{
  "seedVersion": "2024-05-14",          // fecha de publicación final NIST
  "revision": "r3",
  "sourcePub": "SP 800-171r3 + SP 800-171Ar3",
  "fetchedFromCprtAt": "ISO8601",       // cuándo se generó este seed

  "families": [
    {
      "code": "AC",
      "name": "Access Control",
      "description": "...",
      "sortOrder": 1
    }
    // ... 17 familias
  ],

  "requirements": [
    {
      "id": "03.01.01",
      "familyCode": "AC",
      "title": "Account Management",
      "requirement": "a. Define the types of system accounts... b. ...",
      "discussion": "...",
      "sourceControl": "AC-02",                   // de SP 800-53
      "supportingPubs": ["SP 800-63", "..."]
    }
    // ... ~100 requisitos
  ],

  "odps": [
    {
      "id": "odp-03.01.01-a",
      "requirementId": "03.01.01",
      "label": "types of system accounts",
      "description": "..."
    }
    // ... N ODPs
  ],

  "assessmentObjectives": [
    {
      "id": "03.01.01-a-01",                       // ID jerárquico de SP 800-171A
      "requirementId": "03.01.01",
      "parentId": null,                            // o el ID del padre si es sub-objetivo
      "text": "Determine if the types of system accounts allowed are defined.",
      "depth": 1
    }
    // ... cientos de objectives
  ]
}
```

### 5.2 Key `nist171-project` (estado del cliente, editable)

```jsonc
{
  "schemaVersion": 1,
  "exportedAt": null,                  // ISO8601, último export
  "lastSavedAt": "2026-04-28T10:00:00Z",

  "project": {
    "orgName": "Acme",
    "country": "MX",
    "sector": "...",
    "representative": { "name": "...", "role": "...", "email": "..." },
    "auditor": {
      "name": "...",
      "email": "...",
      "consultancy": "seguridades.org",
      "logoBase64": "data:image/png;base64,..."   // opcional, máx 200KB
    },
    "systemScope": "...",
    "startedAt": "2026-04-28",
    "notes": "..."
  },

  "findings": {
    "03.01.01": {
      "status": "implemented",
      "implementationNotes": "...",
      "gapNotes": "",
      "naJustification": "",
      "odpValues": [
        { "odpId": "odp-03.01.01-a", "value": "...", "justification": "..." }
      ],
      "objectivesEvaluated": [
        { "objectiveId": "03.01.01-a-01", "result": "satisfied", "notes": "" },
        { "objectiveId": "03.01.01-a-02", "result": "other_than_satisfied", "notes": "..." }
      ],
      "evidenceRefs": [
        { "label": "Política de cuentas v3", "ref": "/Volumes/.../política.pdf", "notes": "" }
      ],
      "remediation": [
        {
          "id": "uuid",
          "milestone": "...",
          "owner": "...",
          "targetDate": "2026-06-30",
          "status": "in_progress",
          "resources": "..."
        }
      ],
      "updatedAt": "2026-04-28T10:00:00Z"
    }
    // ... una entrada por requisito tocado (los no tocados no existen, se asumen not_assessed)
  }
}
```

### 5.3 Key `nist171-prefs` (preferencias de UI, global)

```jsonc
{
  "theme": "system",          // "light" | "dark" | "system"
  "locale": "es",             // futuro: "en"
  "lastExportReminderShown": "ISO8601"
}
```

### 5.4 Formato de export/import

El JSON exportado combina seed + project + envelope:

```jsonc
{
  "format": "nist171-tracker-export",
  "schemaVersion": 1,
  "exportedAt": "2026-04-28T10:00:00Z",
  "appVersion": "0.1.0",
  "seed": { /* seed completo */ },
  "project": { /* project completo */ }
}
```

Al importar:
1. Validar `format === "nist171-tracker-export"`
2. Validar `schemaVersion` — si es menor que el actual, correr migración (§12); si es mayor, error claro al usuario.
3. Si `seed.seedVersion` difiere de la actual, advertir pero permitir continuar (el proyecto se conserva, la semilla del archivo se ignora a favor de la del bundle si es más reciente, con confirmación).

---

## 6. Estructura del proyecto

```
nist-tracker/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js          # darkMode: 'class'
├── postcss.config.js
├── README.md
├── public/
│   └── seed/
│       ├── families.json
│       ├── requirements.json
│       ├── odps.json
│       └── assessment-objectives.json
├── tools/
│   └── seed-fetch/             # script para refrescar el seed desde CPRT
│       ├── README.md
│       ├── fetch-seed.mjs      # node script
│       └── package.json
└── src/
    ├── main.js
    ├── App.vue
    ├── router/
    │   └── index.js
    ├── i18n/
    │   ├── es.js               # MVP
    │   └── index.js            # useT() composable
    ├── stores/
    │   ├── seed.js
    │   ├── project.js
    │   ├── prefs.js
    │   └── ui.js
    ├── composables/
    │   ├── usePersistence.js   # save/load/export/import + debounce
    │   ├── useFinding.js
    │   ├── useProgress.js
    │   ├── usePoam.js
    │   ├── useShortcuts.js
    │   └── useExport.js
    ├── lib/
    │   ├── migrations.js       # migrateProject(data, fromV, toV)
    │   ├── validators.js       # validateImport(json)
    │   └── slug.js
    ├── views/
    │   ├── Home.vue
    │   ├── Setup.vue
    │   ├── FamiliesIndex.vue
    │   ├── FamilyDetail.vue
    │   ├── RequirementEdit.vue
    │   ├── Reports.vue
    │   └── Settings.vue
    ├── components/
    │   ├── layout/
    │   │   ├── AppHeader.vue
    │   │   ├── AppFooter.vue
    │   │   ├── SaveStatusBadge.vue
    │   │   ├── ThemeToggle.vue
    │   │   └── GlobalSearch.vue
    │   ├── home/
    │   │   ├── HeroSection.vue
    │   │   ├── NistAnatomy.vue
    │   │   ├── OfficialLinks.vue
    │   │   └── Tutorial.vue
    │   ├── controls/
    │   │   ├── StatusPill.vue
    │   │   ├── StatusSelect.vue
    │   │   ├── EvidenceList.vue
    │   │   ├── RemediationList.vue
    │   │   ├── OdpFields.vue
    │   │   └── ObjectivesChecklist.vue
    │   └── reports/
    │       ├── ExecutiveDashboard.vue
    │       ├── PoamTable.vue
    │       └── PrintableReport.vue
    └── assets/
        └── styles/
            ├── main.css        # @tailwind base/components/utilities
            └── print.css       # @media print
```

---

## 7. Build y distribución

```bash
npm install
npm run dev                        # desarrollo
npm run build                      # → dist/
cd dist && zip -r ../nist-tracker.zip .
```

**Verificación obligatoria post-build**:
1. `cd dist && open index.html` (macOS) — debe cargar y funcionar al 100% sin servidor
2. Probar export/import JSON
3. Probar reset de proyecto
4. Probar modo oscuro
5. Verificar que el PDF impreso (Cmd+P) sale legible

---

## 8. Estados de cumplimiento

| Estado | Color (Tailwind) | Significado |
|---|---|---|
| `not_assessed` | `gray-400` | No evaluado todavía (default) |
| `implemented` | `green-500` | Cumple |
| `partially_implemented` | `yellow-500` | Cumple parcialmente |
| `not_implemented` | `red-500` | No cumple |
| `not_applicable` | `blue-400` | N/A justificado (justificación obligatoria) |
| `planned` | `purple-500` | Plan formal en POA&M |

Componente `<StatusPill :status="..." />` mapea a clases Tailwind con variantes light/dark.

Para assessment objectives (§5.2):

| Resultado | Significado |
|---|---|
| `satisfied` | Cumple (palomita verde) |
| `other_than_satisfied` | No cumple, gap (X roja) |
| `not_applicable` | N/A para este sistema (azul) |

---

## 9. Criterios de aceptación del MVP

- [ ] `npm install && npm run dev` levanta sin errores
- [ ] `npm run build` produce `dist/` que abre con `file://` y funciona al 100%
- [ ] Home explica NIST 800-171r3, anatomía de controles, tutorial, links oficiales (los 7)
- [ ] Setup persiste datos de org/representante/auditor (incluyendo logo del consultor) en localStorage
- [ ] Las 17 familias, ~100 requisitos, ODPs y assessment objectives están cargados desde `public/seed/`
- [ ] Cada requisito permite editar: estado, ODPs, objectives evaluados (checklist), notas, gaps, evidencias, remediación
- [ ] Si estado = `not_applicable`, la justificación es requerida (validación)
- [ ] ODPs sin definir muestran badge de alerta a nivel requisito y agregado en el dashboard
- [ ] Búsqueda global funciona (filtra por ID/título/texto)
- [ ] Filtros por estado funcionan en Familias e índice de familia
- [ ] Atajos de teclado funcionan: ← →, ⌘S, ⌘K, Esc
- [ ] Autosave con debounce + `<SaveStatusBadge>` visible
- [ ] Warning de "exporta tu proyecto" si > 7 días sin export
- [ ] Dashboard muestra avance global y por familia
- [ ] POA&M se genera automáticamente desde findings con status no implementado o `planned`
- [ ] Reporte completo incluye branding del consultor (logo + nombre + contacto)
- [ ] Export JSON descarga un archivo válido y re-importable
- [ ] Import JSON valida `format` y `schemaVersion`, advierte y/o migra
- [ ] Modo oscuro funciona y persiste
- [ ] Reset de proyecto borra solo `nist171-project`, no la semilla, con doble confirmación
- [ ] CSS de impresión genera un PDF decente con `Cmd+P`
- [ ] Funciona offline al 100%, sin red
- [ ] Cero errores en consola en flujo normal

---

## 10. Out of scope (parking lot)

- Cifrado de localStorage (AES-GCM con password unlock vía Web Crypto API)
- Adjuntos binarios (IndexedDB para blobs)
- Multi-proyecto en la misma instalación
- Múltiples assessments en el tiempo (re-auditoría comparativa con diff)
- Editor de SSP integrado
- Generación de PDF nativa (más allá de `window.print()`)
- Multi-usuario / sincronización
- Traducción de UI a inglés (la infraestructura ya queda lista, falta el archivo `en.js` y el switcher)
- Audit log interno de cambios
- Mapeo a CUI Overlay (xlsx oficial)
- Export a OSCAL Catalog (formato estándar de NIST para catálogos de control)

---

## 11. Pre-requisito: semilla NIST desde CPRT

**Cambio importante respecto a v1**: NIST publica los datasets oficiales de SP 800-171r3 y SP 800-171A r3 en formato **JSON** vía CPRT (Cybersecurity and Privacy Reference Tool). **No hay que parsear el PDF**.

### 11.1 Fuentes oficiales

- Catálogo CPRT 800-171r3: <https://csrc.nist.gov/projects/cprt/catalog#/cprt/framework/version/SP_800_171_3_0_0/home>
- Catálogo CPRT 800-171A r3: <https://csrc.nist.gov/projects/cprt/catalog#/cprt/framework/version/SP_800_171A_3_0_0/home>

Los datasets se descargan en JSON desde la UI del CPRT (botón "Download → JSON"). Schema CPRT: 4 elementos top-level (`documents`, `elements`, `relationships`, `relationship_types`).

### 11.2 Script `tools/seed-fetch/fetch-seed.mjs`

Responsabilidades:
1. Aceptar como input los dos JSONs descargados manualmente del CPRT (o intentar descargar si NIST publica un endpoint estable).
2. **Normalizar** ambos al schema interno definido en §5.1:
   - De CPRT 800-171r3 → `families`, `requirements`, `odps`
   - De CPRT 800-171A r3 → `assessmentObjectives` (vinculados por `requirementId`)
3. Escribir 4 archivos en `public/seed/`:
   - `families.json`
   - `requirements.json`
   - `odps.json`
   - `assessment-objectives.json`
4. Estampar `seedVersion` con la fecha de publicación oficial (no la fecha de fetch — esa va en `fetchedFromCprtAt`).
5. Validar contra el schema interno antes de escribir.

### 11.3 Documentación `tools/seed-fetch/README.md`

Debe explicar:
- Cómo descargar los JSONs del CPRT (paso a paso con screenshots opcionales)
- Cómo correr el script
- Cómo validar el resultado
- Qué hacer cuando NIST publique r4 (el script debería ser tolerante a cambios menores; cambios mayores requieren ajuste manual)

### 11.4 Versión esperada del seed

- `seedVersion`: `"2024-05-14"`
- `revision`: `"r3"`
- 17 familias, ~97 requisitos (verificar conteo exacto al normalizar)

---

## 12. Robustez del import/export y migraciones

### 12.1 Validación al importar

```js
function validateImport(parsed) {
  if (parsed?.format !== 'nist171-tracker-export')
    throw new ImportError('FORMAT_INVALID', 'Este archivo no es un export válido de la app.')
  if (typeof parsed.schemaVersion !== 'number')
    throw new ImportError('VERSION_MISSING', 'El archivo no declara schemaVersion.')
  if (parsed.schemaVersion > CURRENT_SCHEMA_VERSION)
    throw new ImportError('VERSION_TOO_NEW', `Este archivo viene de una versión más nueva (v${parsed.schemaVersion}) que la app actual (v${CURRENT_SCHEMA_VERSION}). Actualiza la app.`)
  // ... validación estructural mínima de project
}
```

### 12.2 Migraciones de schema

```js
// src/lib/migrations.js
const migrations = {
  // ej: 1 → 2
  // 1: (data) => { ... return { ...data, schemaVersion: 2 } }
}

export function migrateProject(data) {
  let v = data.schemaVersion
  while (v < CURRENT_SCHEMA_VERSION) {
    data = migrations[v](data)
    v = data.schemaVersion
  }
  return data
}
```

En MVP `CURRENT_SCHEMA_VERSION = 1` y no hay migraciones aún. La infraestructura queda lista.

### 12.3 Manejo de errores de UX

- Archivo no JSON → mensaje claro, no crash
- JSON pero no es export de la app → mensaje claro
- Versión incompatible → mensaje claro con sugerencia
- Tras importar exitosamente → toast de confirmación + navegar a Familias

---

## 13. Notas para Claude Code

- **Claridad sobre cleverness**. El consultor debe poder leer el código si necesita auditar la app que usa.
- **Sin dependencias innecesarias**. Vue + Pinia + Vue Router + Tailwind. No agregar UI kits, no agregar charting libs pesadas. Para los gráficos del dashboard, SVG inline o un mini lib si es indispensable (preferir SVG hecho a mano para donut/bar simples).
- **Comentarios en español** donde haya lógica no obvia.
- **Strings de UI en `src/i18n/es.js`**, no hardcoded. Usar `useT()` composable trivial: `const t = useT(); t('home.hero.title')`.
- **Validar siempre los inputs** antes de persistir. Datos corruptos en localStorage = experiencia rota.
- **Idempotencia en seed loading**: si el seed cambia de versión, no romper el proyecto cargado, solo advertir.
- **Probar con `file://` desde el primer commit que produce build**, no al final.
- **Tailwind con `darkMode: 'class'`** y togglear la clase `dark` en `<html>` desde el store de prefs.
- **Print CSS** dedicado: ocultar nav, ajustar márgenes, fuente serif legible para impresión, asegurar que el branding del consultor sale en la primera página.
- **Atajos de teclado** centralizados en un composable `useShortcuts`, no esparcidos.
- **Autosave**: debounce 500ms, evitar flush en cada keystroke.
- **A11y básico**: labels asociados a inputs, contraste suficiente en ambos modos, navegación por teclado funcional, `aria-live` para el badge de guardado.
