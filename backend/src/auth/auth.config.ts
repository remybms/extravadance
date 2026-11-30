import type { JwtSignOptions } from '@nestjs/jwt';

export interface ConfigurationJwt {
  secret: string;
  expiresIn: NonNullable<JwtSignOptions['expiresIn']>;
}

export function obtenirConfigurationJwt(): ConfigurationJwt {
  const secret = process.env.JWT_SECRET?.trim();
  if (!secret) {
    throw new Error(
      'La variable JWT_SECRET est absente : copiez backend/.env.example en backend/.env.',
    );
  }

  const dureeBrute = process.env.JWT_EXPIRES_IN?.trim() || '8h';
  if (/^\d+$/.test(dureeBrute)) {
    const secondes = Number(dureeBrute);
    if (!Number.isSafeInteger(secondes) || secondes <= 0) {
      throw new Error('La variable JWT_EXPIRES_IN est invalide.');
    }
    return { secret, expiresIn: secondes };
  }

  if (!/^\d+(ms|s|m|h|d|w|y)$/i.test(dureeBrute)) {
    throw new Error('La variable JWT_EXPIRES_IN est invalide.');
  }

  return {
    secret,
    expiresIn: dureeBrute as NonNullable<JwtSignOptions['expiresIn']>,
  };
}
