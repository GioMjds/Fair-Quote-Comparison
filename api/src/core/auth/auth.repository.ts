import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class AuthRepository {
  constructor(private readonly prisma: PrismaService) {}

  findByClerkId(clerkId: string) {
    return this.prisma.db.orm.public.User.select('id', 'role')
      .where({ clerkId })
      .first();
  }
}
