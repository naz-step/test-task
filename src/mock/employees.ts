import type { Employee, EmployeeRole } from '../types/employee'

const firstNames = [
  'Maya',
  'Ethan',
  'Sofia',
  'Noah',
  'Ava',
  'Liam',
  'Iris',
  'Lucas',
  'Nora',
  'Milo',
]

const lastNames = [
  'Stone',
  'Carter',
  'Reed',
  'Morgan',
  'Bennett',
  'Hayes',
  'Foster',
  'Price',
  'Brooks',
  'Quinn',
]

const departments = [
  'Engineering',
  'Design',
  'Product',
  'Sales',
  'Marketing',
  'Finance',
  'People Ops',
  'Support',
  'Legal',
  'Operations',
]

const roles: EmployeeRole[] = [
  'Administrator',
  'Analyst',
  'Designer',
  'Engineer',
  'Manager',
  'Specialist',
]

export const employees: Employee[] = Array.from({ length: 100 }, (_, index) => {
  const firstName = firstNames[index % firstNames.length]
  const lastName = lastNames[(index * 3) % lastNames.length]
  const department = departments[(index * 7) % departments.length]
  const role = roles[(index * 5) % roles.length]
  const id = index + 1

  return {
    id,
    firstName,
    lastName,
    email: `${firstName}.${lastName}${id}@company.test`.toLowerCase(),
    role,
    department,
  }
})
