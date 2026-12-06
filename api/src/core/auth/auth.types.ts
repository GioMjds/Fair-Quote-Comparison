export type Role = 'homeowner' | 'contractor' | 'admin';
export const ROLES_LIST: Role[] = ['homeowner', 'contractor', 'admin'];

export interface AuthUser {
  id: string;
  role: Role;
}

export const USER_PROVISIONER = Symbol('USER_PROVISIONER');

export interface UserProvisioner {
  provision(input: { clerkId: string; email: string; role: Role }): Promise<AuthUser>;
}