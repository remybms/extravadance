import { SetMetadata } from '@nestjs/common';
import type { RoleUtilisateur } from '../generated/prisma/client.js';

export const CLE_ROLE_MINIMUM = 'roleMinimum';

export const RoleMinimum = (role: RoleUtilisateur) => SetMetadata(CLE_ROLE_MINIMUM, role);
