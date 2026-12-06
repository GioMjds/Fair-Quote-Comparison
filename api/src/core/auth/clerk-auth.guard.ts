import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthRepository } from './auth.repository.js';
import { ConfigService } from '@nestjs/config';
import { Env } from '../config/env.js';
import {
  AuthUser,
  Role,
  ROLES_LIST,
  USER_PROVISIONER,
  type UserProvisioner,
} from './auth.types.js';
import { IS_PUBLIC } from './decorators.js';
import { createClerkClient, verifyToken } from '@clerk/backend';

@Injectable()
export class ClerkAuthGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly authRepo: AuthRepository,
    private readonly config: ConfigService<Env, true>,
    @Inject(USER_PROVISIONER) private readonly provisioner: UserProvisioner,
  ) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, [
      ctx.getHandler(),
      ctx.getClass(),
    ]);
    if (isPublic) return true;

    const req = ctx.switchToHttp().getRequest();
    const header: string | undefined = req.headers['authorization'];
    if (!header?.startsWith('Bearer ')) throw new UnauthorizedException();
    const token = header.slice(7);

    let clerkId: string;
    try {
      const payload = await verifyToken(token, {
        secretKey: this.config.get('CLERK_SECRET_KEY'),
        authorizedParties: this.config.get('CLERK_AUTHORIZED_PARTIES'),
      });
      clerkId = payload.sub;
    } catch {
      throw new UnauthorizedException();
    }

    const existing = await this.authRepo.findByClerkId(clerkId);
    if (existing) {
      req.user = existing;
      return true;
    }

    req.user = await this.provisionFromClerk(clerkId);
    return true;
  }

  private async provisionFromClerk(clerkId: string): Promise<AuthUser> {
    const clerk = createClerkClient({
      secretKey: this.config.get('CLERK_SECRET_KEY'),
    });
    const cu = await clerk.users.getUser(clerkId);

    const email = cu.emailAddresses.find(
      (e) => e.id === cu.primaryEmailAddressId,
    )?.emailAddress;
    const role = cu.publicMetadata['role'] as Role | undefined;

    if (!email || !role || !ROLES_LIST.includes(role))
      throw new ForbiddenException();
    return this.provisioner.provision({ clerkId, email, role });
  }
}
