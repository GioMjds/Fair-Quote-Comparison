import { Injectable, type OnModuleDestroy } from '@nestjs/common';
import { db } from '../../../prisma/db.js';

// The single database client. Only module repositories use it.
@Injectable()
export class PrismaService implements OnModuleDestroy {
  readonly db = db;

  async onModuleDestroy() {
    await this.db.close();
  }
}
