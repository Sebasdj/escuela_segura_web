import type { Grade, Section, StudentCourse  } from '@/types/studentLevel.d.ts'

export const mockSectionList: Section[] = [
  { sectionId: 1, section: 'A' },
  { sectionId: 2, section: 'B' },
  { sectionId: 3, section: 'C' },
  { sectionId: 4, section: 'D' },
  { sectionId: 5, section: '' },
]

export const mockGradeList: Grade[] = [
  { gradeId: 1, grade: 1, suffix: 'er' },
  { gradeId: 2, grade: 2, suffix: 'do' },
  { gradeId: 3, grade: 3, suffix: 'ro' },
  { gradeId: 4, grade: 4, suffix: 'to' },
  { gradeId: 5, grade: 5, suffix: 'to' },
  { gradeId: 6, grade: 6, suffix: 'to' }
]

const sections: { 
  a: Section
  b: Section
  c: Section
  d: Section
  none: Section
 } = {
  a: mockSectionList[0]!,
  b: mockSectionList[1]!,
  c: mockSectionList[2]!,
  d: mockSectionList[3]!,
  none: mockSectionList[4]!,
}

export const mockStudentLevelList: StudentCourse[] = [
  { studentCourseId: 1, studentGrade: mockGradeList[0]!, studentSection: sections.none },
  { studentCourseId: 2, studentGrade: mockGradeList[1]!, studentSection: sections.none },
  { studentCourseId: 3, studentGrade: mockGradeList[2]!, studentSection: sections.none },

  // 4to grado
  { studentCourseId: 4, studentGrade: mockGradeList[3]!, studentSection: sections.a },
  { studentCourseId: 5, studentGrade: mockGradeList[3]!, studentSection: sections.b },
  { studentCourseId: 6, studentGrade: mockGradeList[3]!, studentSection: sections.c },
  { studentCourseId: 7, studentGrade: mockGradeList[3]!, studentSection: sections.d },

  // 5to grado
  { studentCourseId: 8, studentGrade: mockGradeList[4]!, studentSection: sections.a },
  { studentCourseId: 9, studentGrade: mockGradeList[4]!, studentSection: sections.b },
  { studentCourseId: 10, studentGrade: mockGradeList[4]!, studentSection: sections.c },
  { studentCourseId: 11, studentGrade: mockGradeList[4]!, studentSection: sections.d },

  // 6to grado
  { studentCourseId: 12, studentGrade: mockGradeList[5]!, studentSection: sections.a },
  { studentCourseId: 13, studentGrade: mockGradeList[5]!, studentSection: sections.b },
  { studentCourseId: 14, studentGrade: mockGradeList[5]!, studentSection: sections.c },
  { studentCourseId: 15, studentGrade: mockGradeList[5]!, studentSection: sections.d },
]