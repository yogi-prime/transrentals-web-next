import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting redirect import...\n');

  const redirectsPath = path.join(__dirname, 'redirects-seed.json');

  if (!fs.existsSync(redirectsPath)) {
    console.error('redirects-seed.json not found!');
    console.log('   Run: node scripts/generate-redirects.js first');
    process.exit(1);
  }

  const redirectsData = JSON.parse(fs.readFileSync(redirectsPath, 'utf-8'));

  console.log(`Found ${redirectsData.length} redirects to import\n`);

  // Clear existing redirects (optional - comment out if you want to keep existing)
  console.log('Clearing existing redirects...');
  await prisma.redirect.deleteMany({});

  const batchSize = 100;
  let imported = 0;

  for (let i = 0; i < redirectsData.length; i += batchSize) {
    const batch = redirectsData.slice(i, i + batchSize);

    await prisma.redirect.createMany({
      data: batch,
      skipDuplicates: true,
    });

    imported += batch.length;
    console.log(`   Imported ${imported}/${redirectsData.length} redirects...`);
  }

  // Get statistics
  const stats = await prisma.redirect.groupBy({
    by: ['type'],
    _count: true,
  });

  console.log('\nImport complete!\n');
  console.log('Statistics:');
  console.log(`   Total redirects: ${imported}`);
  stats.forEach((s: { type: string; _count: number }) => {
    console.log(`   - ${s.type}: ${s._count}`);
  });

  // Sample redirects
  const samples = await prisma.redirect.findMany({
    take: 5,
    orderBy: { createdAt: 'desc' },
  });

  console.log('\nSample redirects:');
  samples.forEach((r: { fromPath: string; toPath: string }) => {
    console.log(`   ${r.fromPath} -> ${r.toPath}`);
  });
}

main()
  .catch((e) => {
    console.error('Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
