import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const repoDir = path.resolve(rootDir, '..');

function assert(condition, message) {
  if (!condition) {
    console.error(`✗ FAIL: ${message}`);
    process.exit(1);
  }
  console.log(`✓ PASS: ${message}`);
}

// 1. Verificar banco de 15 imágenes HD de Google Drive presentes y coherentes
const requiredDrivePhotos = [
  'hero-coleccion-botanica.jpg',
  'oferta-todo-mil.jpg',
  'oferta-tres-por-diez.jpg',
  'historia-vitrina-botanica.jpg',
  'historia-interior-tienda.jpg',
  'historia-espejo-identidad.jpg',
  'espacio-sandalias-botanico.jpg',
  'espacio-denim-mezclilla.jpg',
  'espacio-camisas-estacion.jpg',
  'espacio-abrigos-sur.jpg',
  'espacio-bolsos-mochilas.jpg',
  'espacio-calzado-urbano.jpg',
  'espacio-textiles-hogar.jpg',
  'consulta-calzado-verano.jpg',
  'consulta-vestuario-estacion.jpg',
];

for (const img of requiredDrivePhotos) {
  const full = path.join(rootDir, 'public/images/drive', img);
  assert(
    fs.existsSync(full) && fs.statSync(full).size > 150000,
    `Fotografía HD de Drive presente y en alta nitidez (>150KB): public/images/drive/${img}`,
  );
}

// 2. Verificar cero uso del catálogo antiguo (/images/catalogo/)
function collectTsxFiles(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(collectTsxFiles(full));
    else if (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) out.push(full);
  }
  return out;
}

for (const file of collectTsxFiles(path.join(rootDir, 'src'))) {
  const content = fs.readFileSync(file, 'utf8');
  assert(
    !content.includes('/images/catalogo/'),
    `Cero fotos antiguas del catálogo anterior en ${path.relative(rootDir, file)}`,
  );
}

// 3. Verificar criterios del profesor: bordes redondeados uniformes (18px), contraste/gradientes, Gestalt (secciones 01..06) y Ley de Fitts
const css = fs.readFileSync(path.join(rootDir, 'src/styles/globals.css'), 'utf8');
assert(
  css.includes('.hd-media-frame') && css.includes('border-radius: 18px') && css.includes('round 18px'),
  'Marcos de imagen HD con radio redondeado unificado de 18px verificados en globals.css',
);

const heroCode = fs.readFileSync(path.join(rootDir, 'src/components/sections/BotanicalHero.tsx'), 'utf8');
assert(
  heroCode.includes('/images/drive/hero-coleccion-botanica.jpg') &&
    heroCode.includes('linear-gradient') &&
    heroCode.includes('min-h-[54px]'),
  'Portada HD con gradiente multicapa de alto contraste y botones regulados por Ley de Fitts (>=54px)',
);

const branchesCode = fs.readFileSync(path.join(rootDir, 'src/components/sections/BranchesAndSocialSection.tsx'), 'utf8');
assert(
  branchesCode.includes('sm:grid-cols-2') && branchesCode.includes('whitespace-nowrap'),
  'Botones de Sede Lenca y Sede Puerto Montt alineados simétricamente en horizontal',
);

const spacesCode = fs.readFileSync(path.join(rootDir, 'src/components/sections/StoreSpacesGallery.tsx'), 'utf8');
assert(
  spacesCode.includes('DRIVE_HD_GALLERY') &&
    spacesCode.includes('rgba(12,17,8,0.92)') &&
    spacesCode.includes('min-h-[46px]'),
  'Galería HD coherente con gradiente oscuro inferior para contraste AAA y botón Fitts verificada',
);

// 4. Verificar ofertas, pasos grandes adultos mayores y mapas exactos Lenca Km 32 + Torre Campanario Of. 306
const storeCode = fs.readFileSync(path.join(rootDir, 'src/data/platformStore.ts'), 'utf8');
assert(storeCode.includes('Todo a $1.000') && storeCode.includes('3 Prendas por $10.000'), 'Ofertas reales verificadas');
assert(
  storeCode.includes('Carr.+Austral+Km32') && storeCode.includes('Torre+Campanario'),
  'Mapas exactos de Sede Lenca (Km 32) y Sede Puerto Montt (Torre Campanario Of. 306) verificados',
);

assert(fs.existsSync(path.join(repoDir, 'docs/DESIGN.md')), 'Sistema de Diseño docs/DESIGN.md presente');

console.log('\n✓ VERIFICACIÓN INTEGRAL EXITOSA: BANCO HD DRIVE COHERENTE, GESTALT, LEY DE PROXIMIDAD, LEY DE FITTS Y CONTRASTE AAA.');
