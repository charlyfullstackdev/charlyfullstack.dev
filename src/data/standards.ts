export interface IsoStandard {
  code: string;
  name: string;
  scope: string;
}

export interface LegalComplianceItem {
  code: string;
  title: string;
  scope: string;
}

export interface MethodPillar {
  code: string;
  title: string;
  description: string;
}

export const methodPillars: MethodPillar[] = [
  {
    code: '01',
    title: 'Postura Científica Sistémica',
    description:
      'Diagnóstico basado en evidencia, modelado de dependencias y decisiones técnicas trazables de principio a fin.',
  },
  {
    code: '02',
    title: 'Programación Orientada a Objetos (POO)',
    description:
      'Componentes cohesivos, bajo acoplamiento y contratos claros que reducen la deuda técnica y facilitan la evolución.',
  },
  {
    code: '03',
    title: 'Metodología Ágil & Marco SCRUM',
    description:
      'Entregas incrementales verificables, ciclos cortos de retroalimentación y transparencia constante sobre el avance real.',
  },
];

export const isoStandards: IsoStandard[] = [
  {
    code: 'ISO 9001:2026',
    name: 'Gestión de la Calidad',
    scope: 'Control de procesos, mejora continua y foco medible en los resultados del cliente.',
  },
  {
    code: 'ISO/IEC 25002:2024',
    name: 'Calidad del Producto de Software',
    scope: 'Evaluación de rendimiento, mantenibilidad, usabilidad, confiabilidad y compatibilidad.',
  },
  {
    code: 'ISO/IEC/IEEE 12207:2026',
    name: 'Procesos del ciclo de vida del software',
    scope: 'Disciplina integral desde el levantamiento y diseño hasta el despliegue y mantenimiento.',
  },
  {
    code: 'ISO/IEC/IEEE 42010:2022',
    name: 'Arquitectura de Software y Sistemas',
    scope: 'Documentación clara de vistas arquitectónicas, decisiones estructurales y responsabilidades.',
  },
  {
    code: 'ISO/IEC/IEEE 29148:2018',
    name: 'Ingeniería de Requisitos',
    scope: 'Especificación precisa, verificable y sin ambigüedades de requisitos funcionales y no funcionales.',
  },
  {
    code: 'ISO 31000:2018',
    name: 'Gestión del Riesgo',
    scope: 'Identificación temprana, evaluación y mitigación proactiva de riesgos técnicos y operativos.',
  },
  {
    code: 'ISO/IEC 27001:2022',
    name: 'Seguridad de la Información',
    scope: 'Endurecimiento de superficie, cabeceras de seguridad, protección de activos y principio de mínimo privilegio.',
  },
];

export const colombiaCompliance: LegalComplianceItem[] = [
  {
    code: 'LEY 1581 DE 2012',
    title: 'Habeas Data y Protección de Datos Personales',
    scope:
      'Diseño orientado a privacidad desde el origen, tratamiento responsable de información y respeto a los derechos de los titulares en Colombia.',
  },
  {
    code: 'LEY 527 DE 1999',
    title: 'Mensajes de Datos y Comercio Electrónico',
    scope:
      'Integridad, trazabilidad y validez técnica para soluciones digitales, transacciones y comunicaciones electrónicas.',
  },
  {
    code: 'SG-SST',
    title: 'Sistema de Gestión de la Seguridad y Salud en el Trabajo',
    scope:
      'Alineación con buenas prácticas de bienestar, ergonomía digital y sostenibilidad operativa en la ejecución de proyectos.',
  },
];
