
export interface AppModule {
  name: string
  icon: string
  description?: string
  path: string
}

export const AppModules: AppModule[] = [
  {
    name: 'Dashboard',
    icon: `dashboard.svg`,
    path: '/',
    description: 'Overview of key metrics and data visualizations.'
  },
  {
    name: 'Estudiantes',
    icon: `students.svg`,
    path: 'estudiantes',
    description: 'Manage student records, profiles, and academic information.'
  },
  {
    name: 'Incidentes',
    icon: `incidents.svg`,
    path: 'incidentes',
    description: 'Report and track incidents within the school environment.'  
  },
  {
    name: 'Casos',
    icon: `cases.svg`,
    path: 'casos',
    description: 'Manage and track individual student cases and interventions.' 
  },
  {
    name: 'Usuarios',
    icon: `user.svg`,
    path: 'usuarios',
    description: 'Manage and track user accounts and permissions.'
  },
  {
    name: 'Reportes',
    icon: `reportes.svg`,
    path: 'reportes',
    description: 'Generate and view reports on various aspects of the school.'
  }
]