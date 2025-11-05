export interface Section {
  sectionId: number
  section: string
}

export interface Grade {
  gradeId: number
  grade: number
  suffix?: string
}

export interface StudentCourse {
  studentCourseId: number
  studentSection: Section
  studentGrade: Grade
}