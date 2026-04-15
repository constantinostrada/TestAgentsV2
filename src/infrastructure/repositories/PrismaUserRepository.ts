import type { PrismaClient } from '@prisma/generated';
import type { User } from '@/domain/entities/User';
import type {
  IUserRepository,
  CreateUserData,
  UpdateUserData,
} from '@/domain/repositories/IUserRepository';

export class PrismaUserRepository implements IUserRepository {
  constructor(private readonly db: PrismaClient) {}

  async findById(id: string): Promise<User | null> {
    return this.db.user.findUnique({ where: { id } });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.db.user.findUnique({ where: { email } });
  }

  async findAll(): Promise<User[]> {
    return this.db.user.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async create(data: CreateUserData): Promise<User> {
    return this.db.user.create({ data });
  }

  async update(id: string, data: UpdateUserData): Promise<User> {
    return this.db.user.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.db.user.delete({ where: { id } });
  }
}
