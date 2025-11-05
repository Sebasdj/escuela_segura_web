export interface User {
  userId: number
  username: string
  password: string
  staffId: number
}

export interface Module {
  moduleId: number
  module: string
}

export interface ModuleUser {
  moduleUserId: number
  moduleId: number
  userId: number
}