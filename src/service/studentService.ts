import axios from "axios"

import type { Student } from "../types/student"


// mock
import { mockStudents } from "../mocks/students.mock"

const apiClient = axios.create({
  baseURL: 'https://api.example.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getStudents = async () => {
  // const response = await apiClient.get('/students');
  return mockStudents;
};

export const getStudentById = async (id: number) => {
  const response = await apiClient.get(`/students/${id}`);
  return response.data;
};

export const createStudent = async (student: Student) => {
  const response = await apiClient.post('/students', student);
  return response.data;
};

export const updateStudent = async (id: number, student: Student) => {
  const response = await apiClient.put(`/students/${id}`, student);
  return response.data;
};

export const deleteStudent = async (id: number) => {
  const response = await apiClient.delete(`/students/${id}`);
  return response.data;
};

