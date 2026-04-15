import {
  Department,
  Employee,
  EmployeeFilters,
  EmployeeMetrics,
  DepartmentCount,
} from '@/types/employee';

// ─── Mock dataset ───────────────────────────────────────────────────────────

export const employees: Employee[] = [
  {
    id: '1',
    name: 'Alice Martínez',
    email: 'alice.martinez@company.com',
    role: 'Senior Engineer',
    department: 'Engineering',
    status: 'active',
    salary: 95000,
    createdAt: '2023-01-15T10:00:00Z',
    updatedAt: '2024-03-10T08:30:00Z',
  },
  {
    id: '2',
    name: 'Carlos Vega',
    email: 'carlos.vega@company.com',
    role: 'Product Manager',
    department: 'Product',
    status: 'active',
    salary: 88000,
    createdAt: '2023-02-20T09:00:00Z',
    updatedAt: '2024-04-01T12:00:00Z',
  },
  {
    id: '3',
    name: 'Sofía Ruiz',
    email: 'sofia.ruiz@company.com',
    role: 'UX Designer',
    department: 'Design',
    status: 'active',
    salary: 78000,
    createdAt: '2023-03-05T08:00:00Z',
    updatedAt: '2024-02-15T10:00:00Z',
  },
  {
    id: '4',
    name: 'Diego López',
    email: 'diego.lopez@company.com',
    role: 'Sales Executive',
    department: 'Sales',
    status: 'inactive',
    salary: 65000,
    createdAt: '2023-04-10T11:00:00Z',
    updatedAt: '2024-01-20T14:00:00Z',
  },
  {
    id: '5',
    name: 'Valentina Torres',
    email: 'valentina.torres@company.com',
    role: 'Marketing Lead',
    department: 'Marketing',
    status: 'active',
    salary: 82000,
    createdAt: '2023-05-18T09:30:00Z',
    updatedAt: '2024-03-22T09:00:00Z',
  },
  {
    id: '6',
    name: 'Andrés Flores',
    email: 'andres.flores@company.com',
    role: 'HR Specialist',
    department: 'HR',
    status: 'active',
    salary: 62000,
    createdAt: '2023-06-01T08:00:00Z',
    updatedAt: '2024-04-05T10:30:00Z',
  },
  {
    id: '7',
    name: 'Lucía Herrera',
    email: 'lucia.herrera@company.com',
    role: 'Financial Analyst',
    department: 'Finance',
    status: 'inactive',
    salary: 74000,
    createdAt: '2023-07-12T10:00:00Z',
    updatedAt: '2024-02-28T11:00:00Z',
  },
  {
    id: '8',
    name: 'Mateo Gómez',
    email: 'mateo.gomez@company.com',
    role: 'Backend Engineer',
    department: 'Engineering',
    status: 'active',
    salary: 90000,
    createdAt: '2023-08-22T09:00:00Z',
    updatedAt: '2024-04-10T08:00:00Z',
  },
  {
    id: '9',
    name: 'Isabella Ramírez',
    email: 'isabella.ramirez@company.com',
    role: 'Operations Manager',
    department: 'Operations',
    status: 'active',
    salary: 86000,
    createdAt: '2023-09-07T11:00:00Z',
    updatedAt: '2024-03-30T15:00:00Z',
  },
  {
    id: '10',
    name: 'Sebastián Castro',
    email: 'sebastian.castro@company.com',
    role: 'Frontend Engineer',
    department: 'Engineering',
    status: 'active',
    salary: 87000,
    createdAt: '2024-01-08T09:00:00Z',
    updatedAt: '2024-04-12T10:00:00Z',
  },
  {
    id: '11',
    name: 'Camila Ortega',
    email: 'camila.ortega@company.com',
    role: 'Product Designer',
    department: 'Design',
    status: 'active',
    salary: 76000,
    createdAt: '2024-02-14T08:30:00Z',
    updatedAt: '2024-04-11T09:30:00Z',
  },
  {
    id: '12',
    name: 'Felipe Morales',
    email: 'felipe.morales@company.com',
    role: 'Sales Representative',
    department: 'Sales',
    status: 'active',
    salary: 58000,
    createdAt: '2024-03-01T10:00:00Z',
    updatedAt: '2024-04-13T11:00:00Z',
  },
];

// ─── Query helpers ───────────────────────────────────────────────────────────

/** Return a filtered copy of the employee list */
export function filterEmployees(filters: Partial<EmployeeFilters>): Employee[] {
  return employees.filter((emp) => {
    if (filters.status && emp.status !== filters.status) return false;
    if (filters.department && emp.department !== filters.department) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      return (
        emp.name.toLowerCase().includes(q) ||
        emp.email.toLowerCase().includes(q) ||
        emp.role.toLowerCase().includes(q)
      );
    }
    return true;
  });
}

/** Find a single employee by id */
export function getEmployeeById(id: string): Employee | undefined {
  return employees.find((e) => e.id === id);
}

// ─── Dashboard metrics ───────────────────────────────────────────────────────

/** Compute dashboard metrics from the current employee list */
export function getEmployeeMetrics(): EmployeeMetrics {
  const total = employees.length;
  const active = employees.filter((e) => e.status === 'active').length;
  const inactive = total - active;

  // Count by department
  const deptMap = new Map<Department, number>();
  for (const emp of employees) {
    deptMap.set(emp.department, (deptMap.get(emp.department) ?? 0) + 1);
  }

  const byDepartment: DepartmentCount[] = Array.from(deptMap.entries())
    .map(([department, count]) => ({
      department,
      count,
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count);

  // Last 3 added (sorted by createdAt desc)
  const recentEmployees = [...employees]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);

  return { total, active, inactive, byDepartment, recentEmployees };
}

/** All unique departments present in the dataset */
export function getUniqueDepartments(): Department[] {
  return Array.from(new Set(employees.map((e) => e.department))).sort();
}
