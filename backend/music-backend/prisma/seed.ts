import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.music.deleteMany({}); 
  
  await prisma.music.createMany({
    data: [
      { title: 'sarface', artist: 'BOOBA' },
      { title: 'adriano', artist: 'niska' },
      { title: 'amies d enfances', artist: 'l2b' },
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