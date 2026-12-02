// src/auth/roles.guard.ts
import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { RoleUtilisateur } from '../generated/prisma/client.js';
import type { AuthentifiedRequest } from './auth.types.js';
import { CLE_ROLE_MINIMUM } from './roles.decorator.js';
import { aLeRoleMinimum } from './roles.config.js';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roleMinimum = this.reflector.getAllAndOverride<RoleUtilisateur | undefined>(
      CLE_ROLE_MINIMUM,
      [context.getHandler(), context.getClass()],
    );
    if (!roleMinimum) {
      return true;
    }

    const request = context.switchToHttp().getRequest<AuthentifiedRequest>();
    const role = request.user?.role;

    if (!role || !aLeRoleMinimum(role, roleMinimum)) {
      throw new ForbiddenException({
        statusCode: 403,
        message: 'Forbidden',
        details: [],
      });
    }
    return true;
  }
}