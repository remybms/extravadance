import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { hash } from 'bcryptjs';
import { PrismaClient } from '../src/generated/prisma/client.js';
import type { RoleUtilisateur } from '../src/generated/prisma/client.js';

// Mot de passe commun à tous les comptes de test (développement uniquement)
const MOT_DE_PASSE_TEST = 'Password123!';

interface UtilisateurTest {
    email: string;
    firstName: string;
    lastName: string;
    role: RoleUtilisateur;
}

const UTILISATEURS_TEST: UtilisateurTest[] = [
    { email: 'utilisateur@asso.test', firstName: 'Ulysse', lastName: 'Utilisateur', role: 'USER' },
    { email: 'adherent@asso.test', firstName: 'Adèle', lastName: 'Adhérente', role: 'MEMBER' },
    { email: 'bureau@asso.test', firstName: 'Bruno', lastName: 'Bureau', role: 'BOARD' },
    { email: 'presidente@asso.test', firstName: 'Paula', lastName: 'Présidente', role: 'PRESIDENT_TREASURER' },
];

async function main() {
    if (process.env.NODE_ENV === 'production') {
        throw new Error('Seed de test interdit en production');
    }

    const adapter = new PrismaPg({
        connectionString: process.env.DATABASE_URL,
    });
    const prisma = new PrismaClient({ adapter });

    try {
        const passwordHash = await hash(MOT_DE_PASSE_TEST, 10);

        for (const utilisateur of UTILISATEURS_TEST) {
            // upsert : le seed peut être relancé sans créer de doublons
            await prisma.user.upsert({
                where: { email: utilisateur.email },
                update: {
                    firstName: utilisateur.firstName,
                    lastName: utilisateur.lastName,
                    role: utilisateur.role,
                    passwordHash,
                },
                create: {
                    ...utilisateur,
                    passwordHash,
                    emailVerifiedAt: new Date(),
                },
            });
            console.log(`OK ${utilisateur.role.padEnd(20)} ${utilisateur.email}`);
        }
    } finally {
        await prisma.$disconnect();
    }
}

main().catch((erreur) => {
    console.error(erreur);
    process.exit(1);
});