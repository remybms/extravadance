import type { RoleUtilisateur } from '../generated/prisma/client.js';

export const NIVEAU_ROLE: Record<RoleUtilisateur, number> = {
  USER: 0,
  MEMBER: 1,
  BOARD: 2,
  PRESIDENT_TREASURER: 3,
};

export function aLeRoleMinimum(role: RoleUtilisateur, minimum: RoleUtilisateur): boolean {
  return NIVEAU_ROLE[role] >= NIVEAU_ROLE[minimum];
}