import { Employee } from '@/types';

export const MOCK_EMPLOYEES: Employee[] = [
  {
    id: 'emp-001',
    name: 'Ana García',
    email: 'ana.garcia@empresa.com',
    department: 'Ingeniería',
    position: 'Desarrolladora Senior',
    status: 'active',
    createdAt: '2022-03-15T09:00:00.000Z',
  },
  {
    id: 'emp-002',
    name: 'Carlos Rodríguez',
    email: 'carlos.rodriguez@empresa.com',
    department: 'Producto',
    position: 'Product Manager',
    status: 'active',
    createdAt: '2021-07-20T09:00:00.000Z',
  },
  {
    id: 'emp-003',
    name: 'Laura Martínez',
    email: 'laura.martinez@empresa.com',
    department: 'Diseño',
    position: 'UX/UI Designer',
    status: 'active',
    createdAt: '2023-01-10T09:00:00.000Z',
  },
  {
    id: 'emp-004',
    name: 'Miguel Torres',
    email: 'miguel.torres@empresa.com',
    department: 'Recursos Humanos',
    position: 'HR Specialist',
    status: 'inactive',
    createdAt: '2020-11-05T09:00:00.000Z',
  },
  {
    id: 'emp-005',
    name: 'Sofia López',
    email: 'sofia.lopez@empresa.com',
    department: 'Ingeniería',
    position: 'QA Engineer',
    status: 'active',
    createdAt: '2022-09-01T09:00:00.000Z',
  },
];
