export interface NavItem {
  path: string
  label: string
}

export const NAV_ITEMS: NavItem[] = [
  { path: '/', label: 'Entrada' },
  { path: '/trabajo', label: 'Trabajo' },
  { path: '/como-pienso', label: 'Cómo pienso' },
  { path: '/stack', label: 'Stack' },
  { path: '/contacto', label: 'Contacto' },
]
