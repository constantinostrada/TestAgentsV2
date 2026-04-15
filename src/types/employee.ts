export type EmployeeStatus = 'active' | 'inactive';

export type Department =
  | 'Engineering'
  | 'Design'
  | 'Marketing'
  | 'Sales'
  | 'HR'
  | 'Finance'
  | 'Operations';

export const DEPARTMENTS: Department[] = [
  'Engineering',
  'Design',
  'Marketing',
  'Sales',
  'HR',
  'Finance',
  'Operations',
];

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: Department;
  role: string;
  status: EmployeeStatus;
  joinedAt: string;
  avatar?: string;
}

export interface EmployeeFilters {
  search: string;
  department: Department | '';
  status: EmployeeStatus | '';
}

export type CreateEmployeeInput = Omit<Employee, 'id' | 'joinedAt'>;
export type UpdateEmployeeInput = Partial<CreateEmployeeInput>;
