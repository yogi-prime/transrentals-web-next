const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const BIKE_SERVICE_ID = 'SVC_1';
const SELF_DRIVE_SERVICE_ID = 'SVC_2';

async function main() {
  // First get/create brand IDs for bikes
  const bikeBrands = [
    { name: 'Honda', slug: 'honda-bike' },
    { name: 'TVS', slug: 'tvs-bike' },
    { name: 'Royal Enfield', slug: 'royal-enfield' },
  ];

  console.log('Adding bike brands...');
  const bikeBrandMap = {};
  for (const brand of bikeBrands) {
    const existing = await prisma.brand.findFirst({ where: { slug: brand.slug }});
    if (existing) {
      bikeBrandMap[brand.slug] = existing.id;
      console.log('  Exists:', brand.name);
    } else {
      const created = await prisma.brand.create({
        data: { name: brand.name, slug: brand.slug, serviceId: BIKE_SERVICE_ID, isActive: true }
      });
      bikeBrandMap[brand.slug] = created.id;
      console.log('  Added:', brand.name);
    }
  }

  // Seed some bike models
  const bikeModels = [
    { brand: 'honda-bike', name: 'Activa 6G', slug: 'honda-activa-6g', engineCC: 110, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 299, isPopular: true },
    { brand: 'honda-bike', name: 'Dio', slug: 'honda-dio', engineCC: 110, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 299 },
    { brand: 'tvs-bike', name: 'Jupiter', slug: 'tvs-jupiter', engineCC: 110, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 279 },
    { brand: 'tvs-bike', name: 'Apache RTR 160', slug: 'tvs-apache-rtr-160', engineCC: 160, fuelType: 'Petrol', transmission: 'Manual', basePricePerDay: 549 },
    { brand: 'royal-enfield', name: 'Classic 350', slug: 'royal-enfield-classic-350', engineCC: 349, fuelType: 'Petrol', transmission: 'Manual', basePricePerDay: 1399, isPopular: true },
    { brand: 'royal-enfield', name: 'Himalayan', slug: 'royal-enfield-himalayan', engineCC: 411, fuelType: 'Petrol', transmission: 'Manual', basePricePerDay: 1699, isPopular: true },
  ];

  console.log('\nAdding bike models...');
  for (const model of bikeModels) {
    if (!bikeBrandMap[model.brand]) continue;
    const existing = await prisma.vehicleModel.findFirst({ where: { slug: model.slug }});
    if (!existing) {
      await prisma.vehicleModel.create({
        data: {
          name: model.name,
          slug: model.slug,
          serviceId: BIKE_SERVICE_ID,
          brandId: bikeBrandMap[model.brand],
          engineCC: model.engineCC,
          fuelType: model.fuelType,
          transmission: model.transmission,
          basePricePerDay: model.basePricePerDay,
          isPopular: model.isPopular || false,
          isActive: true,
          rating: 4.3 + Math.random() * 0.5,
        }
      });
      console.log('  Added:', model.name);
    } else {
      console.log('  Exists:', model.name);
    }
  }

  // Now create brands for self-drive
  console.log('\nAdding self-drive brands...');
  const carBrands = [
    { name: 'Maruti Suzuki', slug: 'maruti-suzuki' },
    { name: 'Hyundai', slug: 'hyundai' },
    { name: 'Tata Motors', slug: 'tata-motors-cars' },
    { name: 'Mahindra', slug: 'mahindra-cars' },
  ];

  const carBrandMap = {};
  for (const brand of carBrands) {
    const existing = await prisma.brand.findFirst({ where: { slug: brand.slug }});
    if (existing) {
      carBrandMap[brand.slug] = existing.id;
      console.log('  Exists:', brand.name);
    } else {
      const created = await prisma.brand.create({
        data: { name: brand.name, slug: brand.slug, serviceId: SELF_DRIVE_SERVICE_ID, isActive: true }
      });
      carBrandMap[brand.slug] = created.id;
      console.log('  Added:', brand.name);
    }
  }

  // Seed self-drive car models
  console.log('\nAdding self-drive models...');
  const selfDriveModels = [
    { brand: 'maruti-suzuki', name: 'Swift', slug: 'maruti-swift', fuelType: 'Petrol', transmission: 'Manual', seatingCapacity: 5, basePricePerDay: 1499 },
    { brand: 'maruti-suzuki', name: 'Baleno', slug: 'maruti-baleno', fuelType: 'Petrol', transmission: 'Manual', seatingCapacity: 5, basePricePerDay: 1699 },
    { brand: 'maruti-suzuki', name: 'Dzire', slug: 'maruti-dzire', fuelType: 'Petrol', transmission: 'Manual', seatingCapacity: 5, basePricePerDay: 1599 },
    { brand: 'hyundai', name: 'i20', slug: 'hyundai-i20', fuelType: 'Petrol', transmission: 'Manual', seatingCapacity: 5, basePricePerDay: 1799 },
    { brand: 'hyundai', name: 'Creta', slug: 'hyundai-creta', fuelType: 'Petrol', transmission: 'Automatic', seatingCapacity: 5, basePricePerDay: 2999 },
    { brand: 'tata-motors-cars', name: 'Nexon', slug: 'tata-nexon', fuelType: 'Petrol', transmission: 'Manual', seatingCapacity: 5, basePricePerDay: 2499 },
    { brand: 'mahindra-cars', name: 'Thar', slug: 'mahindra-thar', fuelType: 'Diesel', transmission: 'Manual', seatingCapacity: 4, basePricePerDay: 3999 },
    { brand: 'mahindra-cars', name: 'XUV700', slug: 'mahindra-xuv700', fuelType: 'Diesel', transmission: 'Automatic', seatingCapacity: 7, basePricePerDay: 4999 },
  ];

  for (const model of selfDriveModels) {
    if (!carBrandMap[model.brand]) continue;
    const existing = await prisma.vehicleModel.findFirst({ where: { slug: model.slug }});
    if (!existing) {
      await prisma.vehicleModel.create({
        data: {
          name: model.name,
          slug: model.slug,
          serviceId: SELF_DRIVE_SERVICE_ID,
          brandId: carBrandMap[model.brand],
          fuelType: model.fuelType,
          transmission: model.transmission,
          seatingCapacity: model.seatingCapacity,
          basePricePerDay: model.basePricePerDay,
          isActive: true,
          rating: 4.3 + Math.random() * 0.5,
        }
      });
      console.log('  Added:', model.name);
    } else {
      console.log('  Exists:', model.name);
    }
  }

  console.log('\n✅ Done! Vehicle models seeded for bike rental and self-drive');
}

main().then(() => process.exit(0)).catch(e => { console.error(e); process.exit(1); });
