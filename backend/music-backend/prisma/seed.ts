import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  
  await prisma.music.deleteMany({});

  await prisma.music.createMany({
    data: [
      { title: 'Bohemian Rhapsody', artist: 'Queen' },
      { title: 'Stairway to Heaven', artist: 'Led Zeppelin' },
      { title: 'Hotel California', artist: 'Eagles' },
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