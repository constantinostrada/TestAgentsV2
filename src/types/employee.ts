export type EmploymentStatus = 'active' | 'inactive' | 'on_leave';
export type Department =
  | 'Engineering'
  | 'Marketing'
  | 'Sales'
  | 'HR'
  | 'Finance'
  | 'Operations'
  | 'Design'
  | 'Legal';

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: Department;
  position: string;
  status: EmploymentStatus;
  startDate: string; // ISO date string
  salary: number;
}

export type EmployeeFormData = Omit<Employee, 'id'>;
