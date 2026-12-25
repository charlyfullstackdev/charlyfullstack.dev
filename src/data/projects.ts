export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  domain: string;
  url: string;
  category: string;
  summary: string;
  highlights: string[];
  tags: string[];
  status: 'En producción' | 'En desarrollo';
  infrastructure: string;
  featured: boolean;
}

export const projects: ProjectItem[] = [
  {
    id: 'johnalexanderpazlenis',
    index: '01',
    title: 'johnalexanderpazlenis.co',
    domain: 'johnalexanderpazlenis.co',
    url: 'https://johnalexanderpazlenis.co',
    category: 'Solución Web Full Stack & Presencia Digital',
    summary:
      'Diseño, desarrollo y despliegue de plataforma web optimizada bajo arquitectura Mobile-First, enfocada en rendimiento, claridad estructural, posicionamiento digital y alta disponibilidad en infraestructura Edge de Cloudflare.',
    highlights: [
      'Arquitectura estática ultrarrápida optimizada para lectura móvil y tiempos de respuesta mínimos.',
      'Estructura semántica con SEO técnico, metadatos enriquecidos y accesibilidad validada.',
      'Despliegue continuo y endurecimiento perimetral sobre red global Edge de Cloudflare.',
    ],
    tags: [
      'Mobile-First',
      'Cloudflare',
      'Arquitectura Web',
      'SEO Técnico',
      'Despliegue en Producción',
    ],
    status: 'En producción',
    infrastructure: 'Cloudflare Edge',
    featured: true,
  },
];
