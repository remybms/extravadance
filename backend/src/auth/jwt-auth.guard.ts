import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { obtenirConfigurationJwt } from './auth.config.js';
import type { PayloadJwt, AuthentifiedRequest } from './auth.types.js';
import { CLE_ROUTE_PUBLIQUE } from './public.decorator.js';
import { NIVEAU_ROLE } from './roles.config.js';

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(
        private readonly jwtService: JwtService,
        private readonly reflector: Reflector,
    ) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const estPublique = this.reflector.getAllAndOverride<boolean>(
            CLE_ROUTE_PUBLIQUE,
            [context.getHandler(), context.getClass()],
        );
        if (estPublique) {
            return true;
        }

        const request = context.switchToHttp().getRequest<AuthentifiedRequest>();
        const headerAuth = request.headers.authorization;
        const correspondance =
            typeof headerAuth === 'string'
                ? /^Bearer\s+(\S+)$/i.exec(headerAuth.trim())
                : null;

        if (!correspondance) {
            throw new UnauthorizedException({
                statusCode: 401,
                message: 'Unauthorized',
                details: [],
            });
        }

        try {
            const payload = await this.jwtService.verifyAsync<PayloadJwt>(
                correspondance[1],
                {
                    secret: obtenirConfigurationJwt().secret,
                },
            );

            if (
                typeof payload.sub !== 'string' ||
                payload.sub.length <= 0 ||
                typeof payload.email !== 'string' ||
                typeof payload.role !== 'string' ||
                !Object.hasOwn(NIVEAU_ROLE, payload.role)
            ) {
                throw new Error('Payload JWT invalide');
            }

            request.user = {
                sub: payload.sub,
                email: payload.email,
                role: payload.role,
                scope: payload.scope ?? payload.role,
            };
            return true;
        } catch {
            throw new UnauthorizedException({
                statusCode: 401,
                message: 'Unauthorized',
                details: [],
            });
        }
    }
}
