import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/prisma/prisma.service.js';
import type { Role } from '../../core/auth/auth.types.js';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  private get users() {
    return this.prisma.db.orm.public.User;
  }

  findByClerkId(clerkId: string) {
    return this.users.select('id', 'role').where({ clerkId }).first();
  }

  findById(id: string) {
    return this.users.select('id', 'role').where({ id }).first();
  }

  create(input: { clerkId: string; email: string; role: Role }) {
    return this.users.select('id', 'role').create(input);
  }
}
