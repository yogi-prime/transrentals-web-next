const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const PACKERS_SERVICE_ID = 'SVC_6';

// Packers & Movers Vehicle Brands
const packersBrands = [
  { name: 'Tata Motors', slug: 'tata-packers', country: 'India' },
  { name: 'Mahindra', slug: 'mahindra-packers', country: 'India' },
  { name: 'Ashok Leyland', slug: 'ashok-leyland-packers', country: 'India' },
  { name: 'Eicher', slug: 'eicher-packers', country: 'India' },
  { name: 'BharatBenz', slug: 'bharatbenz-packers', country: 'India' },
  { name: 'Force Motors', slug: 'force-packers', country: 'India' },
  { name: 'Isuzu', slug: 'isuzu-packers', country: 'Japan' },
];

// Fleet Categories for Packers & Movers (based on shifting type)
const packersCategories = [
  { name: '1 BHK Shifting', slug: '1bhk-shifting', description: 'Small household goods - 1 BHK apartment', icon: 'home', displayOrder: 1 },
  { name: '2 BHK Shifting', slug: '2bhk-shifting', description: 'Medium household goods - 2 BHK apartment', icon: 'home', displayOrder: 2 },
  { name: '3 BHK Shifting', slug: '3bhk-shifting', description: 'Large household goods - 3 BHK apartment', icon: 'home', displayOrder: 3 },
  { name: '4+ BHK / Villa', slug: '4bhk-villa-shifting', description: 'Extra large - 4+ BHK or Villa', icon: 'home', displayOrder: 4 },
  { name: 'Office Shifting', slug: 'office-shifting', description: 'Commercial office relocation', icon: 'building', displayOrder: 5 },
  { name: 'Vehicle Transport', slug: 'vehicle-transport', description: 'Car & Bike transportation', icon: 'car', displayOrder: 6 },
  { name: 'Warehouse Shifting', slug: 'warehouse-shifting', description: 'Industrial & warehouse relocation', icon: 'warehouse', displayOrder: 7 },
  { name: 'Pet Relocation', slug: 'pet-relocation', description: 'Safe pet transportation', icon: 'pet', displayOrder: 8 },
];

// Vehicle Models for Packers & Movers
const packersVehicles = [
  // Mini Trucks - For 1 BHK / Small moves
  { brand: 'tata-packers', name: 'Tata Ace - Small Load', slug: 'tata-ace-packers', category: '1bhk-shifting', loadCapacity: 750, containerSize: '7x4x4 ft', description: 'Ideal for bachelor/1BHK shifting', basePricePerDay: 2500, isPopular: true },
  { brand: 'mahindra-packers', name: 'Mahindra Supro Mini', slug: 'mahindra-supro-packers', category: '1bhk-shifting', loadCapacity: 800, containerSize: '7x4.5x4 ft', description: 'Perfect for small household items', basePricePerDay: 2800 },
  { brand: 'tata-packers', name: 'Tata Ace Mega', slug: 'tata-ace-mega-packers', category: '1bhk-shifting', loadCapacity: 1000, containerSize: '8x5x5 ft', description: 'For 1BHK with more items', basePricePerDay: 3200 },

  // Medium Trucks - For 2 BHK
  { brand: 'tata-packers', name: 'Tata 407 Covered', slug: 'tata-407-packers', category: '2bhk-shifting', loadCapacity: 2500, containerSize: '14x6x6 ft', description: 'Standard 2BHK shifting vehicle', basePricePerDay: 5500, isPopular: true },
  { brand: 'eicher-packers', name: 'Eicher Pro 1049', slug: 'eicher-1049-packers', category: '2bhk-shifting', loadCapacity: 3000, containerSize: '14x6x7 ft', description: 'Spacious 2BHK shifting', basePricePerDay: 6000 },
  { brand: 'mahindra-packers', name: 'Mahindra Furio 7', slug: 'mahindra-furio7-packers', category: '2bhk-shifting', loadCapacity: 2800, containerSize: '14x6x6.5 ft', description: 'Comfortable 2BHK relocation', basePricePerDay: 5800 },
  { brand: 'ashok-leyland-packers', name: 'Ashok Leyland Dost Strong', slug: 'dost-strong-packers', category: '2bhk-shifting', loadCapacity: 2000, containerSize: '12x5.5x5.5 ft', description: 'Budget 2BHK option', basePricePerDay: 4500 },

  // Large Trucks - For 3 BHK
  { brand: 'tata-packers', name: 'Tata 709 Container', slug: 'tata-709-packers', category: '3bhk-shifting', loadCapacity: 5000, containerSize: '17x7x7 ft', description: 'Full 3BHK household', basePricePerDay: 8500, isPopular: true },
  { brand: 'eicher-packers', name: 'Eicher Pro 2049', slug: 'eicher-2049-packers', category: '3bhk-shifting', loadCapacity: 5500, containerSize: '17x7x7.5 ft', description: 'Large 3BHK with furniture', basePricePerDay: 9000 },
  { brand: 'ashok-leyland-packers', name: 'Ashok Leyland Ecomet 1015', slug: 'ecomet-1015-packers', category: '3bhk-shifting', loadCapacity: 6000, containerSize: '18x7x7 ft', description: 'Premium 3BHK shifting', basePricePerDay: 9500 },
  { brand: 'bharatbenz-packers', name: 'BharatBenz 1015R Container', slug: 'bharatbenz-1015-packers', category: '3bhk-shifting', loadCapacity: 6500, containerSize: '18x7x7.5 ft', description: 'Deluxe 3BHK option', basePricePerDay: 10000 },

  // Extra Large - For 4+ BHK / Villa
  { brand: 'tata-packers', name: 'Tata 1109 Container', slug: 'tata-1109-packers', category: '4bhk-villa-shifting', loadCapacity: 8000, containerSize: '20x8x8 ft', description: '4BHK apartment shifting', basePricePerDay: 12000, isPopular: true },
  { brand: 'ashok-leyland-packers', name: 'Ashok Leyland 1618 Container', slug: 'ashok-1618-packers', category: '4bhk-villa-shifting', loadCapacity: 10000, containerSize: '22x8x8 ft', description: 'Large villa/bungalow', basePricePerDay: 15000 },
  { brand: 'bharatbenz-packers', name: 'BharatBenz 1617R', slug: 'bharatbenz-1617-packers', category: '4bhk-villa-shifting', loadCapacity: 12000, containerSize: '24x8x8 ft', description: 'Luxury villa shifting', basePricePerDay: 18000 },
  { brand: 'eicher-packers', name: 'Eicher Pro 3015 Container', slug: 'eicher-3015-packers', category: '4bhk-villa-shifting', loadCapacity: 9000, containerSize: '22x8x8 ft', description: 'Premium 4+ BHK', basePricePerDay: 14000 },

  // Office Shifting
  { brand: 'tata-packers', name: 'Tata 1412 Office Mover', slug: 'tata-1412-office', category: 'office-shifting', loadCapacity: 10000, containerSize: '22x8x8 ft', description: 'Medium office relocation', basePricePerDay: 15000, isPopular: true },
  { brand: 'ashok-leyland-packers', name: 'Ashok Leyland 2518 Office', slug: 'ashok-2518-office', category: 'office-shifting', loadCapacity: 16000, containerSize: '28x8x8 ft', description: 'Large office shifting', basePricePerDay: 22000 },
  { brand: 'bharatbenz-packers', name: 'BharatBenz 2823 Container', slug: 'bharatbenz-2823-office', category: 'office-shifting', loadCapacity: 20000, containerSize: '32x8x8 ft', description: 'Corporate office relocation', basePricePerDay: 28000 },
  { brand: 'eicher-packers', name: 'Eicher Pro 6016 Office', slug: 'eicher-6016-office', category: 'office-shifting', loadCapacity: 14000, containerSize: '26x8x8 ft', description: 'Standard office move', basePricePerDay: 18000 },

  // Vehicle Transport (Car Carriers)
  { brand: 'tata-packers', name: 'Single Car Carrier', slug: 'single-car-carrier', category: 'vehicle-transport', loadCapacity: 2000, containerSize: 'Single Car', description: 'Transport 1 car safely', basePricePerDay: 4500, isPopular: true },
  { brand: 'mahindra-packers', name: 'Bike Carrier Tempo', slug: 'bike-carrier-tempo', category: 'vehicle-transport', loadCapacity: 500, containerSize: '2-4 Bikes', description: 'Bike transportation', basePricePerDay: 2500 },
  { brand: 'ashok-leyland-packers', name: 'Multi Car Carrier (3 Cars)', slug: 'multi-car-carrier-3', category: 'vehicle-transport', loadCapacity: 6000, containerSize: '3 Cars', description: 'Transport up to 3 cars', basePricePerDay: 12000 },
  { brand: 'ashok-leyland-packers', name: 'Multi Car Carrier (6 Cars)', slug: 'multi-car-carrier-6', category: 'vehicle-transport', loadCapacity: 12000, containerSize: '6 Cars', description: 'Transport up to 6 cars', basePricePerDay: 20000 },

  // Warehouse Shifting
  { brand: 'tata-packers', name: 'Tata Prima 3118 Trailer', slug: 'tata-3118-warehouse', category: 'warehouse-shifting', loadCapacity: 22000, containerSize: '32x8x9 ft', description: 'Heavy warehouse goods', basePricePerDay: 25000, isPopular: true },
  { brand: 'ashok-leyland-packers', name: 'Ashok Leyland 4019 Trailer', slug: 'ashok-4019-warehouse', category: 'warehouse-shifting', loadCapacity: 28000, containerSize: '40x8x9 ft', description: 'Large scale warehouse', basePricePerDay: 35000 },
  { brand: 'bharatbenz-packers', name: 'BharatBenz 4928 Container', slug: 'bharatbenz-4928-warehouse', category: 'warehouse-shifting', loadCapacity: 35000, containerSize: '40x8x9 ft', description: 'Industrial shifting', basePricePerDay: 40000 },

  // Pet Relocation
  { brand: 'force-packers', name: 'Force Traveller Pet Van', slug: 'force-pet-van', category: 'pet-relocation', loadCapacity: 500, containerSize: 'AC Pet Cabin', description: 'Safe pet transport with AC', basePricePerDay: 5000, isPopular: true },
  { brand: 'tata-packers', name: 'Tata Winger Pet Carrier', slug: 'tata-winger-pet', category: 'pet-relocation', loadCapacity: 400, containerSize: 'Pet Friendly Cabin', description: 'Comfortable pet journey', basePricePerDay: 4500 },
];

// Major cities for Packers & Movers
const packersCities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad',
  'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Bhopal', 'Vadodara', 'Surat',
  'Coimbatore', 'Kochi', 'Chandigarh', 'Gurgaon', 'Noida', 'Ghaziabad', 'Faridabad',
  'Thane', 'Navi Mumbai', 'Visakhapatnam', 'Mysore', 'Patna', 'Ludhiana', 'Agra',
  'Nashik', 'Rajkot', 'Meerut', 'Varanasi', 'Vijayawada', 'Madurai', 'Mangalore'
];

async function seedPackersMoversData() {
  console.log('=== Starting Packers & Movers Data Seed ===\n');

  try {
    // 1. Add brands
    console.log('1. Adding Packers & Movers brands...');
    const brandMap = {};
    for (const brand of packersBrands) {
      const existing = await prisma.brand.findFirst({ where: { slug: brand.slug } });
      if (existing) {
        brandMap[brand.slug] = existing.id;
        console.log(`  Exists: ${brand.name}`);
      } else {
        const created = await prisma.brand.create({
          data: {
            id: `BRAND_PM_${brand.slug.toUpperCase().replace(/-/g, '_')}`,
            name: brand.name,
            slug: brand.slug,
            country: brand.country,
            serviceId: PACKERS_SERVICE_ID,
            isActive: true,
          }
        });
        brandMap[brand.slug] = created.id;
        console.log(`  Added: ${brand.name}`);
      }
    }

    // 2. Add fleet categories
    console.log('\n2. Adding Packers & Movers categories...');
    const categoryMap = {};
    for (const cat of packersCategories) {
      const existing = await prisma.fleetCategory.findFirst({ where: { slug: cat.slug } });
      if (existing) {
        categoryMap[cat.slug] = existing.id;
        console.log(`  Exists: ${cat.name}`);
      } else {
        const created = await prisma.fleetCategory.create({
          data: {
            id: `FCAT_PM_${cat.slug.toUpperCase().replace(/-/g, '_')}`,
            name: cat.name,
            slug: cat.slug,
            description: cat.description,
            icon: cat.icon,
            displayOrder: cat.displayOrder,
            isActive: true,
          }
        });
        categoryMap[cat.slug] = created.id;
        console.log(`  Added: ${cat.name}`);
      }
    }

    // 3. Add vehicle models
    console.log('\n3. Adding Packers & Movers vehicles...');
    let modelsAdded = 0;
    for (const vehicle of packersVehicles) {
      const existing = await prisma.vehicleModel.findFirst({ where: { slug: vehicle.slug } });
      if (!existing && brandMap[vehicle.brand]) {
        await prisma.vehicleModel.create({
          data: {
            id: `VM_PM_${vehicle.slug.toUpperCase().replace(/-/g, '_')}`,
            name: vehicle.name,
            slug: vehicle.slug,
            serviceId: PACKERS_SERVICE_ID,
            brandId: brandMap[vehicle.brand],
            loadCapacity: vehicle.loadCapacity,
            basePricePerDay: vehicle.basePricePerDay,
            tagline: vehicle.containerSize,
            highlight: vehicle.description,
            isPopular: vehicle.isPopular || false,
            isActive: true,
            rating: 4.3 + Math.random() * 0.5,
          }
        });
        modelsAdded++;
        console.log(`  Added: ${vehicle.name} (${vehicle.containerSize})`);
      } else if (existing) {
        console.log(`  Exists: ${vehicle.name}`);
      }
    }

    // 4. Link cities to Packers & Movers service
    console.log('\n4. Linking cities to Packers & Movers service...');
    let citiesLinked = 0;
    for (const cityName of packersCities) {
      const slug = cityName.toLowerCase().replace(/\s+/g, '-');
      const location = await prisma.location.findFirst({
        where: {
          OR: [
            { slug },
            { name: { equals: cityName } }
          ],
          type: 'CITY'
        }
      });

      if (location) {
        const existingLink = await prisma.serviceLocation.findFirst({
          where: {
            serviceId: PACKERS_SERVICE_ID,
            locationId: location.id
          }
        });

        if (!existingLink) {
          await prisma.serviceLocation.create({
            data: {
              serviceId: PACKERS_SERVICE_ID,
              locationId: location.id,
              isActive: true,
            }
          });
          citiesLinked++;
        }
      }
    }
    console.log(`  Total cities linked: ${citiesLinked}`);

    console.log('\n=== Packers & Movers Data Seed Complete! ===');
    console.log(`Brands: ${packersBrands.length}`);
    console.log(`Categories: ${packersCategories.length}`);
    console.log(`Vehicles: ${modelsAdded} added`);
    console.log(`Cities: ${packersCities.length}`);

  } catch (error) {
    console.error('Error seeding Packers & Movers data:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

seedPackersMoversData();
