import type { StudentRecord, StudentRecordState } from '@/types/record.d.ts'

// studentRecords.mock.ts

import { faker } from '@faker-js/faker/locale/es'
import { mockStudents } from './students.mock'
import { mockStudentLevelList } from './levels.mock'

export const mockStudentRecordStates: StudentRecordState[] = [
  { studentRecordStateId: 1, state: 'Activo' },      // El estudiante está cursando actualmente.
  { studentRecordStateId: 2, state: 'Completado' },  // El curso ha finalizado.
  { studentRecordStateId: 3, state: 'Retirado' },    // El estudiante se retiró del curso.
  { studentRecordStateId: 4, state: 'Inactivo' },    // Suspendido o inactivo temporalmente.
]

// --- Lógica de Generación de StudentRecord ---

const NUMBER_OF_RECORDS = 120 // Creamos 120 registros para variar

/**
 * 🧩 Función para crear un StudentRecord Mock
 */
function createMockStudentRecord(id: number): StudentRecord {
  // 1. Seleccionar un estudiante (Student) del mockStudents
  const randomStudent = faker.helpers.arrayElement(mockStudents)

  // 2. Seleccionar un curso (StudentCourse) del mockStudentLevelList
  const randomCourse = faker.helpers.arrayElement(mockStudentLevelList)

  // 3. Seleccionar un estado de registro (StudentRecordState)
  const randomState = faker.helpers.arrayElement(mockStudentRecordStates)
  
  // Solo los registros 'Activo' (ID 1) no tendrán fecha de fin
  const isActive = randomState.studentRecordStateId === 1 

  // 4. Calcular fechas
  // Generar fecha de inicio en el pasado (últimos 4 años)
  const startDate = faker.date.past({ years: 4, refDate: new Date() }).toISOString().substring(0, 10) 
  let endDate: string | undefined

  if (!isActive) {
    // Si no está activo, debe tener una fecha de fin (posterior a la fecha de inicio).
    endDate = faker.date.between({ from: startDate, to: new Date() }).toISOString().substring(0, 10)
  }

  return {
    studentRecordId: id,
    student: randomStudent,
    course: randomCourse, // Objeto StudentCourse con Grade y Section
    startDate: startDate,
    endDate: endDate,
    studentRecordStateId: randomState,
  }
}


export const mockStudentRecords: StudentRecord[] = Array.from(
  { length: NUMBER_OF_RECORDS },
  (_, i) => createMockStudentRecord(i + 1)
)