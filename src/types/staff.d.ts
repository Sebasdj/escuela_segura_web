
export interface Staff {
  staffId: number
  name: string
  lastName: string
  staffType: StaffType
  staffState: StaffState
}

export interface StaffRole {
  staffRoleId: number
  staffRole: string
}


export interface StaffState {
  staffStateId: number
  staffState: string
}

