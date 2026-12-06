import { Global, Module } from '@nestjs/common';
import { USER_PROVISIONER } from '../../core/auth/auth.types.js';
import { UsersRepository } from './users.repository.js';
import { UsersService } from './users.service.js';
import { UsersController } from './users.controller.js';

@Global()
@Module({
  providers: [
    UsersRepository,
    UsersService,
    { provide: USER_PROVISIONER, useExisting: UsersService },
  ],
  exports: [USER_PROVISIONER],
  controllers: [UsersController],
})
export class UsersModule {}
