import { Controller, Get } from '@nestjs/common';
import { CurrentUser } from '../../core/auth/current-user.decorator.js';
import { UsersService } from './users.service.js';
import type { AuthUser } from '../../core/auth/auth.types.js';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  me(@CurrentUser() user: AuthUser) {
    return this.usersService.getMe(user.id);
  }
}
