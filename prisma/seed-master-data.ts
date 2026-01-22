import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// ==========================================
// SERVICE PAYMENT CONFIG
// This is the only data NOT covered by existing seed scripts
// ==========================================
const servicePaymentConfigs = [
  {
    serviceSlug: 'bike-on-rent',
    gst: 18,
    platformFee: 49,
    advancePercentage: 100,
    securityDeposit: 2000,
  },
  {
    serviceSlug: 'self-drive-car-rentals',
    gst: 18,
    platformFee: 99,
    advancePercentage: 30,
    securityDeposit: 5000,
  },
  {
    serviceSlug: 'car-rental',
    gst: 5,
    platformFee: 99,
    advancePercentage: 20,
    securityDeposit: 0,
  },
  {
    serviceSlug: 'luxury-car-rental',
    gst: 5,
    platformFee: 199,
    advancePercentage: 30,
    securityDeposit: 0,
  },
  {
    serviceSlug: 'bus-rental',
    gst: 5,
    platformFee: 199,
    advancePercentage: 25,
    securityDeposit: 0,
  },
  {
    serviceSlug: 'truck-rental',
    gst: 18,
    platformFee: 99,
    advancePercentage: 20,
    securityDeposit: 0,
  },
  {
    serviceSlug: 'packers-and-movers',
    gst: 18,
    platformFee: 199,
    advancePercentage: 30,
    securityDeposit: 0,
  },
  {
    serviceSlug: 'equipment-rental',
    gst: 18,
    platformFee: 99,
    advancePercentage: 30,
    securityDeposit: 5000,
  },
];

// ==========================================
// MAIN SEED FUNCTION
// ==========================================
async function main() {
  console.log('🌱 Starting Service Payment Config Seed...\n');
  console.log('NOTE: This only seeds ServicePaymentConfig.');
  console.log('For other data, use the scripts in /scripts folder:\n');
  console.log('  node scripts/seed-locations-services.js  (Locations, Services, Trip Types)');
  console.log('  node scripts/seed-brands.js              (All Brands)');
  console.log('  node scripts/seed-vehicle-categories.js  (Truck/Packers/Equipment Categories)');
  console.log('  node scripts/seed-car-rental-data.js     (Car Rental Categories, Pricing, Routes)');
  console.log('  node scripts/seed-all-services-data.js   (Bus/Truck/Luxury/Equipment Models)');
  console.log('  node scripts/seed-route-packages.js      (Route Packages)\n');

  // Seed Service Payment Config
  console.log('💳 Seeding Service Payment Configs...');
  let configCount = 0;

  for (const config of servicePaymentConfigs) {
    const service = await prisma.service.findUnique({ where: { slug: config.serviceSlug } });
    if (service) {
      await prisma.servicePaymentConfig.upsert({
        where: { serviceId: service.id },
        update: {
          serviceName: service.name,
          gst: config.gst,
          platformFee: config.platformFee,
          advancePercentage: config.advancePercentage,
          securityDeposit: config.securityDeposit,
        },
        create: {
          serviceId: service.id,
          serviceName: service.name,
          gst: config.gst,
          platformFee: config.platformFee,
          advancePercentage: config.advancePercentage,
          securityDeposit: config.securityDeposit,
        },
      });
      console.log(`  ✅ ${service.name}: GST ${config.gst}%, Platform Fee ₹${config.platformFee}, Advance ${config.advancePercentage}%`);
      configCount++;
    } else {
      console.log(`  ⚠️  Service not found: ${config.serviceSlug} (run seed-locations-services.js first)`);
    }
  }

  console.log(`\n✨ Service Payment Config seed completed! (${configCount} configs)`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
