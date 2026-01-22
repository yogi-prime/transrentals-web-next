const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/**
 * Airport Data Seeding for Car Rental Service
 * Adds major Indian airports and airport transfer routes
 */

const CAR_RENTAL_SERVICE_ID = 'SVC_5';

// Major Indian Airports with IATA codes and coordinates
const indianAirports = [
  // Metro City Airports
  { name: 'Indira Gandhi International Airport', code: 'DEL', city: 'Delhi', lat: 28.5562, lng: 77.1000, distanceFromCity: 16 },
  { name: 'Chhatrapati Shivaji Maharaj International Airport', code: 'BOM', city: 'Mumbai', lat: 19.0896, lng: 72.8656, distanceFromCity: 30 },
  { name: 'Kempegowda International Airport', code: 'BLR', city: 'Bangalore', lat: 13.1986, lng: 77.7066, distanceFromCity: 40 },
  { name: 'Chennai International Airport', code: 'MAA', city: 'Chennai', lat: 12.9941, lng: 80.1709, distanceFromCity: 21 },
  { name: 'Rajiv Gandhi International Airport', code: 'HYD', city: 'Hyderabad', lat: 17.2403, lng: 78.4294, distanceFromCity: 24 },
  { name: 'Netaji Subhas Chandra Bose International Airport', code: 'CCU', city: 'Kolkata', lat: 22.6547, lng: 88.4467, distanceFromCity: 17 },

  // Tier 1 City Airports
  { name: 'Pune International Airport', code: 'PNQ', city: 'Pune', lat: 18.5822, lng: 73.9197, distanceFromCity: 10 },
  { name: 'Sardar Vallabhbhai Patel International Airport', code: 'AMD', city: 'Ahmedabad', lat: 23.0772, lng: 72.6347, distanceFromCity: 9 },
  { name: 'Jaipur International Airport', code: 'JAI', city: 'Jaipur', lat: 26.8242, lng: 75.8122, distanceFromCity: 13 },
  { name: 'Cochin International Airport', code: 'COK', city: 'Kochi', lat: 10.1520, lng: 76.4019, distanceFromCity: 30 },
  { name: 'Goa International Airport (Dabolim)', code: 'GOI', city: 'Goa', lat: 15.3808, lng: 73.8314, distanceFromCity: 29 },
  { name: 'Manohar International Airport (Mopa)', code: 'GOX', city: 'Goa', lat: 15.7383, lng: 73.8333, distanceFromCity: 55 },
  { name: 'Thiruvananthapuram International Airport', code: 'TRV', city: 'Thiruvananthapuram', lat: 8.4821, lng: 76.9199, distanceFromCity: 6 },
  { name: 'Calicut International Airport', code: 'CCJ', city: 'Kozhikode', lat: 11.1368, lng: 75.9553, distanceFromCity: 28 },
  { name: 'Coimbatore International Airport', code: 'CJB', city: 'Coimbatore', lat: 11.0300, lng: 77.0434, distanceFromCity: 11 },
  { name: 'Mangalore International Airport', code: 'IXE', city: 'Mangalore', lat: 12.9612, lng: 74.8900, distanceFromCity: 13 },

  // North India Airports
  { name: 'Sri Guru Ram Dass Jee International Airport', code: 'ATQ', city: 'Amritsar', lat: 31.7096, lng: 74.7973, distanceFromCity: 11 },
  { name: 'Chandigarh International Airport', code: 'IXC', city: 'Chandigarh', lat: 30.6735, lng: 76.7885, distanceFromCity: 12 },
  { name: 'Chaudhary Charan Singh International Airport', code: 'LKO', city: 'Lucknow', lat: 26.7606, lng: 80.8893, distanceFromCity: 14 },
  { name: 'Lal Bahadur Shastri International Airport', code: 'VNS', city: 'Varanasi', lat: 25.4520, lng: 82.8593, distanceFromCity: 26 },
  { name: 'Jay Prakash Narayan International Airport', code: 'PAT', city: 'Patna', lat: 25.5913, lng: 85.0880, distanceFromCity: 7 },
  { name: 'Jolly Grant Airport', code: 'DED', city: 'Dehradun', lat: 30.1897, lng: 78.1803, distanceFromCity: 25 },
  { name: 'Kullu-Manali Airport', code: 'KUU', city: 'Manali', lat: 31.8767, lng: 77.1544, distanceFromCity: 50 },
  { name: 'Shimla Airport', code: 'SLV', city: 'Shimla', lat: 31.0817, lng: 77.0681, distanceFromCity: 23 },

  // West India Airports
  { name: 'Surat Airport', code: 'STV', city: 'Surat', lat: 21.1141, lng: 72.7417, distanceFromCity: 14 },
  { name: 'Vadodara Airport', code: 'BDQ', city: 'Vadodara', lat: 22.3362, lng: 73.2264, distanceFromCity: 6 },
  { name: 'Rajkot Airport', code: 'RAJ', city: 'Rajkot', lat: 22.3092, lng: 70.7795, distanceFromCity: 4 },
  { name: 'Udaipur Airport', code: 'UDR', city: 'Udaipur', lat: 24.6177, lng: 73.8961, distanceFromCity: 22 },
  { name: 'Jodhpur Airport', code: 'JDH', city: 'Jodhpur', lat: 26.2511, lng: 73.0489, distanceFromCity: 5 },
  { name: 'Raja Bhoj Airport', code: 'BHO', city: 'Bhopal', lat: 23.2875, lng: 77.3374, distanceFromCity: 12 },
  { name: 'Devi Ahilyabai Holkar Airport', code: 'IDR', city: 'Indore', lat: 22.7217, lng: 75.8011, distanceFromCity: 8 },
  { name: 'Dr. Babasaheb Ambedkar International Airport', code: 'NAG', city: 'Nagpur', lat: 21.0922, lng: 79.0472, distanceFromCity: 8 },

  // South India Airports
  { name: 'Tiruchirappalli International Airport', code: 'TRZ', city: 'Tiruchirappalli', lat: 10.7654, lng: 78.7097, distanceFromCity: 6 },
  { name: 'Madurai Airport', code: 'IXM', city: 'Madurai', lat: 9.8345, lng: 78.0934, distanceFromCity: 12 },
  { name: 'Tirupati Airport', code: 'TIR', city: 'Tirupati', lat: 13.6325, lng: 79.5433, distanceFromCity: 15 },
  { name: 'Visakhapatnam Airport', code: 'VTZ', city: 'Visakhapatnam', lat: 17.7212, lng: 83.2245, distanceFromCity: 10 },
  { name: 'Vijayawada Airport', code: 'VGA', city: 'Vijayawada', lat: 16.5304, lng: 80.7968, distanceFromCity: 20 },
  { name: 'Mysore Airport', code: 'MYQ', city: 'Mysore', lat: 12.2300, lng: 76.6556, distanceFromCity: 10 },
  { name: 'Hubli Airport', code: 'HBX', city: 'Hubli', lat: 15.3617, lng: 75.0849, distanceFromCity: 8 },

  // East & Northeast India Airports
  { name: 'Lokpriya Gopinath Bordoloi International Airport', code: 'GAU', city: 'Guwahati', lat: 26.1061, lng: 91.5859, distanceFromCity: 25 },
  { name: 'Biju Patnaik International Airport', code: 'BBI', city: 'Bhubaneswar', lat: 20.2444, lng: 85.8178, distanceFromCity: 4 },
  { name: 'Birsa Munda Airport', code: 'IXR', city: 'Ranchi', lat: 23.3143, lng: 85.3217, distanceFromCity: 7 },
  { name: 'Bagdogra Airport', code: 'IXB', city: 'Darjeeling', lat: 26.6812, lng: 88.3286, distanceFromCity: 90 },
  { name: 'Pakyong Airport', code: 'PYG', city: 'Gangtok', lat: 27.2256, lng: 88.5869, distanceFromCity: 35 },
];

// Airport transfer pricing per category (price per km from airport)
const airportTransferPricing = {
  'car-rental-hatchback': { perKm: 18, baseFare: 299, waitingCharge: 100, nightSurcharge: 200 },
  'car-rental-sedan': { perKm: 22, baseFare: 399, waitingCharge: 150, nightSurcharge: 250 },
  'car-rental-sedan-executive': { perKm: 28, baseFare: 599, waitingCharge: 200, nightSurcharge: 350 },
  'car-rental-suv': { perKm: 28, baseFare: 599, waitingCharge: 200, nightSurcharge: 350 },
  'car-rental-suv-plus': { perKm: 32, baseFare: 799, waitingCharge: 250, nightSurcharge: 400 },
  'car-rental-innova-crysta': { perKm: 38, baseFare: 999, waitingCharge: 300, nightSurcharge: 500 },
  'car-rental-tempo-9-seater': { perKm: 42, baseFare: 1299, waitingCharge: 350, nightSurcharge: 600 },
  'car-rental-tempo-12-seater': { perKm: 48, baseFare: 1599, waitingCharge: 400, nightSurcharge: 700 },
  'car-rental-tempo-17-seater': { perKm: 55, baseFare: 1999, waitingCharge: 500, nightSurcharge: 800 },
  'car-rental-luxury-sedan': { perKm: 120, baseFare: 3999, waitingCharge: 800, nightSurcharge: 1500 },
  'car-rental-luxury-suv': { perKm: 150, baseFare: 4999, waitingCharge: 1000, nightSurcharge: 2000 },
};

// Popular airport to nearby city routes
const airportToNearbyRoutes = [
  // Delhi Airport routes
  { airport: 'DEL', to: 'Gurugram', distance: 25, duration: '45m' },
  { airport: 'DEL', to: 'Noida', distance: 40, duration: '1h' },
  { airport: 'DEL', to: 'Ghaziabad', distance: 45, duration: '1h 15m' },
  { airport: 'DEL', to: 'Faridabad', distance: 35, duration: '50m' },

  // Mumbai Airport routes
  { airport: 'BOM', to: 'Navi Mumbai', distance: 25, duration: '40m' },
  { airport: 'BOM', to: 'Thane', distance: 22, duration: '35m' },
  { airport: 'BOM', to: 'Pune', distance: 170, duration: '3h' },
  { airport: 'BOM', to: 'Lonavala', distance: 100, duration: '2h' },

  // Bangalore Airport routes
  { airport: 'BLR', to: 'Electronic City', distance: 55, duration: '1h 30m' },
  { airport: 'BLR', to: 'Whitefield', distance: 35, duration: '1h' },
  { airport: 'BLR', to: 'Mysore', distance: 180, duration: '3h 30m' },

  // Chennai Airport routes
  { airport: 'MAA', to: 'Pondicherry', distance: 160, duration: '3h' },
  { airport: 'MAA', to: 'Mahabalipuram', distance: 55, duration: '1h 15m' },
  { airport: 'MAA', to: 'Vellore', distance: 140, duration: '2h 30m' },

  // Hyderabad Airport routes
  { airport: 'HYD', to: 'Secunderabad', distance: 35, duration: '50m' },
  { airport: 'HYD', to: 'HITEC City', distance: 40, duration: '1h' },

  // Goa Airport routes
  { airport: 'GOI', to: 'Panaji', distance: 30, duration: '45m' },
  { airport: 'GOI', to: 'Calangute', distance: 40, duration: '1h' },
  { airport: 'GOI', to: 'Candolim', distance: 38, duration: '55m' },
  { airport: 'GOI', to: 'Baga', distance: 42, duration: '1h 5m' },
  { airport: 'GOI', to: 'Vagator', distance: 48, duration: '1h 15m' },
  { airport: 'GOI', to: 'Anjuna', distance: 45, duration: '1h 10m' },
  { airport: 'GOX', to: 'Panaji', distance: 45, duration: '1h' },
  { airport: 'GOX', to: 'Calangute', distance: 35, duration: '50m' },

  // Jaipur Airport routes
  { airport: 'JAI', to: 'Ajmer', distance: 140, duration: '2h 30m' },
  { airport: 'JAI', to: 'Pushkar', distance: 155, duration: '2h 45m' },

  // Kochi Airport routes
  { airport: 'COK', to: 'Munnar', distance: 130, duration: '3h 30m' },
  { airport: 'COK', to: 'Alleppey', distance: 85, duration: '2h' },
  { airport: 'COK', to: 'Thekkady', distance: 160, duration: '4h' },

  // Bagdogra Airport routes
  { airport: 'IXB', to: 'Siliguri', distance: 15, duration: '30m' },
  { airport: 'IXB', to: 'Darjeeling', distance: 90, duration: '3h' },
  { airport: 'IXB', to: 'Gangtok', distance: 125, duration: '4h' },
  { airport: 'IXB', to: 'Kalimpong', distance: 75, duration: '2h 30m' },
];

async function seedAirportData() {
  console.log('✈️  Starting Airport Data Seeding...\n');

  try {
    await prisma.$executeRawUnsafe('SET FOREIGN_KEY_CHECKS = 0');

    // Get existing location count for ID generation
    const existingLocCount = await prisma.location.count();
    let nextLocId = existingLocCount + 1;

    // Get city location map
    const cities = await prisma.location.findMany({ where: { type: 'CITY' } });
    const cityMap = {};
    for (const city of cities) {
      cityMap[city.name] = city.id;
    }

    // 1. Add Airport Locations
    console.log('🛫 Adding Airport Locations...');
    let airportsAdded = 0;
    const airportMap = {};

    for (const airport of indianAirports) {
      const cityId = cityMap[airport.city];
      if (!cityId) {
        console.log(`  ⚠️  City not found: ${airport.city}`);
        continue;
      }

      // Check if airport already exists
      const existingAirport = await prisma.location.findFirst({
        where: { code: airport.code, type: 'AIRPORT' }
      });

      if (existingAirport) {
        airportMap[airport.code] = existingAirport.id;
        console.log(`  ⏭️  Airport exists: ${airport.name} (${airport.code})`);
        continue;
      }

      const airportId = `LOC_${nextLocId++}`;
      const slug = `${airport.city.toLowerCase().replace(/\s+/g, '-')}-airport-${airport.code.toLowerCase()}`;

      await prisma.$executeRawUnsafe(`
        INSERT IGNORE INTO locations (id, name, slug, type, parentId, code, latitude, longitude, isActive, displayOrder, description, createdAt, updatedAt)
        VALUES ('${airportId}', '${airport.name.replace(/'/g, "''")}', '${slug}', 'AIRPORT', '${cityId}', '${airport.code}', ${airport.lat}, ${airport.lng}, 1, 0, 'Distance from city center: ${airport.distanceFromCity} km', NOW(), NOW())
      `);

      airportMap[airport.code] = airportId;
      airportsAdded++;
      console.log(`  ✅ Added: ${airport.name} (${airport.code})`);
    }
    console.log(`  Total: ${airportsAdded} airports added\n`);

    // 2. Enable airports for car rental service
    console.log('🔗 Enabling Airports for Car Rental Service...');
    let airportServicesAdded = 0;

    // Get existing service location count
    const existingSLCount = await prisma.serviceLocation.count();
    let nextSLId = existingSLCount + 1;

    for (const [code, airportId] of Object.entries(airportMap)) {
      const existing = await prisma.serviceLocation.findFirst({
        where: { serviceId: CAR_RENTAL_SERVICE_ID, locationId: airportId }
      });

      if (!existing) {
        const slId = `SL_${nextSLId++}`;
        await prisma.$executeRawUnsafe(`
          INSERT IGNORE INTO service_locations (id, serviceId, locationId, isActive, createdAt, updatedAt)
          VALUES ('${slId}', '${CAR_RENTAL_SERVICE_ID}', '${airportId}', 1, NOW(), NOW())
        `);
        airportServicesAdded++;
      }
    }
    console.log(`  ✅ Enabled ${airportServicesAdded} airports for car rental\n`);

    // 3. Get vehicle categories for route packages
    console.log('📦 Loading Vehicle Categories...');
    const categories = await prisma.chauffeurVehicleCategory.findMany({
      where: { serviceId: CAR_RENTAL_SERVICE_ID }
    });
    const categoryMap = {};
    for (const cat of categories) {
      categoryMap[cat.slug] = cat.id;
    }
    console.log(`  Loaded ${Object.keys(categoryMap).length} categories\n`);

    // Get all locations for route creation
    const allLocations = await prisma.location.findMany();
    const locationByName = {};
    for (const loc of allLocations) {
      locationByName[loc.name] = loc.id;
    }

    // 4. Create Airport to City Center Route Packages
    console.log('🛣️  Creating Airport Transfer Routes...');
    let routesCreated = 0;

    // Get existing route count
    const existingRouteCount = await prisma.chauffeurRoutePackage.count();
    let nextRouteId = existingRouteCount + 1;

    // Create routes from each airport to its city center
    for (const airport of indianAirports) {
      const airportId = airportMap[airport.code];
      const cityId = cityMap[airport.city];

      if (!airportId || !cityId) continue;

      for (const [catSlug, catId] of Object.entries(categoryMap)) {
        const pricing = airportTransferPricing[catSlug];
        if (!pricing) continue;

        const basePrice = Math.round(pricing.baseFare + (airport.distanceFromCity * pricing.perKm));

        // Check if route exists
        const existing = await prisma.chauffeurRoutePackage.findFirst({
          where: { vehicleCategoryId: catId, fromLocationId: airportId, toLocationId: cityId }
        });

        if (!existing) {
          const routeId = `CRP_${nextRouteId++}`;
          const duration = airport.distanceFromCity < 20 ? '30-45 min' :
                          airport.distanceFromCity < 40 ? '45-60 min' : '1-1.5 hr';
          const routeDesc = `${airport.code} Airport to ${airport.city} City Center`;

          await prisma.$executeRawUnsafe(`
            INSERT IGNORE INTO chauffeur_route_packages (id, vehicleCategoryId, fromLocationId, toLocationId, estimatedKm, estimatedDuration, routeDescription, basePrice, returnMultiplier, tollsEstimate, statePermitCharge, nightSurcharge, airportSurcharge, isPopular, displayOrder, isActive, createdAt, updatedAt)
            VALUES ('${routeId}', '${catId}', '${airportId}', '${cityId}', ${airport.distanceFromCity}, '${duration}', '${routeDesc}', ${basePrice}, 1.8, 0, 0, ${pricing.nightSurcharge}, 0, 1, ${routesCreated}, 1, NOW(), NOW())
          `);
          routesCreated++;

          // Also create reverse route (City to Airport)
          const reverseRouteId = `CRP_${nextRouteId++}`;
          const reverseDesc = `${airport.city} City Center to ${airport.code} Airport`;
          await prisma.$executeRawUnsafe(`
            INSERT IGNORE INTO chauffeur_route_packages (id, vehicleCategoryId, fromLocationId, toLocationId, estimatedKm, estimatedDuration, routeDescription, basePrice, returnMultiplier, tollsEstimate, statePermitCharge, nightSurcharge, airportSurcharge, isPopular, displayOrder, isActive, createdAt, updatedAt)
            VALUES ('${reverseRouteId}', '${catId}', '${cityId}', '${airportId}', ${airport.distanceFromCity}, '${duration}', '${reverseDesc}', ${basePrice}, 1.8, 0, 0, ${pricing.nightSurcharge}, 0, 1, ${routesCreated}, 1, NOW(), NOW())
          `);
          routesCreated++;
        }
      }
    }
    console.log(`  ✅ Created ${routesCreated} airport transfer routes\n`);

    // 5. Create Airport to Nearby City Routes
    console.log('🛣️  Creating Airport to Nearby City Routes...');
    let nearbyRoutesCreated = 0;

    for (const route of airportToNearbyRoutes) {
      const airportId = airportMap[route.airport];
      const toId = locationByName[route.to];

      if (!airportId || !toId) continue;

      for (const [catSlug, catId] of Object.entries(categoryMap)) {
        const pricing = airportTransferPricing[catSlug];
        if (!pricing) continue;

        const basePrice = Math.round(pricing.baseFare + (route.distance * pricing.perKm));

        const existing = await prisma.chauffeurRoutePackage.findFirst({
          where: { vehicleCategoryId: catId, fromLocationId: airportId, toLocationId: toId }
        });

        if (!existing) {
          const routeId = `CRP_${nextRouteId++}`;
          const routeDesc = `${route.airport} Airport to ${route.to}`;

          await prisma.$executeRawUnsafe(`
            INSERT IGNORE INTO chauffeur_route_packages (id, vehicleCategoryId, fromLocationId, toLocationId, estimatedKm, estimatedDuration, routeDescription, basePrice, returnMultiplier, tollsEstimate, statePermitCharge, nightSurcharge, airportSurcharge, isPopular, displayOrder, isActive, createdAt, updatedAt)
            VALUES ('${routeId}', '${catId}', '${airportId}', '${toId}', ${route.distance}, '${route.duration}', '${routeDesc}', ${basePrice}, 1.8, 0, 0, ${pricing.nightSurcharge}, 0, 1, ${nearbyRoutesCreated}, 1, NOW(), NOW())
          `);
          nearbyRoutesCreated++;
        }
      }
    }
    console.log(`  ✅ Created ${nearbyRoutesCreated} airport to nearby city routes\n`);

    // 6. Add Airport to City Distance Matrix
    console.log('📏 Adding Airport Distance Matrix...');
    let distancesCreated = 0;

    const existingDMCount = await prisma.$queryRaw`SELECT COUNT(*) as cnt FROM city_distance_matrix`;
    let nextDMId = parseInt(existingDMCount[0].cnt) + 1;

    for (const airport of indianAirports) {
      const airportId = airportMap[airport.code];
      const cityId = cityMap[airport.city];

      if (!airportId || !cityId) continue;

      const durationMinutes = airport.distanceFromCity < 20 ? 35 :
                             airport.distanceFromCity < 40 ? 55 : 75;

      // Forward direction
      const existingFwd = await prisma.$queryRaw`
        SELECT id FROM city_distance_matrix WHERE fromLocationId = ${airportId} AND toLocationId = ${cityId}
      `;

      if (existingFwd.length === 0) {
        const dmId = `CDM_${nextDMId++}`;
        await prisma.$executeRawUnsafe(`
          INSERT IGNORE INTO city_distance_matrix (id, fromLocationId, toLocationId, distanceKm, durationMinutes, durationText, routeVia, tollEstimate, statePermit, isVerified, source, isActive, createdAt, updatedAt)
          VALUES ('${dmId}', '${airportId}', '${cityId}', ${airport.distanceFromCity}, ${durationMinutes}, '${durationMinutes} min', 'Airport Road', 0, 0, 1, 'airport-data', 1, NOW(), NOW())
        `);
        distancesCreated++;
      }

      // Reverse direction
      const existingRev = await prisma.$queryRaw`
        SELECT id FROM city_distance_matrix WHERE fromLocationId = ${cityId} AND toLocationId = ${airportId}
      `;

      if (existingRev.length === 0) {
        const dmId = `CDM_${nextDMId++}`;
        await prisma.$executeRawUnsafe(`
          INSERT IGNORE INTO city_distance_matrix (id, fromLocationId, toLocationId, distanceKm, durationMinutes, durationText, routeVia, tollEstimate, statePermit, isVerified, source, isActive, createdAt, updatedAt)
          VALUES ('${dmId}', '${cityId}', '${airportId}', ${airport.distanceFromCity}, ${durationMinutes}, '${durationMinutes} min', 'Airport Road', 0, 0, 1, 'airport-data', 1, NOW(), NOW())
        `);
        distancesCreated++;
      }
    }
    console.log(`  ✅ Created ${distancesCreated} airport distance entries\n`);

    // 7. Create Airport City Pricing
    console.log('💰 Creating Airport Transfer Pricing...');
    let pricingCreated = 0;

    const existingCPCount = await prisma.chauffeurCityPricing.count();
    let nextCPId = existingCPCount + 1;

    for (const [code, airportId] of Object.entries(airportMap)) {
      for (const [catSlug, catId] of Object.entries(categoryMap)) {
        const pricing = airportTransferPricing[catSlug];
        if (!pricing) continue;

        const existing = await prisma.chauffeurCityPricing.findFirst({
          where: { vehicleCategoryId: catId, locationId: airportId }
        });

        if (!existing) {
          const cpId = `CCP_${nextCPId++}`;
          await prisma.$executeRawUnsafe(`
            INSERT IGNORE INTO chauffeur_city_pricing (id, vehicleCategoryId, locationId, baseKmRate, minKmPerDay, driverDayAllowance, driverNightAllowance, nightSurcharge, airportSurcharge, outstationMinDays, tollsIncluded, statePermitIncluded, parkingIncluded, isActive, createdAt, updatedAt)
            VALUES ('${cpId}', '${catId}', '${airportId}', ${pricing.perKm}, 50, 400, 350, ${pricing.nightSurcharge}, 300, 1, 0, 0, 1, 1, NOW(), NOW())
          `);
          pricingCreated++;
        }
      }
    }
    console.log(`  ✅ Created ${pricingCreated} airport pricing entries\n`);

    await prisma.$executeRawUnsafe('SET FOREIGN_KEY_CHECKS = 1');

    console.log('🎉 Airport Data Seeding Complete!\n');
    console.log('📊 Summary:');
    console.log(`  - Airports Added: ${airportsAdded}`);
    console.log(`  - Airport Services Enabled: ${airportServicesAdded}`);
    console.log(`  - Airport Transfer Routes: ${routesCreated}`);
    console.log(`  - Airport to Nearby Routes: ${nearbyRoutesCreated}`);
    console.log(`  - Distance Matrix Entries: ${distancesCreated}`);
    console.log(`  - Airport Pricing Entries: ${pricingCreated}`);

  } catch (error) {
    await prisma.$executeRawUnsafe('SET FOREIGN_KEY_CHECKS = 1');
    console.error('❌ Error:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

seedAirportData();
