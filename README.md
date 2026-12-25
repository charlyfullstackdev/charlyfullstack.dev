# charlyfullstack.dev

Sitio web oficial de la marca profesional **charlyfullstack.dev**, perteneciente a **Carlos Andrés Rodríguez Ruiz** — desarrollador full stack de soluciones tecnológicas integrales con sede en Santiago de Cali, Colombia.

- **Producción:** [https://charlyfullstack.dev](https://charlyfullstack.dev)
- **Despliegue:** Cloudflare Pages (compilación estática SSG hacia `dist/`)
- **Enfoque:** Mobile-First, Dark-Mode-First, accesibilidad WCAG AA/AAA y cero JavaScript innecesario en el cliente.

---

## Arquitectura y Stack Tecnológico

El sitio está construido como una aplicación estática generada en tiempo de compilación (**SSG**) con datos desacoplados para escalar el portafolio, los estándares y los canales digitales sin alterar la lógica de los componentes.

| Capa | Tecnología | Propósito |
| --- | --- | --- |
| Framework SSG | **Astro 5** | Generación HTML estática ultrarrápida y optimización automática de imágenes a WebP |
| Tipado | **TypeScript (strict)** | Contratos de datos en `src/data/` y validación estática mediante `astro check` |
| Estilos | **Tailwind CSS v4 + CSS Custom Properties** | Retícula base de `8px`, diseño responsivo Mobile-First y tokens corporativos en `:root` |
| Iconografía | **Lucide Icons (`@lucide/astro`)** | Iconos vectoriales outline con trazo uniforme (`1.75px`) renderizados en compilación |
| SEO y Descubrimiento | **@astrojs/sitemap + JSON-LD + Open Graph** | Sitemap automático, metadatos sociales y esquema estructurado `Person` + `WebSite` |
| Seguridad Edge | **Cloudflare Pages `_headers`** | Cabeceras endurecidas alineadas con ISO/IEC 27001:2022 y caché inmutable |

---

## Sistema de Diseño (Manual de Identidad Corporativa)

### Paleta de Colores (Dark-Mode-First)

| Token CSS | Nombre Corporativo | HEX | Proporción / Uso |
| --- | --- | --- | --- |
| `--bg-primary` | **Negro Compilador** | `#0B0F14` | 60% — Fondo principal (superficies elevadas `#111720` / `#141B24`, máx. +8% lum.) |
| `--text-primary` | **Niebla Honesta** | `#E6EDF3` | 25% — Texto principal, lectura e iconos neutros |
| `--color-primary` | **Cian Innovación** | `#00D1FF` | 8% — Color de marca, títulos H1, enlaces, CTAs primarios e iconos interactivos |
| `--color-secondary` | **Verde Sostenible** | `#3DDC97` | 4% — Estados de éxito, subencabezados H3, citas, validaciones y crecimiento |
| `--color-accent` | **Ámbar Valentía** | `#FFB020` | 3% — Énfasis estratégico (eyebrows y único CTA clave de acento en Hero) |

> **Reglas cromáticas:** Todo texto sobre fondos `#00D1FF`, `#3DDC97` o `#FFB020` utiliza `#0B0F14` (contraste > 4.5:1). El único degradado autorizado en todo el sitio es la transición sutil `#00D1FF → #3DDC97`.

### Familias Tipográficas (Google Fonts con `display=swap`)

| Familia | Pesos | Uso en la Jerarquía |
| --- | --- | --- |
| **Space Grotesk** | `500`, `600`, `700` | Títulos H1 (`#00D1FF`), Subtítulos, Encabezados H2 (`#E6EDF3`) y Subencabezados H3 (`#3DDC97`) |
| **Inter** | `400`, `500`, `600`, `Italic 400` | Cuerpo de texto (`16px / 26px`) y citas destacadas (`Italic`, borde izquierdo `3px #00D1FF`) |
| **JetBrains Mono** | `400`, `500` | Eyebrows (`MAYÚSCULAS`, `0.08em`, `#FFB020`), badges técnicos, códigos ISO, metadatos y footer |

---

## Estructura del Proyecto

```text
charlyfullstack.dev/
├── assets/                          # Activos gráficos originales del propietario
│   ├── banner_pic.jpg               # Fotografía de portada (Hero + OG)
│   ├── charlyfullstackdev_logotype.svg  # Logotipo vectorial oficial
│   └── profile_pic.jpg              # Fotografía de perfil (Hero + JSON-LD)
├── public/                          # Archivos servidos estáticamente en la raíz
│   ├── assets/                      # Copia estática para Open Graph y Twitter Cards
│   ├── _headers                     # Cabeceras de seguridad y caché para Cloudflare Pages
│   ├── favicon.svg                  # Favicon derivado del isotipo oficial
│   └── robots.txt                   # Directivas de rastreo y enlace a sitemap-index.xml
├── src/
│   ├── components/
│   │   ├── BrandLogo.astro          # Logotipo oficial (horizontal >=32px y completo >=120px)
│   │   ├── EcosystemSection.astro   # Ecosistema digital con los 17 canales oficiales
│   │   ├── Footer.astro             # Pie de página, cumplimiento normativo y enlace ↑ top
│   │   ├── HeroSection.astro        # Hero con cover, overlay >=75%, perfil y cita de marca
│   │   ├── IdentitySection.astro    # Misión, Visión, 3 Principios y 3 Valores
│   │   ├── MethodSection.astro      # Pilares, 7 normas ISO y marco legal colombiano
│   │   ├── Navbar.astro             # Barra sticky desktop + drawer accesible móvil
│   │   ├── PortfolioSection.astro   # Portafolio escalable (johnalexanderpazlenis.co)
│   │   └── ProfileSection.astro     # Perfil profesional, credenciales y stack técnico
│   ├── data/
│   │   ├── profile.ts               # Credenciales, stack, misión, visión, principios y valores
│   │   ├── projects.ts              # Registro tipado de proyectos desplegados
│   │   ├── socials.ts               # 17 enlaces oficiales organizados por categoría
│   │   └── standards.ts             # Pilares metodológicos, normas ISO y normativa Colombia
│   ├── layouts/
│   │   └── BaseLayout.astro         # HTML base, Google Fonts, SEO, OG, Twitter y JSON-LD
│   ├── pages/
│   │   └── index.astro              # Composición principal de secciones
│   └── styles/
│       └── global.css               # Tokens CSS (:root), tipografía, dot-grid y utilidades
├── astro.config.mjs                 # Configuración SSG, Tailwind v4 y @astrojs/sitemap
├── package.json                     # Dependencias y scripts de desarrollo/build
├── tsconfig.json                    # Configuración estricta de TypeScript
├── LICENSE                          # Licencia GNU General Public License v3.0
└── README.md                        # Documentación técnica del repositorio
```

---

## Comandos de Desarrollo y Compilación

Requiere **Node.js 20+** y **npm 10+**.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo local (http://localhost:4321)
npm run dev

# 3. Verificar tipos de TypeScript y diagnósticos de Astro
npm run check

# 4. Compilar para producción (ejecuta astro check && astro build hacia dist/)
npm run build

# 5. Previsualizar localmente el build de producción
npm run preview
```

---

## Estándares y Cumplimiento Aplicados

### Enfoque Metodológico
- Postura científica sistémica, Programación Orientada a Objetos (POO), metodología Ágil y marco de trabajo SCRUM.

### Normas Internacionales ISO
- `ISO 9001:2026` — Gestión de la Calidad.
- `ISO/IEC 25002:2024` — Calidad del Producto de Software.
- `ISO/IEC/IEEE 12207:2026` — Procesos del ciclo de vida del software.
- `ISO/IEC/IEEE 42010:2022` — Arquitectura de Software y Sistemas.
- `ISO/IEC/IEEE 29148:2018` — Ingeniería de Requisitos.
- `ISO 31000:2018` — Gestión del Riesgo.
- `ISO/IEC 27001:2022` — Seguridad de la Información.

### Marco Legal en Colombia
- **Ley 1581 de 2012:** Habeas Data y Protección de Datos Personales.
- **Ley 527 de 1999:** Mensajes de Datos y Comercio Electrónico.
- **SG-SST:** Lineamientos del Sistema de Gestión de la Seguridad y Salud en el Trabajo.

---

## Despliegue en Cloudflare Pages

1. Conecta este repositorio Git en el panel de **Cloudflare Pages** (`Workers & Pages → Create → Pages → Connect to Git`).
2. Configura los parámetros de compilación:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node.js version (variable `NODE_VERSION`):** `22` (o superior)
3. Asocia el dominio personalizado `charlyfullstack.dev` (y redirección desde `www.charlyfullstack.dev` si aplica).
4. Cloudflare Pages aplicará automáticamente las cabeceras de seguridad definidas en `public/_headers` y servirá `robots.txt` junto con `sitemap-index.xml`.

---

## Licencia y Contacto

Este proyecto se distribuye bajo la licencia **GNU General Public License v3.0 (GPL-3.0)**. Consulta el archivo [LICENSE](./LICENSE) para más detalles.

**Autor:** Carlos Andrés Rodríguez Ruiz (`charlyfullstack.dev`)  
**Ubicación:** Santiago de Cali, Colombia  
**Web:** [https://charlyfullstack.dev](https://charlyfullstack.dev)  
**GitHub:** [https://github.com/charlyfullstackdev](https://github.com/charlyfullstackdev)  
**LinkedIn:** [https://linkedin.com/in/charlyfullstackdev](https://linkedin.com/in/charlyfullstackdev)  
**Telegram:** [https://t.me/charlyfullstackdev](https://t.me/charlyfullstackdev)
