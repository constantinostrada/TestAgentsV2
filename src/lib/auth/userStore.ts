import { hashPassword } from './password';

export type UserRole = 'admin' | 'manager' | 'employee';

export interface StoredUser {
  id: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  name: string;
}

export interface SafeUser {
  id: string;
  email: string;
  role: UserRole;
  name: string;
}

// Module-level singleton — seeded once per server process
let users: StoredUser[] | null = null;

async function seedUsers(): Promise<StoredUser[]> {
  const adminEmail =
    process.env.ADMIN_EMAIL ?? 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD ?? 'admin123';

  return [
    {
      id: 'usr_admin_001',
      email: adminEmail,
      passwordHash: await hashPassword(adminPassword),
      role: 'admin',
      name: 'Admin User',
    },
    {
      id: 'usr_manager_001',
      email: 'manager@example.com',
      passwordHash: await hashPassword('manager123'),
      role: 'manager',
      name: 'Manager User',
    },
    {
      id: 'usr_employee_001',
      email: 'employee@example.com',
      passwordHash: await hashPassword('employee123'),
      role: 'employee',
      name: 'Employee User',
    },
  ];
}

async function getUsers(): Promise<StoredUser[]> {
  if (!users) {
    users = await seedUsers();
  }
  return users;
}

export async function findUserByEmail(
  email: string
): Promise<StoredUser | undefined> {
  const all = await getUsers();
  return all.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export async function findUserById(
  id: string
): Promise<StoredUser | undefined> {
  const all = await getUsers();
  return all.find((u) => u.id === id);
}

export function toSafeUser(user: StoredUser): SafeUser {
  return {
    id: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
  };
}
