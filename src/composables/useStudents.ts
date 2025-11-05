// composables/useStudents.ts
import { ref } from 'vue'
import { getStudents, updateStudent, deleteStudent, createStudent } from '@/service/studentService'
import type { Student } from '@/types/student'

export function useStudents() {
  const students = ref<Student[]>([])
  const isLoading = ref(false)

  async function fetchStudents() {
    isLoading.value = true
    students.value = await getStudents()
    isLoading.value = false
  }

  async function addStudent(data: Student) {
    const newStudent = await createStudent(data)
    students.value.push(newStudent)
  }

  async function editStudent(studentId: number, data: Student) {
    const updated = await updateStudent(studentId, data)
    const index = students.value.findIndex(s => s.studentId === updated.studentId)
    if (index !== -1) students.value[index] = updated
  }

  async function removeStudent(id: number) {
    await deleteStudent(id)
    students.value = students.value.filter(s => s.studentId !== id)
  }

  return { students, isLoading, fetchStudents, addStudent, editStudent, removeStudent }
}
