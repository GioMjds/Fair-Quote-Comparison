import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Inject,
  Injectable,
  Logger,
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
  private readonly logger = new Logger(ClerkAuthGuard.name);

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
    if (!header?.startsWith('Bearer ')) {
      this.logger.warn('Rejected: missing bearer token');
      throw new UnauthorizedException();
    }
    const token = header.slice(7);

    let clerkId: string;
    try {
      const payload = await verifyToken(token, {
        secretKey: this.config.get('CLERK_SECRET_KEY'),
        authorizedParties: this.config.get('CLERK_AUTHORIZED_PARTIES'),
      });
      clerkId = payload.sub;
    } catch (error) {
      // Only the Clerk reason code is logged, never the token or its claims.
      const reason = (error as { reason?: string }).reason ?? 'unknown';
      this.logger.warn(`Rejected: token verification failed (${reason})`);
      throw new UnauthorizedException();
    }

    const existing = await this.authRepo.findByClerkId(clerkId);
    if (existing) {
      req.user = existing;
      return true;
    }

    req.user = await this.provisionFromClerk(clerkId);
    this.logger.log(
      `Provisioned user ${req.user.id} with role ${req.user.role}`,
    );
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

    if (!email || !role || !ROLES_LIST.includes(role)) {
      this.logger.warn(
        `Rejected: cannot provision (email present: ${!!email}, valid role: ${!!role && ROLES_LIST.includes(role)})`,
      );
      throw new ForbiddenException();
    }
    return this.provisioner.provision({ clerkId, email, role });
  }
}
