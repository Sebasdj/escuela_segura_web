export interface Student {
  studentId: number
  name: string
  lastName: string
  birthDate: string
  state: StudentState
}

export interface StudentState {
  studentStateId: number
  state: string
}