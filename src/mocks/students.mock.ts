import type { Student } from "../types/student"

import { faker } from '@faker-js/faker/locale/es';
import { mockStudentStates } from "./states.mock";


function createMockStudent(id: number): Student {
  // 1. Calcular la fecha de nacimiento (birthDate)
  // Edad mínima: 12 años, Edad máxima: 19 años.
  // faker.date.birthdate genera una fecha de nacimiento que resulta en una edad dentro del rango.
  const birthDateObject = faker.date.birthdate({ min: 12, max: 19, mode: 'age' });
  const birthDateString = birthDateObject.toISOString(); // Formato 'YYYY-MM-DD'

  // 2. Seleccionar un estado aleatorio
  const randomState = faker.helpers.arrayElement(mockStudentStates);

  return {
    studentId: id,
    name: faker.person.firstName(),
    lastName: faker.person.lastName(),
    birthDate: birthDateString,
    state: randomState,
  };
}

// --- Generar el Array de 100 Estudiantes ---

const NUMBER_OF_STUDENTS = 100;

// Array.from crea un array de 100 elementos y luego mapea el índice (i)
// para usarlo como el ID del estudiante (i + 1).
export const mockStudents: Student[] = Array.from(
  { length: NUMBER_OF_STUDENTS },
  (_, i) => createMockStudent(i + 1)
);