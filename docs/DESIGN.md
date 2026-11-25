# Sistema de Diseño Semántico — Moda Austral (Rediseño Botánico & Gestión)

## 1. Dirección Visual & Atmósfera
Inspirado en la serenidad orgánica del sur de Chile (referencia interactiva: *Parque Termal Botánico*) y en la nueva identidad botánica de **Moda Austral** (Lenca & Puerto Montt).
- **Arquetipo Visual:** Editorial Botánico Austral + Panel Operativo Limpio de Baja Fricción.
- **Ritmo Espacial:** Uso generoso de aire negativo (*whitespace*), composiciones asimétricas 60/40 y bloques narrativos con coreografía de scroll multicapa (acelerados por GPU mediante `transform` y `opacity`, respetando `prefers-reduced-motion`).
- **Reglas Anti-Genéricas:** Prohibido el negro puro (`#000000`), prohibidos los degradados neón/violetas, prohibidas las grillas simétricas de 3 tarjetas iguales y prohibido anidar tarjetas dentro de tarjetas salvo contenedores funcionales estrictos.

## 2. Paleta Oficial de Marca (Extraída del Manual de Paleta)
| Rol Semántico | Nombre | Hex | RGB | Uso Principal |
| :--- | :--- | :--- | :--- | :--- |
| **Primary / Forest Ink** | Bosque Musgo Austral | `#46562D` | `70, 86, 45` | Textos titulares sobre piedra, botones primarios, secciones inmersivas oscuras, acento principal. |
| **Secondary / Botanical Sage** | Salvia Botánica | `#ADB293` | `173, 178, 147` | Isotipo/logotipo oficial sobre fondos oscuros, bordes sutiles, superficies orgánicas secundarias. |
| **Tertiary / Austral Slate** | Pizarra Lavanda Austral | `#8592B4` | `133, 146, 180` | Acento editorial frío (indicadores de estado, etiquetas de sucursal Puerto Montt, foco interactivo). |
| **Canvas / Mist Stone** | Piedra Niebla | `#E8E9E4` | `232, 233, 228` | Lienzo principal minimalista de toda la experiencia pública y paneles operativos. |
| **Deep Bark (Off-Black)** | Corteza Profunda | `#1E2616` | `30, 38, 22` | Texto de máxima legibilidad sobre lienzo claro y contraste AAA para adultos mayores. |
| **Warm Alabaster Surface** | Piedra Clara | `#F4F5F1` | `244, 245, 241` | Superficie elevada para formularios, tabla de caja y cajones modales sin pesadez visual. |

## 3. Sistema Tipográfico Oficial
1. **Principal / Display Orgánico (`--font-display`):**
   - `'Adobe Handwriting Ernie'`, `'Adobe Handwriting-Ernie'`, `'AdobeHandwriting-Ernie'` (sincronizada localmente por Adobe Creative Cloud), con respaldo manuscrito orgánico web (`'Caveat'`, cursive).
   - Uso: Frases manifiesto en Hero, acentos manuscritos emocionales y citas de la historia de Moda Austral.
2. **Secundaria / Títulos Editoriales (`--font-editorial`):**
   - `'Tentang Nanti Demo'` (`@font-face` local desde `/fonts/TNanti-Demo.otf`), con respaldo serif editorial de alto contraste (`'Cormorant Garamond'`, Georgia, serif) para glifos acentuados si el archivo demo no los incluye.
   - Uso: Encabezados de sección (`Historia`, `Consulta tu Prenda`, `Sedes Lenca & Puerto Montt`, `Ofertas`).
3. **Cuerpo, Párrafos e Interfaz (`--font-body`):**
   - `'Acumin Variable Concept'`, `'Acumin Pro Light'`, `'Acumin Pro'`, `'Plus Jakarta Sans'`, sans-serif en modalidad **Light (`font-weight: 300`)** para lectura fluida y peso `400–500` en controles táctiles y tablas numéricas (`font-variant-numeric: tabular-nums`).
   - Tamaño base accesible: mínimo `17px–18px` en flujos públicos y de consulta para garantizar lectura cómoda en adultos mayores.

## 4. Coreografía de Scroll & Micro-Interacciones
- **Header Botánico Persistente:** Inicia integrado sobre el Hero con el SVG oficial `Logo Moda Austral.svg` y al hacer scroll se compacta suavemente en una barra translúcida (`backdrop-blur-md`) color piedra/bosque sin saltos de layout.
- **Revelado con Máscara Orgánica (`clip-path` & escala):** Las fotografías reales de tienda se revelan mediante apertura progresiva de máscara y ligero desescalado (`scale(1.08) -> scale(1)`) sincronizado al avance del scroll.
- **Narrativa Sticky ("Historia de Moda Austral"):** Columna izquierda anclada (`position: sticky`) con capítulos progresivos mientras la columna derecha desplaza memorias fotográficas y manifiestos de moda circular en Carretera Austral.
- ** Parallax de Capas Botánicas:** Desplazamiento diferencial sutil en hojas vectoriales del isotipo y tarjetas editoriales usando variables CSS alimentadas por `requestAnimationFrame` pasivo.

## 5. Arquitectura Funcional por Rol
1. **Experiencia Pública (Sin catálogo tradicional):**
   - Hero inmersivo + Carrusel/itrina de **Banners de Ofertas** editables en vivo por Adriana.
   - **Historia de Moda Austral** (raíces en Lenca y Puerto Montt, reutilización textil consciente).
   - **Consulta con Foto (Estilo Alhaja):** Subida de imagen de referencia (drag & drop o cámara móvil), selección de sede (`Sede Lenca` o `Sede Puerto Montt`), talla/detalle y envío directo al buzón de la sucursal + opción WhatsApp (`+56 9 4470 4389`).
   - **Ubicación de Sucursales (`Sede Lenca` y `Sede Puerto Montt`)** con horarios, mapas y contacto directo, más bloque de **Redes Sociales** (`@modaaus`, `ModaAus Navarro`).
2. **Perfil Dueña — Adriana (`admin@modaaustral.cl`):**
   - Visión ejecutiva total: **Plata Mensual**, ventas del día, comparativa Lenca vs Puerto Montt, historial auditable de **cierres de caja**, gestión global de consultas con foto y **Editor en Vivo de Página (CMS de Banners de Ofertas y anuncios)**.
3. **Perfiles Vendedora de Sede (`lenca@modaaustral.cl` / `vendedora@modaaustral.cl` y `puertomontt@modaaustral.cl`):**
   - Registro rápido de ventas diarias (monto CLP, medio de pago, prenda/nota), ejecución de **Cierre de Caja Diario** con cuadratura automática por medio de pago, y respuesta a consultas con foto de su propia sucursal.
4. **Perfil Cliente (`cliente1@gmail.com`):**
   - Envío y seguimiento de sus consultas con foto, lectura de respuestas de vendedoras por sede y acceso a ofertas activas.
