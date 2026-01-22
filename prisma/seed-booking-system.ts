import { PrismaClient, ServiceFlowType } from '@prisma/client';

const prisma = new PrismaClient();

// 8 Services with Sub-Services
const services = [
  {
    name: 'Self-Drive Car Rental',
    slug: 'self-drive-car-rental',
    icon: 'Car',
    flowType: 'BROWSE_FIRST' as ServiceFlowType,
    shortDesc: 'Rent a car and drive yourself',
    description: 'Self-drive car rental services across India. Choose from hatchbacks, sedans, SUVs, and MUVs.',
    subServices: [
      { name: 'Hatchback', slug: 'self-drive-hatchback', icon: 'Car' },
      { name: 'Sedan', slug: 'self-drive-sedan', icon: 'Car' },
      { name: 'SUV', slug: 'self-drive-suv', icon: 'Car' },
      { name: 'MUV/MPV', slug: 'self-drive-muv', icon: 'Car' },
    ],
  },
  {
    name: 'Bike Rental',
    slug: 'bike-rental',
    icon: 'Bike',
    flowType: 'BROWSE_FIRST' as ServiceFlowType,
    shortDesc: 'Rent bikes and scooters',
    description: 'Rent bikes and scooters for city commute or long trips. Choose from scooters, sports bikes, and cruisers.',
    subServices: [
      { name: 'Scooter', slug: 'scooter-rental', icon: 'Bike' },
      { name: 'Bike (100-150cc)', slug: 'bike-100-150cc', icon: 'Bike' },
      { name: 'Bike (150-200cc)', slug: 'bike-150-200cc', icon: 'Bike' },
      { name: 'Sports Bike', slug: 'sports-bike-rental', icon: 'Bike' },
      { name: 'Cruiser', slug: 'cruiser-bike-rental', icon: 'Bike' },
    ],
  },
  {
    name: 'Car Rental',
    slug: 'car-rental',
    icon: 'CarTaxiFront',
    flowType: 'TRIP_FIRST' as ServiceFlowType,
    shortDesc: 'Hire a car with professional driver',
    description: 'Book a car with driver for local, outstation, or airport transfers. Affordable rates with professional drivers.',
    subServices: [
      { name: 'Hatchback', slug: 'car-rental-hatchback', icon: 'Car' },
      { name: 'Sedan', slug: 'car-rental-sedan', icon: 'Car' },
      { name: 'SUV', slug: 'car-rental-suv', icon: 'Car' },
      { name: 'MUV/MPV', slug: 'car-rental-muv', icon: 'Car' },
    ],
  },
  {
    name: 'Luxury Car Rental',
    slug: 'luxury-car-rental',
    icon: 'Crown',
    flowType: 'TRIP_FIRST' as ServiceFlowType,
    shortDesc: 'Premium luxury car experiences',
    description: 'Rent luxury cars like Mercedes, BMW, Audi for weddings, corporate events, or special occasions.',
    subServices: [
      { name: 'Luxury Sedan', slug: 'luxury-sedan', icon: 'Car' },
      { name: 'Luxury SUV', slug: 'luxury-suv', icon: 'Car' },
      { name: 'Limousine', slug: 'limousine-rental', icon: 'Car' },
      { name: 'Convertible', slug: 'convertible-rental', icon: 'Car' },
      { name: 'Vintage/Classic', slug: 'vintage-car-rental', icon: 'Car' },
    ],
  },
  {
    name: 'Bus Rental',
    slug: 'bus-rental',
    icon: 'Bus',
    flowType: 'TRIP_FIRST' as ServiceFlowType,
    shortDesc: 'Rent buses for group travel',
    description: 'Rent mini buses, tempo travellers, and volvo coaches for group travel, tours, and corporate events.',
    subServices: [
      { name: 'Mini Bus (12-15 Seater)', slug: 'mini-bus-rental', icon: 'Bus' },
      { name: 'Tempo Traveller (17-26 Seater)', slug: 'tempo-traveller-rental', icon: 'Bus' },
      { name: 'Bus (30-45 Seater)', slug: 'bus-30-45-seater', icon: 'Bus' },
      { name: 'Volvo Coach (45-52 Seater)', slug: 'volvo-coach-rental', icon: 'Bus' },
    ],
  },
  {
    name: 'Truck/Tempo Rental',
    slug: 'truck-tempo-rental',
    icon: 'Truck',
    flowType: 'QUOTE_BASED' as ServiceFlowType,
    shortDesc: 'Hire trucks for goods transport',
    description: 'Rent trucks and tempos for shifting goods, commercial transport, and logistics.',
    subServices: [
      { name: 'Mini Truck (Tata Ace/Pickup)', slug: 'mini-truck-rental', icon: 'Truck' },
      { name: 'Tempo (407/709)', slug: 'tempo-rental', icon: 'Truck' },
      { name: 'Truck (14ft/17ft/19ft/22ft)', slug: 'truck-rental', icon: 'Truck' },
      { name: 'Container', slug: 'container-rental', icon: 'Truck' },
      { name: 'Trailer', slug: 'trailer-rental', icon: 'Truck' },
    ],
  },
  {
    name: 'Packers & Movers',
    slug: 'packers-movers',
    icon: 'Package',
    flowType: 'QUOTE_BASED' as ServiceFlowType,
    shortDesc: 'Complete relocation services',
    description: 'Professional packers and movers for home, office, and vehicle relocation across India.',
    subServices: [
      { name: 'Local Shifting (Within City)', slug: 'local-shifting', icon: 'Package' },
      { name: 'Domestic Relocation', slug: 'domestic-relocation', icon: 'Package' },
      { name: 'Office/Commercial Shifting', slug: 'office-shifting', icon: 'Package' },
      { name: 'Vehicle Transportation', slug: 'vehicle-transport', icon: 'Package' },
      { name: 'Storage/Warehouse', slug: 'storage-warehouse', icon: 'Package' },
    ],
  },
  {
    name: 'Equipment Rental',
    slug: 'equipment-rental',
    icon: 'Wrench',
    flowType: 'QUOTE_BASED' as ServiceFlowType,
    shortDesc: 'Rent construction & event equipment',
    description: 'Rent construction equipment, event equipment, and industrial machinery on daily, weekly, or monthly basis.',
    subServices: [
      { name: 'Construction Equipment', slug: 'construction-equipment', icon: 'Wrench' },
      { name: 'Industrial Equipment', slug: 'industrial-equipment', icon: 'Wrench' },
      { name: 'Event Equipment', slug: 'event-equipment', icon: 'Wrench' },
      { name: 'Audio/Visual Equipment', slug: 'av-equipment', icon: 'Wrench' },
      { name: 'Agricultural Equipment', slug: 'agricultural-equipment', icon: 'Wrench' },
      { name: 'Medical Equipment', slug: 'medical-equipment', icon: 'Wrench' },
    ],
  },
];

// Trip Types
const tripTypes = [
  {
    name: 'Self-Drive',
    slug: 'self-drive',
    description: 'Rent a vehicle and drive yourself',
    icon: 'Car',
    requiresFromLocation: true,
    requiresToLocation: false,
    requiresReturnDate: true,
  },
  {
    name: 'Local',
    slug: 'local',
    description: 'Hire within city with hourly packages',
    icon: 'MapPin',
    requiresFromLocation: true,
    requiresToLocation: false,
    requiresReturnDate: false,
  },
  {
    name: 'Outstation One-way',
    slug: 'outstation-one-way',
    description: 'One-way drop to another city',
    icon: 'ArrowRight',
    requiresFromLocation: true,
    requiresToLocation: true,
    requiresReturnDate: false,
  },
  {
    name: 'Outstation Round-trip',
    slug: 'outstation-round-trip',
    description: 'Round trip to another city',
    icon: 'ArrowLeftRight',
    requiresFromLocation: true,
    requiresToLocation: true,
    requiresReturnDate: true,
  },
  {
    name: 'Airport Transfer',
    slug: 'airport-transfer',
    description: 'Airport pickup or drop',
    icon: 'Plane',
    requiresFromLocation: true,
    requiresToLocation: true,
    requiresReturnDate: false,
  },
  {
    name: 'Wedding',
    slug: 'wedding',
    description: 'Luxury cars for wedding events',
    icon: 'Heart',
    requiresFromLocation: true,
    requiresToLocation: false,
    requiresReturnDate: false,
  },
  {
    name: 'Corporate/Events',
    slug: 'corporate-events',
    description: 'Vehicles for corporate events',
    icon: 'Building',
    requiresFromLocation: true,
    requiresToLocation: false,
    requiresReturnDate: false,
  },
  {
    name: 'Photo/Film Shoot',
    slug: 'photo-film-shoot',
    description: 'Vehicles for shoots (hourly)',
    icon: 'Camera',
    requiresFromLocation: true,
    requiresToLocation: false,
    requiresReturnDate: false,
  },
  {
    name: 'Multi-day Tour',
    slug: 'multi-day-tour',
    description: 'Multi-day tours and trips',
    icon: 'Map',
    requiresFromLocation: true,
    requiresToLocation: false,
    requiresReturnDate: true,
  },
];

// Service-TripType Mappings
const serviceTripTypeMappings: { [key: string]: string[] } = {
  'self-drive-car-rental': ['self-drive'],
  'bike-rental': ['self-drive'],
  'car-rental': ['local', 'outstation-one-way', 'outstation-round-trip', 'airport-transfer'],
  'luxury-car-rental': ['local', 'outstation-one-way', 'outstation-round-trip', 'airport-transfer', 'wedding', 'corporate-events', 'photo-film-shoot'],
  'bus-rental': ['local', 'outstation-one-way', 'outstation-round-trip', 'multi-day-tour'],
  'truck-tempo-rental': ['local', 'outstation-one-way'],
  'packers-movers': [],
  'equipment-rental': [],
};

// Local Packages
const localPackages = [
  { hours: 4, kms: 40, name: '4hr / 40km' },
  { hours: 8, kms: 80, name: '8hr / 80km' },
  { hours: 12, kms: 120, name: '12hr / 120km' },
  { hours: 24, kms: 300, name: '24hr / 300km' },
];

// Brands grouped by service slug
const brandsByService: Record<string, { name: string; slug: string; country: string }[]> = {
  'self-drive-car-rental': [
    { name: 'Maruti Suzuki', slug: 'maruti-suzuki', country: 'India' },
    { name: 'Hyundai', slug: 'hyundai', country: 'South Korea' },
    { name: 'Tata Motors', slug: 'tata-motors', country: 'India' },
    { name: 'Mahindra', slug: 'mahindra', country: 'India' },
    { name: 'Kia', slug: 'kia', country: 'South Korea' },
    { name: 'Toyota', slug: 'toyota', country: 'Japan' },
    { name: 'Honda', slug: 'honda', country: 'Japan' },
    { name: 'MG Motor', slug: 'mg-motor', country: 'UK' },
    { name: 'Skoda', slug: 'skoda', country: 'Czech Republic' },
    { name: 'Volkswagen', slug: 'volkswagen', country: 'Germany' },
  ],
  'car-rental': [
    { name: 'Maruti Suzuki', slug: 'chauffeur-maruti-suzuki', country: 'India' },
    { name: 'Hyundai', slug: 'chauffeur-hyundai', country: 'South Korea' },
    { name: 'Tata Motors', slug: 'chauffeur-tata-motors', country: 'India' },
    { name: 'Toyota', slug: 'chauffeur-toyota', country: 'Japan' },
    { name: 'Honda', slug: 'chauffeur-honda', country: 'Japan' },
    { name: 'Mercedes-Benz', slug: 'chauffeur-mercedes-benz', country: 'Germany' },
    { name: 'BMW', slug: 'chauffeur-bmw', country: 'Germany' },
    { name: 'Audi', slug: 'chauffeur-audi', country: 'Germany' },
  ],
  'luxury-car-rental': [
    { name: 'Mercedes-Benz', slug: 'luxury-mercedes-benz', country: 'Germany' },
    { name: 'BMW', slug: 'luxury-bmw', country: 'Germany' },
    { name: 'Audi', slug: 'luxury-audi', country: 'Germany' },
    { name: 'Jaguar', slug: 'luxury-jaguar', country: 'UK' },
    { name: 'Land Rover', slug: 'luxury-land-rover', country: 'UK' },
    { name: 'Porsche', slug: 'luxury-porsche', country: 'Germany' },
    { name: 'Rolls-Royce', slug: 'luxury-rolls-royce', country: 'UK' },
    { name: 'Bentley', slug: 'luxury-bentley', country: 'UK' },
    { name: 'Lamborghini', slug: 'luxury-lamborghini', country: 'Italy' },
    { name: 'Ferrari', slug: 'luxury-ferrari', country: 'Italy' },
  ],
  'bike-rental': [
    { name: 'Royal Enfield', slug: 'royal-enfield', country: 'India' },
    { name: 'Bajaj', slug: 'bajaj', country: 'India' },
    { name: 'TVS', slug: 'tvs', country: 'India' },
    { name: 'Hero', slug: 'hero', country: 'India' },
    { name: 'Honda', slug: 'honda-motorcycle', country: 'Japan' },
    { name: 'Yamaha', slug: 'yamaha', country: 'Japan' },
    { name: 'Suzuki', slug: 'suzuki-motorcycle', country: 'Japan' },
    { name: 'KTM', slug: 'ktm', country: 'Austria' },
    { name: 'Kawasaki', slug: 'kawasaki', country: 'Japan' },
    { name: 'Harley-Davidson', slug: 'harley-davidson', country: 'USA' },
  ],
  'bus-rental': [
    { name: 'Force Motors', slug: 'force-motors', country: 'India' },
    { name: 'Ashok Leyland', slug: 'ashok-leyland', country: 'India' },
    { name: 'Eicher', slug: 'eicher', country: 'India' },
    { name: 'BharatBenz', slug: 'bharatbenz', country: 'India' },
    { name: 'Volvo', slug: 'volvo-bus', country: 'Sweden' },
    { name: 'Tata Motors', slug: 'bus-tata-motors', country: 'India' },
  ],
  'truck-tempo-rental': [
    { name: 'Tata Motors', slug: 'truck-tata-motors', country: 'India' },
    { name: 'Mahindra', slug: 'truck-mahindra', country: 'India' },
    { name: 'Ashok Leyland', slug: 'truck-ashok-leyland', country: 'India' },
    { name: 'Eicher', slug: 'truck-eicher', country: 'India' },
    { name: 'BharatBenz', slug: 'truck-bharatbenz', country: 'India' },
  ],
};

async function main() {
  console.log('Starting booking system seed...');

  // Seed Trip Types
  console.log('Seeding trip types...');
  for (const tripType of tripTypes) {
    await prisma.tripType.upsert({
      where: { slug: tripType.slug },
      update: tripType,
      create: tripType,
    });
  }
  console.log(`Seeded ${tripTypes.length} trip types`);

  // Seed Services and Sub-Services
  console.log('Seeding services...');
  for (let i = 0; i < services.length; i++) {
    const service = services[i];
    const { subServices, ...serviceData } = service;

    // Create parent service
    const parentService = await prisma.service.upsert({
      where: { slug: service.slug },
      update: {
        ...serviceData,
        displayOrder: i + 1,
      },
      create: {
        ...serviceData,
        displayOrder: i + 1,
      },
    });

    // Create sub-services
    for (let j = 0; j < subServices.length; j++) {
      const subService = subServices[j];
      await prisma.service.upsert({
        where: { slug: subService.slug },
        update: {
          ...subService,
          parentId: parentService.id,
          flowType: service.flowType,
          displayOrder: j + 1,
        },
        create: {
          ...subService,
          parentId: parentService.id,
          flowType: service.flowType,
          displayOrder: j + 1,
        },
      });
    }

    // Create Service-TripType mappings
    const tripTypeSlugs = serviceTripTypeMappings[service.slug] || [];
    for (const tripTypeSlug of tripTypeSlugs) {
      const tripType = await prisma.tripType.findUnique({
        where: { slug: tripTypeSlug },
      });

      if (tripType) {
        await prisma.serviceTripType.upsert({
          where: {
            serviceId_tripTypeId: {
              serviceId: parentService.id,
              tripTypeId: tripType.id,
            },
          },
          update: {},
          create: {
            serviceId: parentService.id,
            tripTypeId: tripType.id,
          },
        });
      }
    }
  }
  console.log(`Seeded ${services.length} services with sub-services`);

  // Seed Local Packages for applicable services
  console.log('Seeding local packages...');
  const localTripType = await prisma.tripType.findUnique({
    where: { slug: 'local' },
  });

  if (localTripType) {
    const servicesWithLocal = ['car-rental', 'luxury-car-rental', 'bus-rental'];

    for (const serviceSlug of servicesWithLocal) {
      const service = await prisma.service.findUnique({
        where: { slug: serviceSlug },
      });

      if (service) {
        for (let i = 0; i < localPackages.length; i++) {
          const pkg = localPackages[i];
          await prisma.localPackage.upsert({
            where: {
              serviceId_hours_kms: {
                serviceId: service.id,
                hours: pkg.hours,
                kms: pkg.kms,
              },
            },
            update: {
              name: pkg.name,
              displayOrder: i + 1,
            },
            create: {
              serviceId: service.id,
              tripTypeId: localTripType.id,
              name: pkg.name,
              hours: pkg.hours,
              kms: pkg.kms,
              displayOrder: i + 1,
            },
          });
        }
      }
    }
  }
  console.log('Seeded local packages');

  // Seed Brands
  console.log('Seeding brands...');
  let totalBrands = 0;
  for (const [serviceSlug, brands] of Object.entries(brandsByService)) {
    const service = await prisma.service.findUnique({
      where: { slug: serviceSlug },
    });
    if (!service) {
      console.log(`Service ${serviceSlug} not found, skipping brands`);
      continue;
    }
    for (let i = 0; i < brands.length; i++) {
      const brand = brands[i];
      await prisma.brand.upsert({
        where: { slug: brand.slug },
        update: {
          name: brand.name,
          country: brand.country,
          serviceId: service.id,
          displayOrder: i + 1,
        },
        create: {
          name: brand.name,
          slug: brand.slug,
          country: brand.country,
          serviceId: service.id,
          displayOrder: i + 1,
        },
      });
      totalBrands++;
    }
  }
  console.log(`Seeded ${totalBrands} brands`);

  console.log('Booking system seed completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
