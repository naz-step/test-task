export type EmployeeRole =
  | 'Administrator'
  | 'Analyst'
  | 'Designer'
  | 'Engineer'
  | 'Manager'
  | 'Specialist'

export type EmployeeSortField = 'role' | 'department'

export type Employee = {
  id: number
  firstName: string
  lastName: string
  email: string
  role: EmployeeRole
  department: string
}

export type EmployeeFilters = {
  search: string
  departments: string[]
  role: EmployeeRole | ''
}

export type EmployeeQuery = EmployeeFilters & {
  page: number
  pageSize: number
  sortField?: EmployeeSortField
  sortDirection?: 'asc' | 'desc'
}

export type EmployeeResponse = {
  rows: Employee[]
  total: number
  departments: string[]
  roles: EmployeeRole[]
}
