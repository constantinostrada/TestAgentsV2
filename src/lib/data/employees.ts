import { Employee, CreateEmployeeInput, UpdateEmployeeInput } from '@/types/employee';
import { generateId } from '@/lib/utils';

const STORAGE_KEY = 'employees_data';

const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice.johnson@company.com',
    department: 'Engineering',
    role: 'Senior Engineer',
    status: 'active',
    joinedAt: '2021-03-15',
  },
  {
    id: '2',
    name: 'Bob Martinez',
    email: 'bob.martinez@company.com',
    department: 'Design',
    role: 'UX Designer',
    status: 'active',
    joinedAt: '2022-01-10',
  },
  {
    id: '3',
    name: 'Carol Williams',
    email: 'carol.williams@company.com',
    department: 'Marketing',
    role: 'Marketing Lead',
    status: 'inactive',
    joinedAt: '2020-07-22',
  },
  {
    id: '4',
    name: 'David Chen',
    email: 'david.chen@company.com',
    department: 'Sales',
    role: 'Account Executive',
    status: 'active',
    joinedAt: '2023-02-01',
  },
  {
    id: '5',
    name: 'Eva Rodriguez',
    email: 'eva.rodriguez@company.com',
    department: 'HR',
    role: 'HR Manager',
    status: 'active',
    joinedAt: '2019-11-05',
  },
  {
    id: '6',
    name: 'Frank Kim',
    email: 'frank.kim@company.com',
    department: 'Finance',
    role: 'Financial Analyst',
    status: 'inactive',
    joinedAt: '2021-08-18',
  },
  {
    id: '7',
    name: 'Grace Lee',
    email: 'grace.lee@company.com',
    department: 'Engineering',
    role: 'Frontend Developer',
    status: 'active',
    joinedAt: '2022-06-27',
  },
  {
    id: '8',
    name: 'Henry Park',
    email: 'henry.park@company.com',
    department: 'Operations',
    role: 'Operations Manager',
    status: 'active',
    joinedAt: '2020-04-14',
  },
  {
    id: '9',
    name: 'Iris Thompson',
    email: 'iris.thompson@company.com',
    department: 'Engineering',
    role: 'Backend Developer',
    status: 'inactive',
    joinedAt: '2021-12-01',
  },
  {
    id: '10',
    name: 'Jake Wilson',
    email: 'jake.wilson@company.com',
    department: 'Design',
    role: 'Product Designer',
    status: 'active',
    joinedAt: '2023-05-09',
  },
];

function loadEmployees(): Employee[] {
  if (typeof window === 'undefined') return INITIAL_EMPLOYEES;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as Employee[];
  } catch {
    // ignore
  }
  return INITIAL_EMPLOYEES;
}

function saveEmployees(employees: Employee[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
  } catch {
    // ignore
  }
}

export function getEmployees(): Employee[] {
  return loadEmployees();
}

export function createEmployee(input: CreateEmployeeInput): Employee {
  const employees = loadEmployees();
  const newEmployee: Employee = {
    ...input,
    id: generateId(),
    joinedAt: new Date().toISOString().split('T')[0],
  };
  saveEmployees([...employees, newEmployee]);
  return newEmployee;
}

export function updateEmployee(id: string, input: UpdateEmployeeInput): Employee | null {
  const employees = loadEmployees();
  const index = employees.findIndex((e) => e.id === id);
  if (index === -1) return null;
  const updated = { ...employees[index], ...input } as Employee;
  const newList = [...employees];
  newList[index] = updated;
  saveEmployees(newList);
  return updated;
}

export function deleteEmployee(id: string): boolean {
  const employees = loadEmployees();
  const filtered = employees.filter((e) => e.id !== id);
  if (filtered.length === employees.length) return false;
  saveEmployees(filtered);
  return true;
}
