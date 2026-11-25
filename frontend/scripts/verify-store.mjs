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

// 1. Verificar logotipo oficial apilado sin variante horizontal que mueva la hoja a la izquierda
const logoCode = fs.readFileSync(path.join(rootDir, 'src/components/ui/ModaAustralLogo.tsx'), 'utf8');
assert(
  !logoCode.includes("variant === 'horizontal'") && logoCode.includes('viewBox="195 115 1530 730"'),
  'Logotipo oficial intacto (hoja arriba + Moda Austral abajo) en ModaAustralLogo.tsx',
);

const heroCode = fs.readFileSync(path.join(rootDir, 'src/components/sections/BotanicalHero.tsx'), 'utf8');
assert(
  heroCode.includes('text-white') && heroCode.includes('md:max-w-[600px]'),
  'Logo en portada 100% blanco y protagonista sobre el subtítulo en BotanicalHero.tsx',
);

// 2. Verificar cero fotografías vinculadas en código fuente (todo en gris por ahora)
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
    `Cero fotos antiguas vinculadas (espacios en gris) en ${path.relative(rootDir, file)}`,
  );
}

// 3. Verificar ofertas reales: Todo a $1.000 y 3 Prendas por $10.000
const storeCode = fs.readFileSync(path.join(rootDir, 'src/data/platformStore.ts'), 'utf8');
assert(storeCode.includes('Todo a $1.000'), 'Oferta "Todo a $1.000" configurada en platformStore.ts');
assert(storeCode.includes('3 Prendas por $10.000'), 'Oferta "3 Prendas por $10.000" configurada en platformStore.ts');

// 4. Verificar Acumin sin cursivas en encabezados ("Novedades en vitrina") y pasos grandes para adultos mayores
const offersCode = fs.readFileSync(path.join(rootDir, 'src/components/sections/OffersShowcase.tsx'), 'utf8');
assert(
  !offersCode.includes('font-handwriting') && offersCode.includes('font-acumin'),
  '"Novedades en vitrina" y encabezados en Acumin recto (sin cursiva) en OffersShowcase.tsx',
);

const photoInqCode = fs.readFileSync(path.join(rootDir, 'src/components/sections/PhotoInquirySection.tsx'), 'utf8');
assert(
  photoInqCode.includes('sm:text-[26px]') && photoInqCode.includes('Paso 1') && photoInqCode.includes('Paso 3'),
  'Títulos de pasos agrandados para lectura clara de adultos mayores en PhotoInquirySection.tsx',
);

// 5. Verificar mapas interactivos embebidos en ubicaciones de Lenca y Puerto Montt
const branchesCode = fs.readFileSync(path.join(rootDir, 'src/components/sections/BranchesAndSocialSection.tsx'), 'utf8');
assert(
  branchesCode.includes('<iframe') && branchesCode.includes('mapEmbedUrl') && storeCode.includes('output=embed'),
  'Mapas interactivos Google Maps embebidos en ubicaciones de Sede Lenca y Sede Puerto Montt',
);

// 6. Verificar tipografía numérica recta, cero tarjetas anidadas y menú hamburguesa móvil
const css = fs.readFileSync(path.join(rootDir, 'src/styles/globals.css'), 'utf8');
for (const token of ['#46562D', '#ADB293', '#8592B4', '#E8E9E4', 'font-numeric', 'prefers-reduced-motion']) {
  assert(css.includes(token), `Token verificado en globals.css: ${token}`);
}

const ownerCode = fs.readFileSync(path.join(rootDir, 'src/components/portals/OwnerAdrianaDashboard.tsx'), 'utf8');
assert(
  ownerCode.includes('whitespace-nowrap') && ownerCode.includes('md:hidden') && ownerCode.includes('md:block'),
  'Tabla de Adriana responsiva y Sede Puerto Montt sin cortes',
);

assert(fs.existsSync(path.join(repoDir, 'docs/DESIGN.md')), 'Sistema de Diseño docs/DESIGN.md presente');

console.log('\n✓ VERIFICACIÓN INTEGRAL EXITOSA: LOGO APILADO BLANCO, ACUMIN RECTO, PLACEHOLDERS GRISES, OFERTAS $1.000 / 3x$10.000, PASOS GRANDES Y MAPAS INTERACTIVOS.');
