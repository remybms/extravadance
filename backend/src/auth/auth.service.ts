import {
    BadRequestException,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare } from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import type {
    CredentialsLogin,
    ErrorFieldDto,
    PayloadJwt,
    ReponseConnexionDto,
} from './auth.types.js';

const HASH_FACTICE =
    '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy';

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly jwtService: JwtService,
    ) { }

    async login(corps: unknown): Promise<ReponseConnexionDto> {
        const { email, password } = this.validateCredentials(corps);

        const user = await this.prisma.user.findUnique({
            where: { email },
        });

        const validPassword = await compare(
            password,
            user ? user.passwordHash : HASH_FACTICE
        );


        if (!user || !validPassword) {
            throw new UnauthorizedException({
                statusCode: 401,
                message: 'Identifiants incorrects',
                details: [],
            });
        }

        const payload: PayloadJwt = {
            sub: user.id,
            email: user.email,
            role: user.role,
            scope: user.role,
        };

        const accessToken = await this.jwtService.signAsync(payload);

        return {
            accessToken,
            user: {
                id: user.id,
                lastName: user.lastName,
                firstName: user.firstName,
                email: user.email,
                role: user.role,
            },
        };
    }

    private validateCredentials(corps: unknown): CredentialsLogin {
        const data =
            typeof corps === 'object' && corps !== null
                ? (corps as Record<string, unknown>)
                : {};

        const emailBrut = data.email;
        const passwordBrut = data.password;
        const details: ErrorFieldDto[] = [];

        const emailCleaned = typeof emailBrut === 'string' ? emailBrut.trim() : '';
        if (emailCleaned.length === 0) {
            details.push({
                field: 'email',
                message: "L'adresse email est obligatoire",
            });
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailCleaned)) {
            details.push({
                field: 'email',
                message: "L'adresse email est invalide",
            });
        }

        const password = typeof passwordBrut === 'string' ? passwordBrut : '';
        if (password.length === 0) {
            details.push({
                field: 'password',
                message: 'Le mot de passe est obligatoire',
            });
        }

        if (details.length > 0) {
            throw new BadRequestException({
                statusCode: 400,
                message: 'Bad Request',
                details,
            });
        }

        return {
            email: emailCleaned.toLowerCase(),
            password,
        };
    }
}
