const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Bike Rental Service ID
const BIKE_SERVICE_ID = 'SVC_1';

// Royal Brothers + GoBike Cities (40+ locations)
const bikeRentalCities = [
  'Agra', 'Ahmedabad', 'Bangalore', 'Belagavi', 'Bhubaneswar', 'Calicut',
  'Chandigarh', 'Chennai', 'Chikmagalur', 'Cochin', 'Coorg', 'Delhi',
  'Gandhinagar', 'Goa', 'Guntur', 'Gurugram', 'Guwahati', 'Hampi',
  'Hubli', 'Hyderabad', 'Indore', 'Jaipur', 'Jaisalmer', 'Jamshedpur',
  'Jodhpur', 'Kharagpur', 'Kolkata', 'Leh', 'Lucknow', 'Manali',
  'Mangalore', 'Mumbai', 'Mysore', 'Pondicherry', 'Puri', 'Pune',
  'Ranchi', 'Surat', 'Tirupati', 'Trivandrum', 'Udaipur', 'Udupi',
  'Vadodara', 'Vijayawada', 'Vizag', 'Wayanad', 'Noida', 'Nagpur'
];

// Bike Brands
const bikeBrands = [
  { name: 'Honda', slug: 'honda', logo: '/brands/honda.png', country: 'Japan' },
  { name: 'TVS', slug: 'tvs', logo: '/brands/tvs.png', country: 'India' },
  { name: 'Suzuki', slug: 'suzuki', logo: '/brands/suzuki.png', country: 'Japan' },
  { name: 'Royal Enfield', slug: 'royal-enfield', logo: '/brands/royal-enfield.png', country: 'India' },
  { name: 'Yamaha', slug: 'yamaha', logo: '/brands/yamaha.png', country: 'Japan' },
  { name: 'Bajaj', slug: 'bajaj', logo: '/brands/bajaj.png', country: 'India' },
  { name: 'KTM', slug: 'ktm', logo: '/brands/ktm.png', country: 'Austria' },
  { name: 'Hero', slug: 'hero', logo: '/brands/hero.png', country: 'India' },
  { name: 'Harley Davidson', slug: 'harley-davidson', logo: '/brands/harley.png', country: 'USA' },
  { name: 'BMW Motorrad', slug: 'bmw-motorrad', logo: '/brands/bmw.png', country: 'Germany' },
  { name: 'Ather', slug: 'ather', logo: '/brands/ather.png', country: 'India' },
  { name: 'Ola Electric', slug: 'ola-electric', logo: '/brands/ola.png', country: 'India' },
];

// Fleet Categories for Bikes
const bikeFleetCategories = [
  { name: 'Scooter', slug: 'scooter', description: 'Easy to ride scooters for city commute', icon: 'scooter', displayOrder: 1 },
  { name: 'Electric Scooter', slug: 'electric-scooter', description: 'Eco-friendly electric scooters', icon: 'electric', displayOrder: 2 },
  { name: 'Standard Bike', slug: 'standard-bike', description: 'Everyday commuter motorcycles', icon: 'bike', displayOrder: 3 },
  { name: 'Cruiser', slug: 'cruiser', description: 'Comfortable cruiser bikes for long rides', icon: 'cruiser', displayOrder: 4 },
  { name: 'Sports Bike', slug: 'sports-bike', description: 'High performance sports motorcycles', icon: 'sports', displayOrder: 5 },
  { name: 'Adventure', slug: 'adventure', description: 'Adventure touring motorcycles', icon: 'adventure', displayOrder: 6 },
  { name: 'Premium Bike', slug: 'premium-bike', description: 'Premium luxury motorcycles', icon: 'premium', displayOrder: 7 },
];

// Vehicle Models with specs
const bikeModels = [
  // Scooters - Honda
  { brand: 'honda', name: 'Activa 6G', slug: 'honda-activa-6g', category: 'scooter', engineCC: 110, fuelType: 'Petrol', transmission: 'Automatic', mileage: '60 kmpl', basePricePerDay: 299, tagline: 'Most Popular Scooter', isPopular: true },
  { brand: 'honda', name: 'Activa 125', slug: 'honda-activa-125', category: 'scooter', engineCC: 124, fuelType: 'Petrol', transmission: 'Automatic', mileage: '50 kmpl', basePricePerDay: 349 },
  { brand: 'honda', name: 'Dio', slug: 'honda-dio', category: 'scooter', engineCC: 110, fuelType: 'Petrol', transmission: 'Automatic', mileage: '55 kmpl', basePricePerDay: 299 },
  { brand: 'honda', name: 'Grazia 125', slug: 'honda-grazia-125', category: 'scooter', engineCC: 125, fuelType: 'Petrol', transmission: 'Automatic', mileage: '48 kmpl', basePricePerDay: 399 },

  // Scooters - TVS
  { brand: 'tvs', name: 'Jupiter', slug: 'tvs-jupiter', category: 'scooter', engineCC: 110, fuelType: 'Petrol', transmission: 'Automatic', mileage: '62 kmpl', basePricePerDay: 279 },
  { brand: 'tvs', name: 'Ntorq 125', slug: 'tvs-ntorq-125', category: 'scooter', engineCC: 125, fuelType: 'Petrol', transmission: 'Automatic', mileage: '47 kmpl', basePricePerDay: 399, tagline: 'Sporty Scooter', isPopular: true },
  { brand: 'tvs', name: 'XL100', slug: 'tvs-xl100', category: 'scooter', engineCC: 100, fuelType: 'Petrol', transmission: 'Automatic', mileage: '70 kmpl', basePricePerDay: 199 },

  // Scooters - Suzuki
  { brand: 'suzuki', name: 'Access 125', slug: 'suzuki-access-125', category: 'scooter', engineCC: 125, fuelType: 'Petrol', transmission: 'Automatic', mileage: '52 kmpl', basePricePerDay: 349, isPopular: true },
  { brand: 'suzuki', name: 'Burgman Street', slug: 'suzuki-burgman-street', category: 'scooter', engineCC: 125, fuelType: 'Petrol', transmission: 'Automatic', mileage: '45 kmpl', basePricePerDay: 449 },

  // Electric Scooters
  { brand: 'ather', name: 'Ather 450X', slug: 'ather-450x', category: 'electric-scooter', engineCC: 0, fuelType: 'Electric', transmission: 'Automatic', mileage: '105 km range', basePricePerDay: 599, tagline: 'Smart Electric Scooter', isPopular: true },
  { brand: 'ola-electric', name: 'Ola S1 Pro', slug: 'ola-s1-pro', category: 'electric-scooter', engineCC: 0, fuelType: 'Electric', transmission: 'Automatic', mileage: '181 km range', basePricePerDay: 549 },
  { brand: 'tvs', name: 'iQube', slug: 'tvs-iqube', category: 'electric-scooter', engineCC: 0, fuelType: 'Electric', transmission: 'Automatic', mileage: '100 km range', basePricePerDay: 499 },

  // Standard Bikes - Honda
  { brand: 'honda', name: 'Shine', slug: 'honda-shine', category: 'standard-bike', engineCC: 125, fuelType: 'Petrol', transmission: 'Manual', mileage: '65 kmpl', basePricePerDay: 399 },
  { brand: 'honda', name: 'SP 125', slug: 'honda-sp-125', category: 'standard-bike', engineCC: 125, fuelType: 'Petrol', transmission: 'Manual', mileage: '60 kmpl', basePricePerDay: 449 },
  { brand: 'honda', name: 'Unicorn', slug: 'honda-unicorn', category: 'standard-bike', engineCC: 160, fuelType: 'Petrol', transmission: 'Manual', mileage: '55 kmpl', basePricePerDay: 499 },

  // Standard Bikes - TVS
  { brand: 'tvs', name: 'Apache RTR 160', slug: 'tvs-apache-rtr-160', category: 'standard-bike', engineCC: 160, fuelType: 'Petrol', transmission: 'Manual', mileage: '50 kmpl', basePricePerDay: 549, isPopular: true },
  { brand: 'tvs', name: 'Apache RTR 200', slug: 'tvs-apache-rtr-200', category: 'standard-bike', engineCC: 198, fuelType: 'Petrol', transmission: 'Manual', mileage: '40 kmpl', basePricePerDay: 699 },
  { brand: 'tvs', name: 'Raider 125', slug: 'tvs-raider-125', category: 'standard-bike', engineCC: 125, fuelType: 'Petrol', transmission: 'Manual', mileage: '67 kmpl', basePricePerDay: 399 },

  // Standard Bikes - Yamaha
  { brand: 'yamaha', name: 'FZ-S V3', slug: 'yamaha-fz-s-v3', category: 'standard-bike', engineCC: 149, fuelType: 'Petrol', transmission: 'Manual', mileage: '45 kmpl', basePricePerDay: 599, isPopular: true },
  { brand: 'yamaha', name: 'FZ 25', slug: 'yamaha-fz-25', category: 'standard-bike', engineCC: 249, fuelType: 'Petrol', transmission: 'Manual', mileage: '40 kmpl', basePricePerDay: 799 },
  { brand: 'yamaha', name: 'MT-15 V2', slug: 'yamaha-mt-15-v2', category: 'standard-bike', engineCC: 155, fuelType: 'Petrol', transmission: 'Manual', mileage: '42 kmpl', basePricePerDay: 899 },

  // Standard Bikes - Bajaj
  { brand: 'bajaj', name: 'Pulsar 150', slug: 'bajaj-pulsar-150', category: 'standard-bike', engineCC: 150, fuelType: 'Petrol', transmission: 'Manual', mileage: '50 kmpl', basePricePerDay: 499, isPopular: true },
  { brand: 'bajaj', name: 'Pulsar NS 200', slug: 'bajaj-pulsar-ns-200', category: 'standard-bike', engineCC: 200, fuelType: 'Petrol', transmission: 'Manual', mileage: '40 kmpl', basePricePerDay: 699 },
  { brand: 'bajaj', name: 'Avenger 160', slug: 'bajaj-avenger-160', category: 'cruiser', engineCC: 160, fuelType: 'Petrol', transmission: 'Manual', mileage: '45 kmpl', basePricePerDay: 599 },
  { brand: 'bajaj', name: 'Dominar 400', slug: 'bajaj-dominar-400', category: 'cruiser', engineCC: 373, fuelType: 'Petrol', transmission: 'Manual', mileage: '30 kmpl', basePricePerDay: 1199, isPopular: true },

  // Royal Enfield - Cruiser
  { brand: 'royal-enfield', name: 'Classic 350', slug: 'royal-enfield-classic-350', category: 'cruiser', engineCC: 349, fuelType: 'Petrol', transmission: 'Manual', mileage: '35 kmpl', basePricePerDay: 1399, tagline: 'Most Popular Bullet', isPopular: true },
  { brand: 'royal-enfield', name: 'Bullet 350', slug: 'royal-enfield-bullet-350', category: 'cruiser', engineCC: 349, fuelType: 'Petrol', transmission: 'Manual', mileage: '36 kmpl', basePricePerDay: 1299 },
  { brand: 'royal-enfield', name: 'Meteor 350', slug: 'royal-enfield-meteor-350', category: 'cruiser', engineCC: 349, fuelType: 'Petrol', transmission: 'Manual', mileage: '36 kmpl', basePricePerDay: 1499, isPopular: true },
  { brand: 'royal-enfield', name: 'Hunter 350', slug: 'royal-enfield-hunter-350', category: 'standard-bike', engineCC: 349, fuelType: 'Petrol', transmission: 'Manual', mileage: '36 kmpl', basePricePerDay: 1199 },
  { brand: 'royal-enfield', name: 'Thunderbird 350X', slug: 'royal-enfield-thunderbird-350x', category: 'cruiser', engineCC: 346, fuelType: 'Petrol', transmission: 'Manual', mileage: '32 kmpl', basePricePerDay: 1399 },

  // Royal Enfield - Adventure
  { brand: 'royal-enfield', name: 'Himalayan', slug: 'royal-enfield-himalayan', category: 'adventure', engineCC: 411, fuelType: 'Petrol', transmission: 'Manual', mileage: '30 kmpl', basePricePerDay: 1699, tagline: 'Adventure Ready', isPopular: true },
  { brand: 'royal-enfield', name: 'Himalayan 450', slug: 'royal-enfield-himalayan-450', category: 'adventure', engineCC: 452, fuelType: 'Petrol', transmission: 'Manual', mileage: '28 kmpl', basePricePerDay: 2499 },
  { brand: 'royal-enfield', name: 'Scram 411', slug: 'royal-enfield-scram-411', category: 'adventure', engineCC: 411, fuelType: 'Petrol', transmission: 'Manual', mileage: '32 kmpl', basePricePerDay: 1599 },

  // Royal Enfield - Premium
  { brand: 'royal-enfield', name: 'Continental GT 650', slug: 'royal-enfield-continental-gt-650', category: 'premium-bike', engineCC: 648, fuelType: 'Petrol', transmission: 'Manual', mileage: '25 kmpl', basePricePerDay: 2499 },
  { brand: 'royal-enfield', name: 'Interceptor 650', slug: 'royal-enfield-interceptor-650', category: 'premium-bike', engineCC: 648, fuelType: 'Petrol', transmission: 'Manual', mileage: '25 kmpl', basePricePerDay: 2299, isPopular: true },
  { brand: 'royal-enfield', name: 'Super Meteor 650', slug: 'royal-enfield-super-meteor-650', category: 'cruiser', engineCC: 648, fuelType: 'Petrol', transmission: 'Manual', mileage: '25 kmpl', basePricePerDay: 2699 },

  // KTM - Sports
  { brand: 'ktm', name: 'Duke 200', slug: 'ktm-duke-200', category: 'sports-bike', engineCC: 200, fuelType: 'Petrol', transmission: 'Manual', mileage: '35 kmpl', basePricePerDay: 1499, isPopular: true },
  { brand: 'ktm', name: 'Duke 390', slug: 'ktm-duke-390', category: 'sports-bike', engineCC: 373, fuelType: 'Petrol', transmission: 'Manual', mileage: '28 kmpl', basePricePerDay: 2499, tagline: 'Ready to Race' },
  { brand: 'ktm', name: 'RC 200', slug: 'ktm-rc-200', category: 'sports-bike', engineCC: 200, fuelType: 'Petrol', transmission: 'Manual', mileage: '32 kmpl', basePricePerDay: 1599 },
  { brand: 'ktm', name: 'RC 390', slug: 'ktm-rc-390', category: 'sports-bike', engineCC: 373, fuelType: 'Petrol', transmission: 'Manual', mileage: '25 kmpl', basePricePerDay: 2699 },
  { brand: 'ktm', name: 'Adventure 390', slug: 'ktm-adventure-390', category: 'adventure', engineCC: 373, fuelType: 'Petrol', transmission: 'Manual', mileage: '28 kmpl', basePricePerDay: 2999, isPopular: true },

  // Suzuki - Sports
  { brand: 'suzuki', name: 'Gixxer SF 250', slug: 'suzuki-gixxer-sf-250', category: 'sports-bike', engineCC: 249, fuelType: 'Petrol', transmission: 'Manual', mileage: '38 kmpl', basePricePerDay: 1299 },
  { brand: 'suzuki', name: 'V-Strom SX', slug: 'suzuki-v-strom-sx', category: 'adventure', engineCC: 249, fuelType: 'Petrol', transmission: 'Manual', mileage: '35 kmpl', basePricePerDay: 1499 },

  // Yamaha - Sports
  { brand: 'yamaha', name: 'R15 V4', slug: 'yamaha-r15-v4', category: 'sports-bike', engineCC: 155, fuelType: 'Petrol', transmission: 'Manual', mileage: '40 kmpl', basePricePerDay: 1299, isPopular: true },
  { brand: 'yamaha', name: 'Aerox 155', slug: 'yamaha-aerox-155', category: 'scooter', engineCC: 155, fuelType: 'Petrol', transmission: 'Automatic', mileage: '35 kmpl', basePricePerDay: 699 },

  // Hero
  { brand: 'hero', name: 'Splendor Plus', slug: 'hero-splendor-plus', category: 'standard-bike', engineCC: 98, fuelType: 'Petrol', transmission: 'Manual', mileage: '70 kmpl', basePricePerDay: 299 },
  { brand: 'hero', name: 'Passion Pro', slug: 'hero-passion-pro', category: 'standard-bike', engineCC: 110, fuelType: 'Petrol', transmission: 'Manual', mileage: '65 kmpl', basePricePerDay: 349 },
  { brand: 'hero', name: 'Xpulse 200', slug: 'hero-xpulse-200', category: 'adventure', engineCC: 200, fuelType: 'Petrol', transmission: 'Manual', mileage: '40 kmpl', basePricePerDay: 899 },

  // Premium - Harley & BMW
  { brand: 'harley-davidson', name: 'Street 750', slug: 'harley-street-750', category: 'premium-bike', engineCC: 749, fuelType: 'Petrol', transmission: 'Manual', mileage: '18 kmpl', basePricePerDay: 5499, tagline: 'American Legend' },
  { brand: 'harley-davidson', name: 'Iron 883', slug: 'harley-iron-883', category: 'premium-bike', engineCC: 883, fuelType: 'Petrol', transmission: 'Manual', mileage: '16 kmpl', basePricePerDay: 6999 },
  { brand: 'harley-davidson', name: 'X440', slug: 'harley-x440', category: 'cruiser', engineCC: 440, fuelType: 'Petrol', transmission: 'Manual', mileage: '30 kmpl', basePricePerDay: 2999, isPopular: true },
  { brand: 'bmw-motorrad', name: 'G 310 R', slug: 'bmw-g-310-r', category: 'sports-bike', engineCC: 313, fuelType: 'Petrol', transmission: 'Manual', mileage: '30 kmpl', basePricePerDay: 2499 },
  { brand: 'bmw-motorrad', name: 'G 310 GS', slug: 'bmw-g-310-gs', category: 'adventure', engineCC: 313, fuelType: 'Petrol', transmission: 'Manual', mileage: '28 kmpl', basePricePerDay: 2999 },
];

async function seedBikeRentalData() {
  console.log('Starting Bike Rental Data Seed...');

  try {
    // 1. Add missing cities as locations
    console.log('\n1. Adding bike rental cities...');
    let citiesAdded = 0;
    for (const cityName of bikeRentalCities) {
      const slug = cityName.toLowerCase().replace(/\s+/g, '-');
      const existing = await prisma.location.findFirst({
        where: {
          OR: [
            { slug },
            { name: { equals: cityName } }
          ]
        }
      });

      if (!existing) {
        await prisma.location.create({
          data: {
            id: `LOC_BIKE_${slug.toUpperCase().replace(/-/g, '_')}`,
            name: cityName,
            slug,
            type: 'CITY',
            isActive: true,
            displayOrder: 0,
          }
        });
        citiesAdded++;
        console.log(`  Added city: ${cityName}`);
      }
    }
    console.log(`  Total new cities added: ${citiesAdded}`);

    // 2. Add bike brands
    console.log('\n2. Adding bike brands...');
    const brandMap = {};
    for (const brand of bikeBrands) {
      const existing = await prisma.brand.findFirst({
        where: { slug: brand.slug }
      });

      if (existing) {
        brandMap[brand.slug] = existing.id;
        console.log(`  Brand exists: ${brand.name}`);
      } else {
        const created = await prisma.brand.create({
          data: {
            id: `BRAND_${brand.slug.toUpperCase().replace(/-/g, '_')}`,
            name: brand.name,
            slug: brand.slug,
            logo: brand.logo,
            country: brand.country,
            serviceId: BIKE_SERVICE_ID,
            isActive: true,
          }
        });
        brandMap[brand.slug] = created.id;
        console.log(`  Added brand: ${brand.name}`);
      }
    }

    // 3. Add fleet categories
    console.log('\n3. Adding fleet categories...');
    const categoryMap = {};
    for (const cat of bikeFleetCategories) {
      const existing = await prisma.fleetCategory.findFirst({
        where: { slug: cat.slug }
      });

      if (existing) {
        categoryMap[cat.slug] = existing.id;
        console.log(`  Category exists: ${cat.name}`);
      } else {
        const created = await prisma.fleetCategory.create({
          data: {
            id: `FCAT_${cat.slug.toUpperCase().replace(/-/g, '_')}`,
            name: cat.name,
            slug: cat.slug,
            description: cat.description,
            icon: cat.icon,
            displayOrder: cat.displayOrder,
            isActive: true,
          }
        });
        categoryMap[cat.slug] = created.id;
        console.log(`  Added category: ${cat.name}`);
      }
    }

    // 4. Add vehicle models
    console.log('\n4. Adding bike models...');
    let modelsAdded = 0;
    for (const model of bikeModels) {
      const existing = await prisma.vehicleModel.findFirst({
        where: { slug: model.slug }
      });

      if (!existing) {
        const brandId = brandMap[model.brand];
        const categoryId = categoryMap[model.category];

        if (brandId) {
          await prisma.vehicleModel.create({
            data: {
              id: `VM_${model.slug.toUpperCase().replace(/-/g, '_')}`,
              name: model.name,
              slug: model.slug,
              serviceId: BIKE_SERVICE_ID,
              brandId: brandId,
              engineCC: model.engineCC,
              fuelType: model.fuelType,
              transmission: model.transmission,
              mileage: model.mileage,
              basePricePerDay: model.basePricePerDay,
              tagline: model.tagline || null,
              isPopular: model.isPopular || false,
              isActive: true,
              rating: 4.5 + Math.random() * 0.4,
              seatingCapacity: 2,
            }
          });
          modelsAdded++;
          console.log(`  Added model: ${model.name} (${model.brand})`);
        }
      } else {
        console.log(`  Model exists: ${model.name}`);
      }
    }
    console.log(`  Total new models added: ${modelsAdded}`);

    // 5. Link locations to bike rental service
    console.log('\n5. Linking cities to Bike Rental service...');
    let locationsLinked = 0;
    for (const cityName of bikeRentalCities) {
      const slug = cityName.toLowerCase().replace(/\s+/g, '-');
      const location = await prisma.location.findFirst({
        where: {
          OR: [
            { slug },
            { name: { equals: cityName } }
          ]
        }
      });

      if (location) {
        const existingLink = await prisma.serviceLocation.findFirst({
          where: {
            serviceId: BIKE_SERVICE_ID,
            locationId: location.id
          }
        });

        if (!existingLink) {
          await prisma.serviceLocation.create({
            data: {
              serviceId: BIKE_SERVICE_ID,
              locationId: location.id,
              isActive: true,
            }
          });
          locationsLinked++;
        }
      }
    }
    console.log(`  Total locations linked: ${locationsLinked}`);

    console.log('\n=== Bike Rental Data Seed Complete! ===');
    console.log(`Cities: ${bikeRentalCities.length}`);
    console.log(`Brands: ${bikeBrands.length}`);
    console.log(`Categories: ${bikeFleetCategories.length}`);
    console.log(`Models: ${bikeModels.length}`);

  } catch (error) {
    console.error('Error seeding bike rental data:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

seedBikeRentalData();
