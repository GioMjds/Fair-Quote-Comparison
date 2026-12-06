import { Injectable, NotFoundException } from '@nestjs/common';
import type {
  AuthUser,
  Role,
  UserProvisioner,
} from '../../core/auth/auth.types.js';
import { UsersRepository } from './users.repository.js';

@Injectable()
export class UsersService implements UserProvisioner {
  constructor(private readonly usersRepository: UsersRepository) {}

  async provision(input: {
    clerkId: string;
    email: string;
    role: Role;
  }): Promise<AuthUser> {
    try {
      return await this.usersRepository.create(input);
    } catch (error) {
      const existing = await this.usersRepository.findByClerkId(input.clerkId);
      if (existing) return existing;
      throw error;
    }
  }

  async getMe(id: string) {
    const user = await this.usersRepository.findById(id);
    if (!user) throw new NotFoundException();
    return user;
  }
}
