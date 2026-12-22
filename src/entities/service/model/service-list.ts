import type { ServiceItem } from './types'

export const SERVICE_LIST: ServiceItem[] = [
  {
    icon: 'mdi:application-braces',
    title: 'Desarrollo Frontend',
    description:
      'Construyendo interfaces modernas, responsivas y escalables con foco en rendimiento y experiencia de usuario.',
    items: ['ReactJS', 'NextJs', 'Astro'],
  },
  {
    icon: 'mdi:cellphone-cog',
    title: 'Diseño UI/UX',
    description:
      'Sitios web de punta a punta: Estructura, flujos y pantallas para convertir una idea en una experiencia digital comprensible.',
    items: ['Landings', 'Prototipo', 'Navegación fácil'],
  },
  {
    icon: 'mdi:code',
    title: 'Arquitectura de Interfaces',
    description:
      'Diseñando estructuras frontend mantenibles para aplicaciones web modernas, escalables y fáciles de evolucionar.',
    items: [
      'Feature-Sliced Design',
      'Componentes reutilizables',
      'Buenas prácticas',
    ],
  },
]
