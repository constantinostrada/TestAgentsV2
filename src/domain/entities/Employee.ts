import type { User } from './User';

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  position: string;
  department: string;
  hireDate: Date;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface EmployeeWithUser extends Employee {
  user: User;
}
