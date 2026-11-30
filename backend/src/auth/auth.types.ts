import type { Request } from 'express';
import type { RoleUtilisateur } from '../generated/prisma/client.js'

export interface CredentialsLogin {
  email: string;
  password: string;
}

export interface ConnectedUserDto {
  id: string;
  lastName: string;
  firstName: string;
  email: string;
  role: RoleUtilisateur;
}

export interface ReponseConnexionDto {
  accessToken: string;
  user: ConnectedUserDto;
}

export interface PayloadJwt {
  sub: string;
  email: string;
  role: RoleUtilisateur;
  scope: RoleUtilisateur;
}

export type AuthentifiedRequest = Request & { user?: PayloadJwt };

export interface ErrorFieldDto {
  field: string;
  message: string;
}
