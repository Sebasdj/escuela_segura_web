import * as yup from 'yup'

export interface StudentFormSchema extends Record<string, unknown> {
  name: string
  lastName: string
  birthDate: Date
  state: number
}

export const studentSchema = yup.object<StudentFormSchema>().shape({
  name: yup
    .string()
    .min(4, 'El nombre debe tener al menos 4 caracteres')
    .max(40, 'El nombre no puede exceder los 40 caracteres')
    .required('El nombre es obligatorio'),
  lastName: yup
    .string()
    .min(4, 'El apellido debe tener al menos 4 caracteres')
    .max(40, 'El apellido no puede exceder los 40 caracteres')
    .required('El apellido es obligatorio'),
  birthDate: yup
    .date()
    .min(new Date('1900-01-01'), 'La fecha de nacimiento no puede ser anterior al 1 de enero de 1900')
    .max(new Date(), 'Especifique una fecha de nacimiento válida')
    .required('La fecha de nacimiento es obligatoria'),
  state: yup
    .number()
    .typeError('Seleccione un estado válido')
    .min(1, 'El estado debe ser al menos 1')
    .required('El estado es obligatorio'),
})
