// --- Datos Mock ---

import type { Staff, StaffRole, StaffState } from "@/types/staff"

export const mockStaffRoleList: StaffRole[] = [
  { staffRoleId: 1, staffRole: 'Docente' },        
  { staffRoleId: 2, staffRole: 'Administrador' },  
  { staffRoleId: 3, staffRole: 'Conserje' },      
  { staffRoleId: 4, staffRole: 'Bibliotecario' },      
  { staffRoleId: 5, staffRole: 'Técnico Informático' },
]


export const mockStaffStateList: StaffState[] = [
  { staffStateId: 1, staffState: 'Activo' },
  { staffStateId: 2, staffState: 'Inactivo' }, 
  { staffStateId: 3, staffState: 'De Licencia' }, 
  { staffStateId: 4, staffState: 'Retirado' },
]

const teacherRole = mockStaffRoleList[0] 
const adminRole = mockStaffRoleList[1]   
const custodianRole = mockStaffRoleList[2] 
const librarianRole = mockStaffRoleList[3] 
const itTechRole = mockStaffRoleList[4] 

const activeState = mockStaffStateList[0]! 
const inactiveState = mockStaffStateList[1]! 
const onLeaveState = mockStaffStateList[2]! 

export const mockStaffList: Staff[] = [
  // Teachers (Role ID 1)
  { staffId: 1, name: 'Ana', lastName: 'García', staffType: teacherRole, staffState: activeState },
  { staffId: 2, name: 'Pedro', lastName: 'Martínez', staffType: teacherRole, staffState: activeState },
  { staffId: 3, name: 'Sofía', lastName: 'López', staffType: teacherRole, staffState: activeState },
  { staffId: 4, name: 'Carlos', lastName: 'Díaz', staffType: teacherRole, staffState: onLeaveState },
  { staffId: 5, name: 'Elena', lastName: 'Sánchez', staffType: teacherRole, staffState: activeState },

  // Administrators (Role ID 2)
  { staffId: 6, name: 'Javier', lastName: 'Ruiz', staffType: adminRole, staffState: activeState },
  { staffId: 7, name: 'María', lastName: 'Torres', staffType: adminRole, staffState: activeState },
  { staffId: 8, name: 'Raúl', lastName: 'Pérez', staffType: adminRole, staffState: inactiveState },

  // Custodians (Role ID 3)
  { staffId: 9, name: 'Luisa', lastName: 'Vargas', staffType: custodianRole, staffState: activeState },

  // Librarians (Role ID 4)
  { staffId: 10, name: 'Andrés', lastName: 'Gómez', staffType: librarianRole, staffState: activeState },

  // IT Technicians (Role ID 5)
  { staffId: 11, name: 'Patricia', lastName: 'Hernández', staffType: itTechRole, staffState: activeState },
  { staffId: 12, name: 'Miguel', lastName: 'Ramos', staffType: itTechRole, staffState: activeState },
]