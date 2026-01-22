const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Truck Rental Categories
const truckCategories = [
  {
    name: 'Tata Ace / Mini Truck',
    slug: 'mini-truck',
    description: 'Ideal for small loads, household items, local shifting',
    loadCapacity: 0.75, // in tons
    bodyType: 'Open/Covered',
    wheels: '4',
    lengthFt: 7,
    widthFt: 4.5,
    heightFt: 4,
    displayOrder: 1,
    isPopular: true,
  },
  {
    name: 'Pickup Truck',
    slug: 'pickup-truck',
    description: 'Mahindra Bolero Pickup, Tata Yodha - good for medium loads',
    loadCapacity: 1.25,
    bodyType: 'Open/Covered',
    wheels: '4',
    lengthFt: 9,
    widthFt: 5,
    heightFt: 4,
    displayOrder: 2,
    isPopular: true,
  },
  {
    name: 'Tata 407 / Light Truck',
    slug: 'light-truck',
    description: 'Perfect for 2-3 BHK shifting, commercial goods',
    loadCapacity: 2.5,
    bodyType: 'Closed Container',
    wheels: '6',
    lengthFt: 14,
    widthFt: 6,
    heightFt: 6,
    displayOrder: 3,
    isPopular: true,
  },
  {
    name: 'Eicher 14ft / Medium Truck',
    slug: 'medium-truck',
    description: 'For larger loads, office shifting, warehouse goods',
    loadCapacity: 5,
    bodyType: 'Closed Container',
    wheels: '6',
    lengthFt: 17,
    widthFt: 7,
    heightFt: 7,
    displayOrder: 4,
    isPopular: true,
  },
  {
    name: '20ft Container Truck',
    slug: 'container-truck-20ft',
    description: 'Standard container for inter-city transport',
    loadCapacity: 9,
    bodyType: 'Closed Container',
    wheels: '10',
    lengthFt: 20,
    widthFt: 8,
    heightFt: 8,
    displayOrder: 5,
    isPopular: false,
  },
  {
    name: '24ft Container Truck',
    slug: 'container-truck-24ft',
    description: 'Large container for heavy commercial loads',
    loadCapacity: 15,
    bodyType: 'Closed Container',
    wheels: '12',
    lengthFt: 24,
    widthFt: 8,
    heightFt: 8,
    displayOrder: 6,
    isPopular: false,
  },
  {
    name: '32ft Container / Heavy Truck',
    slug: 'heavy-truck',
    description: 'For industrial goods, large machinery transport',
    loadCapacity: 20,
    bodyType: 'Closed Container',
    wheels: '14',
    lengthFt: 32,
    widthFt: 8,
    heightFt: 9,
    displayOrder: 7,
    isPopular: false,
  },
  {
    name: 'Trailer Truck',
    slug: 'trailer-truck',
    description: 'For oversized cargo, construction equipment, heavy machinery',
    loadCapacity: 35,
    bodyType: 'Open/Flatbed',
    wheels: '18',
    lengthFt: 40,
    widthFt: 8,
    heightFt: 4,
    displayOrder: 8,
    isPopular: false,
  },
  {
    name: 'Open Body Truck',
    slug: 'open-body-truck',
    description: 'For construction materials, sand, bricks, pipes',
    loadCapacity: 10,
    bodyType: 'Open',
    wheels: '10',
    lengthFt: 20,
    widthFt: 8,
    heightFt: 3,
    displayOrder: 9,
    isPopular: false,
  },
  {
    name: 'Refrigerated Truck',
    slug: 'refrigerated-truck',
    description: 'Temperature controlled for perishables, pharma, frozen goods',
    loadCapacity: 8,
    bodyType: 'Refrigerated Container',
    wheels: '10',
    lengthFt: 20,
    widthFt: 8,
    heightFt: 8,
    displayOrder: 10,
    isPopular: false,
  },
];

// Packers and Movers Categories
const packersCategories = [
  {
    name: '1 BHK Shifting',
    slug: '1bhk-shifting',
    description: 'Perfect for studio apartments and 1 BHK homes with minimal furniture',
    displayOrder: 1,
    isPopular: true,
  },
  {
    name: '2 BHK Shifting',
    slug: '2bhk-shifting',
    description: 'Ideal for 2 BHK apartments with standard household items',
    displayOrder: 2,
    isPopular: true,
  },
  {
    name: '3 BHK Shifting',
    slug: '3bhk-shifting',
    description: 'For 3 BHK homes with complete household furniture and appliances',
    displayOrder: 3,
    isPopular: true,
  },
  {
    name: '4+ BHK / Villa Shifting',
    slug: '4bhk-villa-shifting',
    description: 'Large homes, villas, bungalows with extensive furniture',
    displayOrder: 4,
    isPopular: false,
  },
  {
    name: 'Office Shifting',
    slug: 'office-shifting',
    description: 'Complete office relocation including furniture, IT equipment, files',
    displayOrder: 5,
    isPopular: true,
  },
  {
    name: 'Car / Bike Transport',
    slug: 'vehicle-transport',
    description: 'Safe transportation of cars, bikes, scooters using carriers',
    displayOrder: 6,
    isPopular: true,
  },
  {
    name: 'Warehouse / Industrial',
    slug: 'warehouse-shifting',
    description: 'Factory, warehouse, industrial goods and machinery shifting',
    displayOrder: 7,
    isPopular: false,
  },
  {
    name: 'Pet Relocation',
    slug: 'pet-relocation',
    description: 'Safe and comfortable transport for pets with AC vehicles',
    displayOrder: 8,
    isPopular: false,
  },
  {
    name: 'International Moving',
    slug: 'international-moving',
    description: 'Overseas relocation with customs clearance support',
    displayOrder: 9,
    isPopular: false,
  },
  {
    name: 'Storage & Warehousing',
    slug: 'storage-warehousing',
    description: 'Temporary storage facility for your goods during transit',
    displayOrder: 10,
    isPopular: false,
  },
];

// Equipment Rental Categories
const equipmentCategories = [
  {
    name: 'JCB / Backhoe Loader',
    slug: 'jcb-backhoe',
    description: 'For excavation, loading, and construction work',
    powerCapacity: '76 HP',
    equipmentFuelType: 'Diesel',
    operatorIncluded: true,
    dailyRate: 8000,
    weeklyRate: 48000,
    monthlyRate: 180000,
    securityDeposit: 25000,
    displayOrder: 1,
    isPopular: true,
  },
  {
    name: 'Excavator',
    slug: 'excavator',
    description: 'For heavy digging, trenching, demolition work',
    powerCapacity: '90-120 HP',
    equipmentFuelType: 'Diesel',
    operatorIncluded: true,
    dailyRate: 12000,
    weeklyRate: 72000,
    monthlyRate: 280000,
    securityDeposit: 50000,
    displayOrder: 2,
    isPopular: true,
  },
  {
    name: 'Mobile Crane',
    slug: 'mobile-crane',
    description: 'For lifting heavy materials at construction sites',
    powerCapacity: '10-50 Ton Capacity',
    equipmentFuelType: 'Diesel',
    operatorIncluded: true,
    dailyRate: 15000,
    weeklyRate: 90000,
    monthlyRate: 350000,
    securityDeposit: 75000,
    displayOrder: 3,
    isPopular: true,
  },
  {
    name: 'Tower Crane',
    slug: 'tower-crane',
    description: 'For high-rise building construction, long-term projects',
    powerCapacity: '8-20 Ton Capacity',
    equipmentFuelType: 'Electric',
    operatorIncluded: true,
    dailyRate: 25000,
    weeklyRate: 150000,
    monthlyRate: 500000,
    securityDeposit: 200000,
    displayOrder: 4,
    isPopular: false,
  },
  {
    name: 'Forklift',
    slug: 'forklift',
    description: 'For warehouse, factory, material handling',
    powerCapacity: '2-5 Ton Capacity',
    equipmentFuelType: 'Diesel/Electric',
    operatorIncluded: true,
    dailyRate: 4000,
    weeklyRate: 24000,
    monthlyRate: 80000,
    securityDeposit: 15000,
    displayOrder: 5,
    isPopular: true,
  },
  {
    name: 'Bulldozer',
    slug: 'bulldozer',
    description: 'For land clearing, leveling, pushing heavy materials',
    powerCapacity: '130-200 HP',
    equipmentFuelType: 'Diesel',
    operatorIncluded: true,
    dailyRate: 18000,
    weeklyRate: 110000,
    monthlyRate: 400000,
    securityDeposit: 100000,
    displayOrder: 6,
    isPopular: false,
  },
  {
    name: 'Road Roller',
    slug: 'road-roller',
    description: 'For road construction, compaction work',
    powerCapacity: '8-12 Ton',
    equipmentFuelType: 'Diesel',
    operatorIncluded: true,
    dailyRate: 6000,
    weeklyRate: 36000,
    monthlyRate: 140000,
    securityDeposit: 25000,
    displayOrder: 7,
    isPopular: true,
  },
  {
    name: 'Concrete Mixer',
    slug: 'concrete-mixer',
    description: 'For mixing and transporting concrete at site',
    powerCapacity: '6-10 Cubic Meter',
    equipmentFuelType: 'Diesel',
    operatorIncluded: true,
    dailyRate: 5000,
    weeklyRate: 30000,
    monthlyRate: 110000,
    securityDeposit: 20000,
    displayOrder: 8,
    isPopular: true,
  },
  {
    name: 'Generator Set',
    slug: 'generator',
    description: 'Power backup for construction sites, events',
    powerCapacity: '25-500 KVA',
    equipmentFuelType: 'Diesel',
    operatorIncluded: false,
    dailyRate: 3000,
    weeklyRate: 18000,
    monthlyRate: 60000,
    securityDeposit: 15000,
    displayOrder: 9,
    isPopular: true,
  },
  {
    name: 'Air Compressor',
    slug: 'air-compressor',
    description: 'For pneumatic tools, construction, industrial use',
    powerCapacity: '250-750 CFM',
    equipmentFuelType: 'Diesel/Electric',
    operatorIncluded: false,
    dailyRate: 2500,
    weeklyRate: 15000,
    monthlyRate: 50000,
    securityDeposit: 10000,
    displayOrder: 10,
    isPopular: false,
  },
  {
    name: 'Boom Lift / Cherry Picker',
    slug: 'boom-lift',
    description: 'For elevated work, signage installation, maintenance',
    powerCapacity: '40-80 ft Height',
    equipmentFuelType: 'Diesel/Electric',
    operatorIncluded: true,
    dailyRate: 8000,
    weeklyRate: 48000,
    monthlyRate: 160000,
    securityDeposit: 30000,
    displayOrder: 11,
    isPopular: false,
  },
  {
    name: 'Concrete Pump',
    slug: 'concrete-pump',
    description: 'For pumping concrete to elevated floors',
    powerCapacity: '36-52 Meter Boom',
    equipmentFuelType: 'Diesel',
    operatorIncluded: true,
    dailyRate: 20000,
    weeklyRate: 120000,
    monthlyRate: 450000,
    securityDeposit: 75000,
    displayOrder: 12,
    isPopular: false,
  },
  {
    name: 'Vibratory Plate Compactor',
    slug: 'plate-compactor',
    description: 'For compacting soil, gravel, asphalt',
    powerCapacity: '5-10 HP',
    equipmentFuelType: 'Petrol/Diesel',
    operatorIncluded: false,
    dailyRate: 1500,
    weeklyRate: 9000,
    monthlyRate: 30000,
    securityDeposit: 5000,
    displayOrder: 13,
    isPopular: false,
  },
  {
    name: 'Welding Machine',
    slug: 'welding-machine',
    description: 'For industrial welding, construction work',
    powerCapacity: '200-500 Amp',
    equipmentFuelType: 'Electric/Diesel',
    operatorIncluded: false,
    dailyRate: 1000,
    weeklyRate: 6000,
    monthlyRate: 20000,
    securityDeposit: 5000,
    displayOrder: 14,
    isPopular: false,
  },
  {
    name: 'Earth Mover / Loader',
    slug: 'earth-mover',
    description: 'For moving large quantities of earth, loading trucks',
    powerCapacity: '120-180 HP',
    equipmentFuelType: 'Diesel',
    operatorIncluded: true,
    dailyRate: 14000,
    weeklyRate: 84000,
    monthlyRate: 320000,
    securityDeposit: 60000,
    displayOrder: 15,
    isPopular: false,
  },
];

async function main() {
  console.log('=== Starting Vehicle Categories Seed ===\n');

  // Get service IDs
  const truckService = await prisma.service.findFirst({
    where: { slug: 'truck-rental' },
  });
  const packersService = await prisma.service.findFirst({
    where: { slug: 'packers-and-movers' },
  });
  const equipmentService = await prisma.service.findFirst({
    where: { slug: 'equipment-rental' },
  });

  if (!truckService || !packersService || !equipmentService) {
    console.error('Services not found! Make sure truck-rental, packers-and-movers, and equipment-rental exist.');
    return;
  }

  console.log('Found services:');
  console.log(`  Truck Rental: ${truckService.id}`);
  console.log(`  Packers & Movers: ${packersService.id}`);
  console.log(`  Equipment Rental: ${equipmentService.id}\n`);

  // Add Truck Categories
  console.log('1. Adding Truck Rental categories...');
  for (const cat of truckCategories) {
    try {
      await prisma.chauffeurVehicleCategory.upsert({
        where: {
          serviceId_slug: {
            serviceId: truckService.id,
            slug: cat.slug,
          },
        },
        update: {
          name: cat.name,
          description: cat.description,
          loadCapacity: cat.loadCapacity,
          bodyType: cat.bodyType,
          wheels: cat.wheels,
          lengthFt: cat.lengthFt,
          widthFt: cat.widthFt,
          heightFt: cat.heightFt,
          displayOrder: cat.displayOrder,
          isPopular: cat.isPopular,
          seatingCapacity: 0,
        },
        create: {
          serviceId: truckService.id,
          name: cat.name,
          slug: cat.slug,
          description: cat.description,
          loadCapacity: cat.loadCapacity,
          bodyType: cat.bodyType,
          wheels: cat.wheels,
          lengthFt: cat.lengthFt,
          widthFt: cat.widthFt,
          heightFt: cat.heightFt,
          displayOrder: cat.displayOrder,
          isPopular: cat.isPopular,
          seatingCapacity: 0,
        },
      });
      console.log(`  Added: ${cat.name}`);
    } catch (error) {
      console.log(`  Skipped (exists): ${cat.name}`);
    }
  }

  // Add Packers Categories
  console.log('\n2. Adding Packers & Movers categories...');
  for (const cat of packersCategories) {
    try {
      await prisma.chauffeurVehicleCategory.upsert({
        where: {
          serviceId_slug: {
            serviceId: packersService.id,
            slug: cat.slug,
          },
        },
        update: {
          name: cat.name,
          description: cat.description,
          displayOrder: cat.displayOrder,
          isPopular: cat.isPopular,
          seatingCapacity: 0,
        },
        create: {
          serviceId: packersService.id,
          name: cat.name,
          slug: cat.slug,
          description: cat.description,
          displayOrder: cat.displayOrder,
          isPopular: cat.isPopular,
          seatingCapacity: 0,
        },
      });
      console.log(`  Added: ${cat.name}`);
    } catch (error) {
      console.log(`  Skipped (exists): ${cat.name}`);
    }
  }

  // Add Equipment Categories
  console.log('\n3. Adding Equipment Rental categories...');
  for (const cat of equipmentCategories) {
    try {
      await prisma.chauffeurVehicleCategory.upsert({
        where: {
          serviceId_slug: {
            serviceId: equipmentService.id,
            slug: cat.slug,
          },
        },
        update: {
          name: cat.name,
          description: cat.description,
          powerCapacity: cat.powerCapacity,
          equipmentFuelType: cat.equipmentFuelType,
          operatorIncluded: cat.operatorIncluded,
          dailyRate: cat.dailyRate,
          weeklyRate: cat.weeklyRate,
          monthlyRate: cat.monthlyRate,
          securityDeposit: cat.securityDeposit,
          displayOrder: cat.displayOrder,
          isPopular: cat.isPopular,
          seatingCapacity: 0,
        },
        create: {
          serviceId: equipmentService.id,
          name: cat.name,
          slug: cat.slug,
          description: cat.description,
          powerCapacity: cat.powerCapacity,
          equipmentFuelType: cat.equipmentFuelType,
          operatorIncluded: cat.operatorIncluded,
          dailyRate: cat.dailyRate,
          weeklyRate: cat.weeklyRate,
          monthlyRate: cat.monthlyRate,
          securityDeposit: cat.securityDeposit,
          displayOrder: cat.displayOrder,
          isPopular: cat.isPopular,
          seatingCapacity: 0,
        },
      });
      console.log(`  Added: ${cat.name}`);
    } catch (error) {
      console.log(`  Skipped (exists): ${cat.name}`);
    }
  }

  // Summary
  const truckCount = await prisma.chauffeurVehicleCategory.count({
    where: { serviceId: truckService.id },
  });
  const packersCount = await prisma.chauffeurVehicleCategory.count({
    where: { serviceId: packersService.id },
  });
  const equipmentCount = await prisma.chauffeurVehicleCategory.count({
    where: { serviceId: equipmentService.id },
  });

  console.log('\n=== Vehicle Categories Seed Complete! ===');
  console.log(`Truck Rental: ${truckCount} categories`);
  console.log(`Packers & Movers: ${packersCount} categories`);
  console.log(`Equipment Rental: ${equipmentCount} categories`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
