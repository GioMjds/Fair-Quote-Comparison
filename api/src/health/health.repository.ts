import { Injectable } from '@nestjs/common';
import { PrismaService } from '../core/prisma/prisma.service.js';

@Injectable()
export class HealthRepository {
  constructor(private readonly prisma: PrismaService) {}

  // Cheapest real round trip to Postgres.
  async ping() {
    await this.prisma.db.orm.public.User.select('id').limit(1).all();
  }
}
