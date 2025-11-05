import type { Student } from "./student"
import type { StudentCourse } from "./studentLevel"

export interface StudentRecord {
  studentRecordId: number
  student: Student
  course: StudentCourse
  startDate: string
  endDate?: string
  studentRecordStateId: StudentRecordState
}

export interface StudentRecordState {
  studentRecordStateId: number
  state: string
}