export interface ProjectLayer {
  label: string
  stack: string[]
}

export interface Screenshot {
  key: string
  alt: string
  label: string
  src?: string
}

export interface CaseStudy {
  slug: string
  index: string
  name: string
  tagline: string
  role: string
  layers: ProjectLayer[]
  problem: string
  contribution: string
  decisions: string[]
  result: string
  url?: string
  system: string[]
  screenshots: Screenshot[]
}

export const projects: CaseStudy[] = [
  {
    slug: 'tamivar',
    index: '01',
    name: 'Tamivar',
    tagline: 'De un WordPress inconcluso a un sistema propio con una sola fuente de verdad.',
    role: 'Solo · Sitio + CRM + API',
    layers: [
      { label: 'Sitio', stack: ['Next.js 15', 'TypeScript', 'Tailwind CSS'] },
      { label: 'CRM', stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'react-pdf'] },
      { label: 'API', stack: ['NestJS', 'Prisma', 'PostgreSQL'] },
    ],
    system: ['Sitio (Next.js)', 'API (NestJS)', 'Base de datos (PostgreSQL)', 'CRM (React)'],
    problem:
      'Tamivar ya tenía un sitio en WordPress, pero nunca se terminó. La información real del negocio —propiedades, desarrollos, clientes— vivía repartida en documentos de Drive, y eso generaba desinformación dentro del propio equipo.',
    contribution:
      'Dejé el WordPress atrás y construí el sistema completo desde cero: el sitio público, el panel de administración y la API que los conecta. Solo, de principio a fin.',
    decisions: [
      'El CRM centraliza la gestión de propiedades y desarrollos —darlos de alta, editarlos, eliminarlos— además de clientes, visitas y evaluación de promotores.',
      'Publicar una propiedad en el CRM la publica automáticamente en el sitio: una sola fuente de verdad, en vez de mantener la información duplicada en dos lugares.',
      'Las fichas técnicas de cada propiedad se generan como PDF directamente desde el CRM, listas para compartir con un cliente.',
    ],
    result:
      'El negocio dejó de depender de un sitio a medias y de archivos dispersos en Drive. Ahora cargar una propiedad una vez la deja disponible en todos lados.',
    url: 'https://www.tamivarinmobiliaria.com.mx/',
    screenshots: [
      { key: 'home', label: 'Home del sitio', alt: 'Home del sitio de Tamivar', src: '/images/tamivar/home.png' },
      {
        key: 'listado',
        label: 'Listado de propiedades',
        alt: 'Listado de propiedades en Tamivar',
        src: '/images/tamivar/listado.png',
      },
      {
        key: 'detalle',
        label: 'Detalle de propiedad',
        alt: 'Detalle de una propiedad en Tamivar',
        src: '/images/tamivar/detalle.png',
      },
      {
        key: 'dashboard',
        label: 'Dashboard del CRM',
        alt: 'Dashboard del CRM de Tamivar',
        src: '/images/tamivar/dashboard.png',
      },
      {
        key: 'formulario',
        label: 'Formulario de propiedad',
        alt: 'Formulario de alta o edición de propiedad en el CRM de Tamivar',
        src: '/images/tamivar/formulario.png',
      },
    ],
  },
  {
    slug: 'rentamivar',
    index: '02',
    name: 'Rentamivar',
    tagline: 'De hojas de Excel a un sistema operativo completo para una rentadora de autos.',
    role: 'Solo · Sitio + CRM + API',
    layers: [
      { label: 'Sitio', stack: ['Next.js 16', 'React 19', 'TypeScript', 'next-intl (ES/EN)'] },
      { label: 'CRM', stack: ['Next.js 16', 'React 19', 'TypeScript', 'FullCalendar', 'react-hook-form + zod'] },
      { label: 'API', stack: ['NestJS', 'Prisma', 'PostgreSQL', 'JWT'] },
    ],
    system: ['Sitio (Next.js)', 'API (NestJS)', 'Base de datos (PostgreSQL)', 'CRM (Next.js)'],
    problem:
      'Antes de este proyecto la rentadora no tenía ningún sistema: la flota, los clientes y las rentas se llevaban en hojas de Excel.',
    contribution:
      'Construí el sistema completo desde cero: sitio público bilingüe, panel de administración y la API que los sostiene. Otra vez, solo, de punta a punta.',
    decisions: [
      'El sitio genera cotizaciones en PDF con código QR al momento, y permite elegir punto de entrega —aeropuerto, hotel, domicilio— como parte del flujo de reserva.',
      'El CRM lleva el calendario de rentas y mantenimiento de cada auto, el registro de gastos por vehículo y el cálculo de ganancias.',
      'Igual que en Tamivar: dar de alta un auto en el CRM lo publica automáticamente en el sitio.',
    ],
    result:
      'Lo que antes era control manual en Excel ahora es un sistema que cotiza, agenda mantenimiento y renta, y da visibilidad financiera por vehículo.',
    url: 'https://rentamivar.com.mx/',
    screenshots: [
      {
        key: 'home',
        label: 'Home del sitio',
        alt: 'Home del sitio de Rentamivar',
        src: '/images/rentamivar/home.png',
      },
      {
        key: 'catalogo',
        label: 'Catálogo de vehículos',
        alt: 'Catálogo de vehículos en Rentamivar',
        src: '/images/rentamivar/catalogo.png',
      },
      {
        key: 'detalle',
        label: 'Detalle de vehículo',
        alt: 'Detalle de un vehículo en Rentamivar',
        src: '/images/rentamivar/detalle.png',
      },
      {
        key: 'cotizacion',
        label: 'Flujo de cotización',
        alt: 'Flujo de cotización y reserva en Rentamivar',
        src: '/images/rentamivar/cotizacion.png',
      },
      {
        key: 'calendario',
        label: 'Calendario del CRM',
        alt: 'Calendario de rentas y mantenimiento en el CRM',
        src: '/images/rentamivar/calendario.png',
      },
    ],
  },
]
