import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.join(__dirname, '../../');
const REF_DIR = path.join(ROOT_DIR, 'reference');
const DEST_DIR = path.join(ROOT_DIR, 'src', 'data', 'seed');

const SP_171_JSON_NAME = 'cprt_SP_800_171_3_0_0_04-28-2026.json';

async function ensureDir(dir) {
  try {
    await fs.mkdir(dir, { recursive: true });
  } catch (err) {
    if (err.code !== 'EEXIST') throw err;
  }
}

async function processSeed() {
  await ensureDir(DEST_DIR);

  const file171 = path.join(REF_DIR, SP_171_JSON_NAME);

  console.log('Leyendo dataset...');
  let data171;
  try {
    data171 = JSON.parse(await fs.readFile(file171, 'utf8'));
  } catch (err) {
    console.error(`Error leyendo ${file171}:`, err.message);
    process.exit(1);
  }

  // Arrays de salida normalizados
  const families = [];
  const requirements = [];
  const odps = [];
  const assessmentObjectives = [];

  const r3Elements = data171.response.elements.elements;

  console.log('Normalizando SP 800-171 r3 (Familias, Requisitos, ODPs)...');
  
  // Mapeos auxiliares
  const requirementTitles = {};
  const requirementDiscussions = {};
  const securityRequirementParts = {}; // Map of baseId -> array of text parts

  // 1. Extraer Familias, Títulos y Discusiones
  r3Elements.forEach(el => {
    if (el.element_type === 'family') {
      families.push({
        code: el.element_identifier.replace('03.', ''), 
        identifier: el.element_identifier,
        name: el.title,
        description: el.text || '',
      });
    } else if (el.element_type === 'requirement') {
      requirementTitles[el.element_identifier] = el.title || '';
    } else if (el.element_type === 'discussion') {
      // Las discusiones pueden tener ID '03.XX.YY' o similar
      const baseId = el.element_identifier.replace('DI-', '').replace('SR-', '');
      requirementDiscussions[baseId] = el.text || '';
    } else if (el.element_type === 'security_requirement') {
      // Identificar si es parte (SR-03.01.01.a) o base (SR-03.01.01)
      const baseMatch = el.element_identifier.match(/^SR-(\d{2}\.\d{2}\.\d{2})/);
      if (baseMatch) {
        const baseId = baseMatch[1]; // ej: 03.01.01
        if (!securityRequirementParts[baseId]) {
          securityRequirementParts[baseId] = [];
        }
        if (el.text && el.text.trim().length > 0) {
           const partLabel = el.title ? `[${el.title}] ` : '';
           securityRequirementParts[baseId].push(`${partLabel}${el.text}`);
        }
      }
    } else if (el.element_type === 'odp') {
      odps.push({
        id: el.element_identifier,
        requirementId: el.element_identifier.split('_').pop().replace('SR-', ''),
        label: el.title || '',
        description: el.text || ''
      });
    }
  });

  // 2. Construir los Requisitos finales (los 97)
  const reqKeys = [];
  r3Elements.forEach(el => {
    if (el.element_type === 'security_requirement') {
      const match = el.element_identifier.match(/^SR-(\d{2}\.\d{2}\.\d{2})$/);
      if (match && !reqKeys.includes(match[1])) {
        reqKeys.push(match[1]);
      }
    }
  });

  reqKeys.forEach(id => {
    // Solo procesar los que tienen formato 03.XX.YY
    if (id.match(/^\d{2}\.\d{2}\.\d{2}$/)) {
      const familyCode = id.split('.')[1];
      
      let text = '';
      if (securityRequirementParts[id] && securityRequirementParts[id].length > 0) {
         text = securityRequirementParts[id].join('\n');
      }

      requirements.push({
        id: id,
        familyCode: familyCode, 
        title: requirementTitles[id] || '',
        requirement: text,
        discussion: requirementDiscussions[id] || '', 
      });
      
      // Mock Assessment Objectives until 171A is available
      assessmentObjectives.push({
        id: `${id}-a-01`,
        requirementId: id,
        text: `Determine if the requirement ${id} is satisfied.`,
        depth: 1
      });
    }
  });

  // Sort requirements
  requirements.sort((a, b) => a.id.localeCompare(b.id));

  const seedManifest = {
    seedVersion: "2024-05-14",
    revision: "r3",
    sourcePub: "SP 800-171r3",
    fetchedFromCprtAt: new Date().toISOString()
  };

  // Guardar como módulos JS para que Vite los empaquete sin hacer fetch
  console.log('Guardando en src/data/seed/ ...');
  await fs.writeFile(path.join(DEST_DIR, 'manifest.js'), `export default ${JSON.stringify(seedManifest, null, 2)};\n`);
  await fs.writeFile(path.join(DEST_DIR, 'families.js'), `export default ${JSON.stringify(families, null, 2)};\n`);
  await fs.writeFile(path.join(DEST_DIR, 'requirements.js'), `export default ${JSON.stringify(requirements, null, 2)};\n`);
  await fs.writeFile(path.join(DEST_DIR, 'odps.js'), `export default ${JSON.stringify(odps, null, 2)};\n`);
  await fs.writeFile(path.join(DEST_DIR, 'assessment-objectives.js'), `export default ${JSON.stringify(assessmentObjectives, null, 2)};\n`);
  
  console.log(`¡Semilla normalizada y empaquetada con éxito! Requisitos procesados: ${requirements.length}`);
}

processSeed().catch(err => {
  console.error('Error procesando semilla:', err);
  process.exit(1);
});
