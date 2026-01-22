const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Vehicle category definitions with pricing per km (based on Savaari, Revv competitor analysis)
// Pricing: Hatchback ~10/km, Sedan ~12/km, SUV ~15/km, Innova ~16-18/km, Tempo ~22-25/km
const CATEGORY_PRICING = {
  'hatchback': 10,
  'sedan': 12,
  'swift-dzire': 12,
  'dzire': 12,
  'toyota-etios': 13,
  'etios': 13,
  'suv': 15,
  'ertiga': 14,
  'innova': 16,
  'innova-crysta': 18,
  'crysta': 18,
  'tempo-traveller-12': 22,
  'tempo-traveller-17': 25,
  'tempo-traveller': 22,
  'economy': 10,
  'mini': 10,
  'compact': 11,
  'premium-sedan': 14,
  'muv': 15,
  'luxury': 20,
};

// Default pricing by name patterns
function getPricePerKm(category) {
  const slug = category.slug?.toLowerCase() || '';
  const name = category.name?.toLowerCase() || '';

  // Check slug first
  if (CATEGORY_PRICING[slug]) return CATEGORY_PRICING[slug];

  // Check name patterns
  if (name.includes('hatchback') || name.includes('economy') || name.includes('mini')) return 10;
  if (name.includes('sedan') || name.includes('dzire') || name.includes('etios')) return 12;
  if (name.includes('suv') || name.includes('ertiga')) return 15;
  if (name.includes('crysta')) return 18;
  if (name.includes('innova')) return 16;
  if (name.includes('tempo') && name.includes('17')) return 25;
  if (name.includes('tempo')) return 22;
  if (name.includes('luxury')) return 20;

  // Default
  return 12;
}

// Major City-to-City Routes (based on Savaari/Gozo pricing research)
const ROUTES = [
  // Gujarat Routes
  { from: 'LOC_35', to: 'LOC_465', fromName: 'Ahmedabad', toName: 'Surat', km: 265, duration: '4h 30m', toll: 200, isPopular: true },
  { from: 'LOC_35', to: 'LOC_498', fromName: 'Ahmedabad', toName: 'Vadodara', km: 110, duration: '2h', toll: 100, isPopular: true },
  { from: 'LOC_35', to: 'LOC_402', fromName: 'Ahmedabad', toName: 'Rajkot', km: 220, duration: '3h 30m', toll: 150, isPopular: true },
  { from: 'LOC_465', to: 'LOC_498', fromName: 'Surat', toName: 'Vadodara', km: 155, duration: '2h 30m', toll: 100, isPopular: false },
  { from: 'LOC_498', to: 'LOC_402', fromName: 'Vadodara', toName: 'Rajkot', km: 235, duration: '4h', toll: 150, isPopular: false },

  // Delhi-NCR Routes
  { from: 'LOC_150', to: 'LOC_34', fromName: 'Delhi', toName: 'Agra', km: 230, duration: '4h', toll: 700, isPopular: true },
  { from: 'LOC_150', to: 'LOC_221', fromName: 'Delhi', toName: 'Jaipur', km: 280, duration: '5h', toll: 600, isPopular: true },
  { from: 'LOC_150', to: 'LOC_120', fromName: 'Delhi', toName: 'Chandigarh', km: 250, duration: '4h 30m', toll: 500, isPopular: true },
  { from: 'LOC_150', to: 'LOC_298', fromName: 'Delhi', toName: 'Lucknow', km: 550, duration: '8h', toll: 1200, isPopular: false },
  { from: 'LOC_34', to: 'LOC_221', fromName: 'Agra', toName: 'Jaipur', km: 240, duration: '4h 30m', toll: 400, isPopular: true },

  // Rajasthan Routes
  { from: 'LOC_221', to: 'LOC_238', fromName: 'Jaipur', toName: 'Jodhpur', km: 340, duration: '5h 30m', toll: 400, isPopular: true },
  { from: 'LOC_221', to: 'LOC_488', fromName: 'Jaipur', toName: 'Udaipur', km: 395, duration: '6h', toll: 350, isPopular: true },
  { from: 'LOC_238', to: 'LOC_488', fromName: 'Jodhpur', toName: 'Udaipur', km: 250, duration: '4h', toll: 200, isPopular: false },

  // Maharashtra Routes
  { from: 'LOC_332', to: 'LOC_392', fromName: 'Mumbai', toName: 'Pune', km: 150, duration: '3h', toll: 350, isPopular: true },
  { from: 'LOC_332', to: 'LOC_184', fromName: 'Mumbai', toName: 'Goa', km: 590, duration: '10h', toll: 800, isPopular: true },
  { from: 'LOC_392', to: 'LOC_184', fromName: 'Pune', toName: 'Goa', km: 460, duration: '8h', toll: 600, isPopular: false },

  // Karnataka Routes
  { from: 'LOC_72', to: 'LOC_335', fromName: 'Bangalore', toName: 'Mysore', km: 145, duration: '3h', toll: 150, isPopular: true },
  { from: 'LOC_72', to: 'LOC_184', fromName: 'Bangalore', toName: 'Goa', km: 560, duration: '10h', toll: 700, isPopular: false },
  { from: 'LOC_72', to: 'LOC_124', fromName: 'Bangalore', toName: 'Chennai', km: 350, duration: '6h', toll: 500, isPopular: true },

  // Hyderabad Routes
  { from: 'LOC_212', to: 'LOC_72', fromName: 'Hyderabad', toName: 'Bangalore', km: 570, duration: '8h', toll: 800, isPopular: true },
  { from: 'LOC_212', to: 'LOC_124', fromName: 'Hyderabad', toName: 'Chennai', km: 630, duration: '9h', toll: 700, isPopular: false },
];

// Airport Transfer Routes
const AIRPORT_ROUTES = [
  // Ahmedabad Airport Transfers
  { from: 'LOC_523', to: 'LOC_35', fromName: 'Ahmedabad Airport', toName: 'Ahmedabad City', km: 15, duration: '30m', toll: 0, isPopular: true, airportSurcharge: 150 },
  { from: 'LOC_523', to: 'LOC_498', fromName: 'Ahmedabad Airport', toName: 'Vadodara', km: 115, duration: '2h', toll: 100, isPopular: true, airportSurcharge: 150 },
  { from: 'LOC_523', to: 'LOC_402', fromName: 'Ahmedabad Airport', toName: 'Rajkot', km: 225, duration: '3h 30m', toll: 150, isPopular: false, airportSurcharge: 150 },

  // Surat Airport Transfers
  { from: 'LOC_540', to: 'LOC_465', fromName: 'Surat Airport', toName: 'Surat City', km: 12, duration: '25m', toll: 0, isPopular: true, airportSurcharge: 100 },
  { from: 'LOC_540', to: 'LOC_498', fromName: 'Surat Airport', toName: 'Vadodara', km: 160, duration: '2h 45m', toll: 100, isPopular: false, airportSurcharge: 100 },

  // Delhi IGI Airport Transfers
  { from: 'LOC_516', to: 'LOC_150', fromName: 'Delhi Airport', toName: 'Delhi City', km: 20, duration: '45m', toll: 100, isPopular: true, airportSurcharge: 200 },
  { from: 'LOC_516', to: 'LOC_34', fromName: 'Delhi Airport', toName: 'Agra', km: 220, duration: '4h', toll: 700, isPopular: true, airportSurcharge: 200 },
  { from: 'LOC_516', to: 'LOC_221', fromName: 'Delhi Airport', toName: 'Jaipur', km: 275, duration: '5h', toll: 600, isPopular: true, airportSurcharge: 200 },
  { from: 'LOC_516', to: 'LOC_120', fromName: 'Delhi Airport', toName: 'Chandigarh', km: 265, duration: '5h', toll: 500, isPopular: false, airportSurcharge: 200 },

  // Mumbai Airport Transfers
  { from: 'LOC_517', to: 'LOC_332', fromName: 'Mumbai Airport', toName: 'Mumbai City', km: 25, duration: '1h', toll: 50, isPopular: true, airportSurcharge: 200 },
  { from: 'LOC_517', to: 'LOC_392', fromName: 'Mumbai Airport', toName: 'Pune', km: 155, duration: '3h', toll: 350, isPopular: true, airportSurcharge: 200 },

  // Pune Airport Transfers
  { from: 'LOC_522', to: 'LOC_392', fromName: 'Pune Airport', toName: 'Pune City', km: 12, duration: '30m', toll: 0, isPopular: true, airportSurcharge: 100 },
  { from: 'LOC_522', to: 'LOC_332', fromName: 'Pune Airport', toName: 'Mumbai', km: 150, duration: '3h', toll: 350, isPopular: true, airportSurcharge: 100 },

  // Bangalore Airport Transfers
  { from: 'LOC_518', to: 'LOC_72', fromName: 'Bangalore Airport', toName: 'Bangalore City', km: 45, duration: '1h 30m', toll: 150, isPopular: true, airportSurcharge: 200 },
  { from: 'LOC_518', to: 'LOC_335', fromName: 'Bangalore Airport', toName: 'Mysore', km: 175, duration: '4h', toll: 200, isPopular: true, airportSurcharge: 200 },

  // Chennai Airport Transfers
  { from: 'LOC_519', to: 'LOC_124', fromName: 'Chennai Airport', toName: 'Chennai City', km: 22, duration: '45m', toll: 50, isPopular: true, airportSurcharge: 150 },

  // Jaipur Airport Transfers
  { from: 'LOC_524', to: 'LOC_221', fromName: 'Jaipur Airport', toName: 'Jaipur City', km: 12, duration: '30m', toll: 0, isPopular: true, airportSurcharge: 100 },
  { from: 'LOC_524', to: 'LOC_34', fromName: 'Jaipur Airport', toName: 'Agra', km: 245, duration: '4h 30m', toll: 400, isPopular: false, airportSurcharge: 100 },

  // Hyderabad Airport Transfers
  { from: 'LOC_520', to: 'LOC_212', fromName: 'Hyderabad Airport', toName: 'Hyderabad City', km: 35, duration: '1h', toll: 100, isPopular: true, airportSurcharge: 150 },

  // Kolkata Airport Transfers
  { from: 'LOC_521', to: 'LOC_278', fromName: 'Kolkata Airport', toName: 'Kolkata City', km: 18, duration: '45m', toll: 50, isPopular: true, airportSurcharge: 150 },

  // Goa Airport Transfers
  { from: 'LOC_526', to: 'LOC_184', fromName: 'Goa Airport', toName: 'Goa City', km: 30, duration: '45m', toll: 0, isPopular: true, airportSurcharge: 150 },
];

// Calculate base price with min charge
function calculateBasePrice(km, pricePerKm, minKm = 80) {
  const effectiveKm = Math.max(km, minKm);
  return Math.round(effectiveKm * pricePerKm);
}

// Get existing vehicle categories from database
async function getVehicleCategories() {
  console.log('🚗 Fetching vehicle categories...');

  // Get car-rental service ID
  const carRentalService = await prisma.service.findFirst({
    where: { slug: 'car-rental' }
  });

  const serviceId = carRentalService?.id || 'SVC_5';

  // Fetch existing categories for car-rental
  const categories = await prisma.chauffeurVehicleCategory.findMany({
    where: {
      serviceId: serviceId,
      isActive: true,
    },
    orderBy: { name: 'asc' }
  });

  console.log(`   Found ${categories.length} existing vehicle categories`);
  categories.forEach(cat => {
    const price = getPricePerKm(cat);
    console.log(`     - ${cat.name} (${cat.slug}): ₹${price}/km`);
  });

  return categories;
}

async function seedRoutePackages(vehicleCategories) {
  console.log('\n📍 Seeding route packages...');

  if (!vehicleCategories || vehicleCategories.length === 0) {
    console.log('   ⚠️ No vehicle categories found, skipping route seeding');
    return;
  }

  const allRoutes = [...ROUTES, ...AIRPORT_ROUTES];
  let count = 0;
  let skipped = 0;

  for (const route of allRoutes) {
    for (const cat of vehicleCategories) {
      try {
        // Check if both locations exist
        const [fromLoc, toLoc] = await Promise.all([
          prisma.location.findUnique({ where: { id: route.from } }),
          prisma.location.findUnique({ where: { id: route.to } }),
        ]);

        if (!fromLoc || !toLoc) {
          skipped++;
          continue;
        }

        const pricePerKm = getPricePerKm(cat);
        const basePrice = calculateBasePrice(route.km, pricePerKm);
        const airportSurcharge = route.airportSurcharge || 0;

        // Check if this route already exists for this category and locations
        const existing = await prisma.chauffeurRoutePackage.findFirst({
          where: {
            vehicleCategoryId: cat.id,
            fromLocationId: route.from,
            toLocationId: route.to,
          },
        });

        if (existing) {
          // Update existing route
          await prisma.chauffeurRoutePackage.update({
            where: { id: existing.id },
            data: {
              estimatedKm: route.km,
              estimatedDuration: route.duration,
              routeDescription: `${route.fromName} to ${route.toName}`,
              basePrice: basePrice + airportSurcharge,
              returnMultiplier: 1.8,
              tollsEstimate: route.toll,
              statePermitCharge: route.km > 200 ? 300 : null,
              nightSurcharge: 200,
              airportSurcharge: airportSurcharge,
              isPopular: route.isPopular,
              isActive: true,
            },
          });
        } else {
          // Create new route
          await prisma.chauffeurRoutePackage.create({
            data: {
              vehicleCategoryId: cat.id,
              fromLocationId: route.from,
              toLocationId: route.to,
              estimatedKm: route.km,
              estimatedDuration: route.duration,
              routeDescription: `${route.fromName} to ${route.toName}`,
              basePrice: basePrice + airportSurcharge,
              returnMultiplier: 1.8,
              tollsEstimate: route.toll,
              statePermitCharge: route.km > 200 ? 300 : null,
              nightSurcharge: 200,
              airportSurcharge: airportSurcharge,
              isPopular: route.isPopular,
              isActive: true,
              displayOrder: route.isPopular ? 1 : 10,
            },
          });
        }
        count++;
      } catch (error) {
        console.error(`   Failed to seed route ${route.fromName} to ${route.toName} (${cat.name}):`, error.message);
      }
    }
  }

  console.log(`   ✅ ${count} route packages seeded`);
  if (skipped > 0) {
    console.log(`   ⚠️  ${skipped} routes skipped (locations not found)`);
  }
}

// Create reverse routes (for both directions)
async function seedReverseRoutes() {
  console.log('\n🔄 Creating reverse routes...');

  const existingRoutes = await prisma.chauffeurRoutePackage.findMany();
  let count = 0;

  for (const route of existingRoutes) {
    // Check if reverse already exists using composite key
    const existingReverse = await prisma.chauffeurRoutePackage.findFirst({
      where: {
        vehicleCategoryId: route.vehicleCategoryId,
        fromLocationId: route.toLocationId,
        toLocationId: route.fromLocationId,
      },
    });

    if (!existingReverse) {
      try {
        await prisma.chauffeurRoutePackage.create({
          data: {
            vehicleCategoryId: route.vehicleCategoryId,
            fromLocationId: route.toLocationId,
            toLocationId: route.fromLocationId,
            estimatedKm: route.estimatedKm,
            estimatedDuration: route.estimatedDuration,
            routeDescription: route.routeDescription ? route.routeDescription.split(' to ').reverse().join(' to ') : null,
            basePrice: route.basePrice,
            returnMultiplier: route.returnMultiplier,
            tollsEstimate: route.tollsEstimate,
            statePermitCharge: route.statePermitCharge,
            nightSurcharge: route.nightSurcharge,
            airportSurcharge: route.airportSurcharge,
            isPopular: route.isPopular,
            isActive: route.isActive,
            displayOrder: route.displayOrder,
          },
        });
        count++;
      } catch (error) {
        // Skip if already exists or other error
      }
    }
  }

  console.log(`   ✅ ${count} reverse routes created`);
}

async function main() {
  console.log('🌱 Starting Route Packages Seed\n');
  console.log('=' .repeat(50));
  console.log('Pricing based on competitor analysis (Savaari, Revv, Gozo)');
  console.log('=' .repeat(50));

  try {
    // Get existing vehicle categories from database
    const vehicleCategories = await getVehicleCategories();

    if (vehicleCategories.length === 0) {
      console.log('\n⚠️ No vehicle categories found for car-rental service.');
      console.log('Please create vehicle categories first in the admin panel.');
      return;
    }

    // Seed routes using existing categories
    await seedRoutePackages(vehicleCategories);
    await seedReverseRoutes();

    // Summary
    const totalRoutes = await prisma.chauffeurRoutePackage.count();
    const carRentalService = await prisma.service.findFirst({ where: { slug: 'car-rental' } });
    const totalCategories = await prisma.chauffeurVehicleCategory.count({
      where: { serviceId: carRentalService?.id || 'SVC_5' }
    });

    console.log('\n' + '=' .repeat(50));
    console.log('🎉 Seed completed successfully!');
    console.log(`\n📊 Summary:`);
    console.log(`   Vehicle Categories: ${totalCategories}`);
    console.log(`   Route Packages: ${totalRoutes}`);
    console.log('\nPricing reference (per km):');
    Object.entries(CATEGORY_PRICING).forEach(([slug, price]) => {
      console.log(`   ${slug}: ₹${price}/km`);
    });

  } catch (error) {
    console.error('\n❌ Seed failed:', error);
    throw error;
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
