export interface CredentialItem {
  badge: string;
  title: string;
  institution: string;
  detail: string;
}

export interface StackDomain {
  title: string;
  eyebrow: string;
  items: string[];
}

export interface BrandPillar {
  title: string;
  description: string;
  icon: 'lightbulb' | 'zap' | 'leaf' | 'shield' | 'check-circle' | 'refresh-cw';
}

export const credentials: CredentialItem[] = [
  {
    badge: 'TITULACIÓN',
    title: 'Tecnólogo en Análisis y Desarrollo de Software',
    institution: 'SENA',
    detail: 'Formación integral en análisis, arquitectura, desarrollo full stack, bases de datos y despliegue.',
  },
  {
    badge: 'FORMACIÓN BASE',
    title: 'Bachiller Académico',
    institution: 'Instituto Bolivariano Esdiseños del Valle',
    detail: 'Base académica consolidada en Santiago de Cali con orientación creativa y analítica.',
  },
  {
    badge: '+20 CERTIFICACIONES',
    title: 'Formación Complementaria Especializada',
    institution: 'SENA',
    detail: 'Actualización continua en desarrollo de software, metodologías ágiles, calidad y gestión técnica.',
  },
  {
    badge: '+10 CERTIFICACIONES',
    title: 'Formación Virtual Internacional y Nacional',
    institution: 'freeCodeCamp · W3Schools · Cisco · MinTIC',
    detail: 'Validación práctica en estándares web, programación, redes, ciberseguridad y transformación digital.',
  },
];

export const stackDomains: StackDomain[] = [
  {
    eyebrow: 'ENV // SISTEMAS',
    title: 'Sistemas y Entornos',
    items: ['Linux', 'Windows', 'Ecosistema Google', 'Markdown'],
  },
  {
    eyebrow: 'CORE // DESARROLLO',
    title: 'Desarrollo y Datos',
    items: ['HTML', 'CSS', 'JavaScript', 'Python', 'Bases de Datos'],
  },
  {
    eyebrow: 'EDGE // ESTRATEGIA',
    title: 'Estrategia y Vanguardia',
    items: ['Ciberseguridad', 'Inteligencia Artificial', 'Marketing Digital'],
  },
];

export const brandMission =
  'Diseñar, construir y compartir soluciones de software fullstack y conocimiento tecnológico de alto impacto, combinando rigor técnico, visión emprendedora y cultura geek para empoderar a desarrolladores, negocios y comunidades digitales en Colombia, Latinoamérica y el mundo.';

export const brandVision =
  'Consolidar a charlyfullstack.dev como una marca personal referente en habla hispana en ingeniería fullstack, arquitectura web moderna y emprendimiento tecnológico, reconocida por transformar conceptos técnicos complejos en productos digitales sostenibles y contenido educativo honesto, práctico y accionable.';

export const institutionalPrinciples: BrandPillar[] = [
  {
    title: 'Innovación',
    description:
      'Cuestionar el estándar para construir soluciones más inteligentes mediante herramientas modernas, automatización e inteligencia aplicada para resolver problemas reales de negocio.',
    icon: 'lightbulb',
  },
  {
    title: 'Agilidad',
    description:
      'Iterar rápido, validar temprano y entregar valor continuo; adaptabilidad ante el cambio, comunicación directa sin burocracia y paso preciso de la idea al MVP.',
    icon: 'zap',
  },
  {
    title: 'Sostenibilidad',
    description:
      'Diseñar tecnología y contenido que resistan el paso del tiempo: código limpio y mantenible, modelos viables y respeto por el equilibrio humano detrás de la pantalla.',
    icon: 'leaf',
  },
];

export const institutionalValues: BrandPillar[] = [
  {
    title: 'Valentía',
    description:
      'Asumir retos complejos, emprender desde Colombia hacia el mundo y defender las buenas prácticas técnicas sin miedo a salir de la zona de confort.',
    icon: 'shield',
  },
  {
    title: 'Honestidad',
    description:
      'Transparencia radical en el código, en los negocios y en redes sociales; comunicar resultados y fallos sin humo ni falsas promesas, con expectativas realistas.',
    icon: 'check-circle',
  },
  {
    title: 'Resiliencia',
    description:
      'Capacidad de depurar los tropiezos en producción, diagnosticar la causa raíz con serenidad, aprender de cada iteración y sostener el rumbo hasta el objetivo.',
    icon: 'refresh-cw',
  },
];
