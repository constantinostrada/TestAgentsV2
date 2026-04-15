import type { Employee, EmployeeWithUser } from '../entities/Employee';

export interface CreateEmployeeData {
  firstName: string;
  lastName: string;
  position: string;
  department: string;
  hireDate: Date;
  userId: string;
}

export interface UpdateEmployeeData {
  firstName?: string;
  lastName?: string;
  position?: string;
  department?: string;
  hireDate?: Date;
}

export interface IEmployeeRepository {
  findById(id: string): Promise<Employee | null>;
  findByIdWithUser(id: string): Promise<EmployeeWithUser | null>;
  findByUserId(userId: string): Promise<Employee | null>;
  findAll(): Promise<Employee[]>;
  findAllWithUsers(): Promise<EmployeeWithUser[]>;
  create(data: CreateEmployeeData): Promise<Employee>;
  update(id: string, data: UpdateEmployeeData): Promise<Employee>;
  delete(id: string): Promise<void>;
}
