import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.music.deleteMany({}); // Nettoie la table avant d'ajouter de nouvelles données.
  
  await prisma.music.createMany({
    data: [
      { title: 'scarface', artist: 'BOOBA' },
      { title: 'overbooking', artist: 'L2b' },
      { title: 'adriano', artist: 'niska' },
    ],
  });
  console.log('Données initiales ajoutées avec succès.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });