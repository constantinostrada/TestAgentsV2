// Employee status
export type EmployeeStatus = 'active' | 'inactive';

// Department options
export type Department =
  | 'Engineering'
  | 'Product'
  | 'Design'
  | 'Marketing'
  | 'Sales'
  | 'HR'
  | 'Finance'
  | 'Operations';

// Core Employee model
export interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  department: Department;
  status: EmployeeStatus;
  avatar?: string;
  salary: number;
  createdAt: string; // ISO date string
  updatedAt: string;
}

// Form payload (id & timestamps managed internally)
export type EmployeeFormData = Omit<Employee, 'id' | 'createdAt' | 'updatedAt'>;

// Filters used in the employees table
export interface EmployeeFilters {
  search: string;
  status: EmployeeStatus | '';
  department: Department | '';
}

// Dashboard metric types
export interface EmployeeMetrics {
  total: number;
  active: number;
  inactive: number;
  byDepartment: DepartmentCount[];
  recentEmployees: Employee[];
}

export interface DepartmentCount {
  department: Department;
  count: number;
  percentage: number;
}
