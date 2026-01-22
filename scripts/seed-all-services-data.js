const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Service IDs
const SERVICES = {
  BIKE: 'SVC_1',
  SELF_DRIVE: 'SVC_2',
  BUS: 'SVC_3',
  TRUCK: 'SVC_4',
  CAR_RENTAL: 'SVC_5',
  PACKERS: 'SVC_6',
  EQUIPMENT: 'SVC_7',
  LUXURY: 'SVC_8',
};

// ========== BUS RENTAL DATA ==========
const busBrands = [
  { name: 'Volvo', slug: 'volvo', country: 'Sweden' },
  { name: 'Mercedes-Benz', slug: 'mercedes-benz-bus', country: 'Germany' },
  { name: 'Ashok Leyland', slug: 'ashok-leyland', country: 'India' },
  { name: 'Tata Motors', slug: 'tata-motors', country: 'India' },
  { name: 'Force Motors', slug: 'force-motors', country: 'India' },
  { name: 'BharatBenz', slug: 'bharatbenz', country: 'India' },
  { name: 'Eicher', slug: 'eicher', country: 'India' },
  { name: 'SML Isuzu', slug: 'sml-isuzu', country: 'India' },
];

const busCategories = [
  { name: 'Mini Bus', slug: 'mini-bus', description: '12-18 seater mini buses', seating: '12-18', displayOrder: 1 },
  { name: 'Tempo Traveller', slug: 'tempo-traveller', description: '12-26 seater tempo travellers', seating: '12-26', displayOrder: 2 },
  { name: 'Standard Bus', slug: 'standard-bus', description: '35-45 seater standard buses', seating: '35-45', displayOrder: 3 },
  { name: 'Semi Sleeper', slug: 'semi-sleeper', description: 'Semi sleeper coach buses', seating: '35-45', displayOrder: 4 },
  { name: 'Sleeper Bus', slug: 'sleeper-bus', description: 'Sleeper coach buses', seating: '30-40', displayOrder: 5 },
  { name: 'Luxury Bus', slug: 'luxury-bus', description: 'Luxury AC coaches', seating: '35-45', displayOrder: 6 },
  { name: 'Volvo Bus', slug: 'volvo-bus', description: 'Premium Volvo coaches', seating: '40-50', displayOrder: 7 },
];

const busModels = [
  // Tempo Traveller
  { brand: 'force-motors', name: 'Force Traveller 12 Seater', slug: 'force-traveller-12', category: 'tempo-traveller', seatingCapacity: 12, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 3500, isPopular: true },
  { brand: 'force-motors', name: 'Force Traveller 17 Seater', slug: 'force-traveller-17', category: 'tempo-traveller', seatingCapacity: 17, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 4500, isPopular: true },
  { brand: 'force-motors', name: 'Force Traveller 20 Seater', slug: 'force-traveller-20', category: 'tempo-traveller', seatingCapacity: 20, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 5000 },
  { brand: 'force-motors', name: 'Force Traveller 26 Seater', slug: 'force-traveller-26', category: 'tempo-traveller', seatingCapacity: 26, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 6000 },
  { brand: 'force-motors', name: 'Force Urbania', slug: 'force-urbania', category: 'tempo-traveller', seatingCapacity: 17, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 7000, tagline: 'Premium Traveller', isPopular: true },

  // Mini Bus
  { brand: 'tata-motors', name: 'Tata Winger 12 Seater', slug: 'tata-winger-12', category: 'mini-bus', seatingCapacity: 12, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 3000 },
  { brand: 'tata-motors', name: 'Tata Winger 15 Seater', slug: 'tata-winger-15', category: 'mini-bus', seatingCapacity: 15, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 3500 },
  { brand: 'ashok-leyland', name: 'Ashok Leyland Oyster', slug: 'ashok-leyland-oyster', category: 'mini-bus', seatingCapacity: 18, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 4000 },

  // Standard Bus
  { brand: 'tata-motors', name: 'Tata Starbus 35 Seater', slug: 'tata-starbus-35', category: 'standard-bus', seatingCapacity: 35, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 8000 },
  { brand: 'tata-motors', name: 'Tata Starbus 45 Seater', slug: 'tata-starbus-45', category: 'standard-bus', seatingCapacity: 45, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 10000 },
  { brand: 'ashok-leyland', name: 'Ashok Leyland Viking', slug: 'ashok-leyland-viking', category: 'standard-bus', seatingCapacity: 42, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 9000 },
  { brand: 'ashok-leyland', name: 'Ashok Leyland 12M', slug: 'ashok-leyland-12m', category: 'standard-bus', seatingCapacity: 49, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 11000 },
  { brand: 'eicher', name: 'Eicher Skyline Pro', slug: 'eicher-skyline-pro', category: 'standard-bus', seatingCapacity: 40, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 8500 },

  // Semi Sleeper
  { brand: 'bharatbenz', name: 'BharatBenz 1624 Semi Sleeper', slug: 'bharatbenz-1624-semi', category: 'semi-sleeper', seatingCapacity: 41, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 14000, isPopular: true },
  { brand: 'ashok-leyland', name: 'Ashok Leyland Semi Sleeper', slug: 'ashok-leyland-semi-sleeper', category: 'semi-sleeper', seatingCapacity: 40, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 13000 },
  { brand: 'tata-motors', name: 'Tata Magna Semi Sleeper', slug: 'tata-magna-semi', category: 'semi-sleeper', seatingCapacity: 41, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 13500 },

  // Sleeper Bus
  { brand: 'volvo', name: 'Volvo 9400 Sleeper', slug: 'volvo-9400-sleeper', category: 'sleeper-bus', seatingCapacity: 36, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 25000, tagline: 'Premium Sleeper', isPopular: true },
  { brand: 'mercedes-benz-bus', name: 'Mercedes Multi Axle Sleeper', slug: 'mercedes-multi-axle-sleeper', category: 'sleeper-bus', seatingCapacity: 38, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 28000 },
  { brand: 'ashok-leyland', name: 'Ashok Leyland Sleeper Coach', slug: 'ashok-leyland-sleeper', category: 'sleeper-bus', seatingCapacity: 36, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 18000 },

  // Luxury/Volvo Bus
  { brand: 'volvo', name: 'Volvo B8R 45 Seater', slug: 'volvo-b8r-45', category: 'volvo-bus', seatingCapacity: 45, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 22000, isPopular: true },
  { brand: 'volvo', name: 'Volvo B11R Multi Axle', slug: 'volvo-b11r-multi', category: 'volvo-bus', seatingCapacity: 49, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 30000, tagline: 'Ultimate Luxury' },
  { brand: 'volvo', name: 'Volvo 9600 AC Coach', slug: 'volvo-9600-ac', category: 'volvo-bus', seatingCapacity: 44, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 24000 },
  { brand: 'mercedes-benz-bus', name: 'Mercedes 2441 Luxury', slug: 'mercedes-2441-luxury', category: 'luxury-bus', seatingCapacity: 45, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 26000 },
  { brand: 'bharatbenz', name: 'BharatBenz 1017 Luxury', slug: 'bharatbenz-1017-luxury', category: 'luxury-bus', seatingCapacity: 35, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 15000 },
];

// ========== TRUCK RENTAL DATA ==========
const truckBrands = [
  { name: 'Tata Motors', slug: 'tata-trucks', country: 'India' },
  { name: 'Mahindra', slug: 'mahindra-trucks', country: 'India' },
  { name: 'Ashok Leyland', slug: 'ashok-leyland-trucks', country: 'India' },
  { name: 'Eicher', slug: 'eicher-trucks', country: 'India' },
  { name: 'BharatBenz', slug: 'bharatbenz-trucks', country: 'India' },
  { name: 'Isuzu', slug: 'isuzu-trucks', country: 'Japan' },
  { name: 'Force Motors', slug: 'force-trucks', country: 'India' },
];

const truckCategories = [
  { name: 'Mini Truck', slug: 'mini-truck', description: 'Small goods carrier up to 1 ton', loadCapacity: '500kg - 1 Ton', displayOrder: 1 },
  { name: 'Pickup Truck', slug: 'pickup-truck', description: 'Pickup trucks 1-2 ton capacity', loadCapacity: '1 - 2 Ton', displayOrder: 2 },
  { name: 'Light Truck', slug: 'light-truck', description: 'Light commercial vehicles 2-5 ton', loadCapacity: '2 - 5 Ton', displayOrder: 3 },
  { name: 'Medium Truck', slug: 'medium-truck', description: 'Medium duty trucks 5-10 ton', loadCapacity: '5 - 10 Ton', displayOrder: 4 },
  { name: 'Heavy Truck', slug: 'heavy-truck', description: 'Heavy duty trucks 10-20 ton', loadCapacity: '10 - 20 Ton', displayOrder: 5 },
  { name: 'Container Truck', slug: 'container-truck', description: 'Container carrier trucks', loadCapacity: '20+ Ton', displayOrder: 6 },
  { name: 'Trailer Truck', slug: 'trailer-truck', description: 'Multi-axle trailer trucks', loadCapacity: '30+ Ton', displayOrder: 7 },
];

const truckModels = [
  // Mini Trucks
  { brand: 'tata-trucks', name: 'Tata Ace Gold', slug: 'tata-ace-gold', category: 'mini-truck', loadCapacity: 750, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 1200, isPopular: true },
  { brand: 'tata-trucks', name: 'Tata Ace Mega', slug: 'tata-ace-mega', category: 'mini-truck', loadCapacity: 1000, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 1400 },
  { brand: 'mahindra-trucks', name: 'Mahindra Supro', slug: 'mahindra-supro', category: 'mini-truck', loadCapacity: 1000, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 1300 },
  { brand: 'mahindra-trucks', name: 'Mahindra Jeeto', slug: 'mahindra-jeeto', category: 'mini-truck', loadCapacity: 600, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 1000 },

  // Pickup Trucks
  { brand: 'tata-trucks', name: 'Tata Yodha', slug: 'tata-yodha', category: 'pickup-truck', loadCapacity: 1500, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 1800, isPopular: true },
  { brand: 'tata-trucks', name: 'Tata Intra V30', slug: 'tata-intra-v30', category: 'pickup-truck', loadCapacity: 1400, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 1600 },
  { brand: 'mahindra-trucks', name: 'Mahindra Bolero Pik-Up', slug: 'mahindra-bolero-pikup', category: 'pickup-truck', loadCapacity: 1700, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 1900, isPopular: true },
  { brand: 'isuzu-trucks', name: 'Isuzu D-Max', slug: 'isuzu-dmax', category: 'pickup-truck', loadCapacity: 1500, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 2200 },

  // Light Trucks
  { brand: 'tata-trucks', name: 'Tata 407', slug: 'tata-407', category: 'light-truck', loadCapacity: 2500, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 2500, isPopular: true },
  { brand: 'tata-trucks', name: 'Tata 709', slug: 'tata-709', category: 'light-truck', loadCapacity: 4000, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 3500 },
  { brand: 'eicher-trucks', name: 'Eicher Pro 2049', slug: 'eicher-pro-2049', category: 'light-truck', loadCapacity: 4500, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 3800 },
  { brand: 'ashok-leyland-trucks', name: 'Ashok Leyland Dost+', slug: 'ashok-leyland-dost-plus', category: 'light-truck', loadCapacity: 2000, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 2200 },
  { brand: 'ashok-leyland-trucks', name: 'Ashok Leyland Partner', slug: 'ashok-leyland-partner', category: 'light-truck', loadCapacity: 3500, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 3000 },

  // Medium Trucks
  { brand: 'tata-trucks', name: 'Tata 1109', slug: 'tata-1109', category: 'medium-truck', loadCapacity: 7000, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 5000, isPopular: true },
  { brand: 'tata-trucks', name: 'Tata 1412', slug: 'tata-1412', category: 'medium-truck', loadCapacity: 9000, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 6500 },
  { brand: 'eicher-trucks', name: 'Eicher Pro 3015', slug: 'eicher-pro-3015', category: 'medium-truck', loadCapacity: 8500, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 6000 },
  { brand: 'bharatbenz-trucks', name: 'BharatBenz 1015R', slug: 'bharatbenz-1015r', category: 'medium-truck', loadCapacity: 7500, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 5500 },
  { brand: 'ashok-leyland-trucks', name: 'Ashok Leyland Ecomet', slug: 'ashok-leyland-ecomet', category: 'medium-truck', loadCapacity: 8000, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 5800 },

  // Heavy Trucks
  { brand: 'tata-trucks', name: 'Tata LPT 1613', slug: 'tata-lpt-1613', category: 'heavy-truck', loadCapacity: 12000, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 8000 },
  { brand: 'tata-trucks', name: 'Tata Prima 2530.K', slug: 'tata-prima-2530k', category: 'heavy-truck', loadCapacity: 18000, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 12000, isPopular: true },
  { brand: 'ashok-leyland-trucks', name: 'Ashok Leyland 2518', slug: 'ashok-leyland-2518', category: 'heavy-truck', loadCapacity: 16000, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 10000 },
  { brand: 'bharatbenz-trucks', name: 'BharatBenz 2823R', slug: 'bharatbenz-2823r', category: 'heavy-truck', loadCapacity: 20000, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 14000 },
  { brand: 'eicher-trucks', name: 'Eicher Pro 6025T', slug: 'eicher-pro-6025t', category: 'heavy-truck', loadCapacity: 16500, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 11000 },

  // Container Trucks
  { brand: 'tata-trucks', name: 'Tata Signa 3118.T', slug: 'tata-signa-3118t', category: 'container-truck', loadCapacity: 22000, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 15000, isPopular: true },
  { brand: 'ashok-leyland-trucks', name: 'Ashok Leyland 3118', slug: 'ashok-leyland-3118', category: 'container-truck', loadCapacity: 23000, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 16000 },
  { brand: 'bharatbenz-trucks', name: 'BharatBenz 3123R', slug: 'bharatbenz-3123r', category: 'container-truck', loadCapacity: 24000, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 17000 },

  // Trailer Trucks
  { brand: 'tata-trucks', name: 'Tata Prima 4930.S', slug: 'tata-prima-4930s', category: 'trailer-truck', loadCapacity: 35000, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 22000, tagline: 'Long Haul Champion', isPopular: true },
  { brand: 'ashok-leyland-trucks', name: 'Ashok Leyland 4923', slug: 'ashok-leyland-4923', category: 'trailer-truck', loadCapacity: 37000, fuelType: 'Diesel', transmission: 'Manual', basePricePerDay: 24000 },
  { brand: 'bharatbenz-trucks', name: 'BharatBenz 5528TT', slug: 'bharatbenz-5528tt', category: 'trailer-truck', loadCapacity: 40000, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 28000 },
];

// ========== LUXURY CAR DATA ==========
const luxuryBrands = [
  { name: 'Mercedes-Benz', slug: 'mercedes-benz', country: 'Germany' },
  { name: 'BMW', slug: 'bmw', country: 'Germany' },
  { name: 'Audi', slug: 'audi', country: 'Germany' },
  { name: 'Jaguar', slug: 'jaguar', country: 'UK' },
  { name: 'Land Rover', slug: 'land-rover', country: 'UK' },
  { name: 'Porsche', slug: 'porsche', country: 'Germany' },
  { name: 'Bentley', slug: 'bentley', country: 'UK' },
  { name: 'Rolls Royce', slug: 'rolls-royce', country: 'UK' },
  { name: 'Ferrari', slug: 'ferrari', country: 'Italy' },
  { name: 'Lamborghini', slug: 'lamborghini', country: 'Italy' },
  { name: 'Maserati', slug: 'maserati', country: 'Italy' },
  { name: 'Aston Martin', slug: 'aston-martin', country: 'UK' },
  { name: 'Lexus', slug: 'lexus', country: 'Japan' },
  { name: 'Volvo', slug: 'volvo-cars', country: 'Sweden' },
];

const luxuryCategories = [
  { name: 'Luxury Sedan', slug: 'luxury-sedan', description: 'Premium sedans for executive travel', displayOrder: 1 },
  { name: 'Luxury SUV', slug: 'luxury-suv', description: 'High-end SUVs for comfort and style', displayOrder: 2 },
  { name: 'Sports Car', slug: 'sports-car', description: 'High-performance sports cars', displayOrder: 3 },
  { name: 'Super Car', slug: 'super-car', description: 'Exotic supercars for special occasions', displayOrder: 4 },
  { name: 'Convertible', slug: 'convertible', description: 'Open-top luxury convertibles', displayOrder: 5 },
  { name: 'Ultra Luxury', slug: 'ultra-luxury', description: 'The pinnacle of automotive luxury', displayOrder: 6 },
];

const luxuryModels = [
  // Mercedes-Benz
  { brand: 'mercedes-benz', name: 'Mercedes E-Class', slug: 'mercedes-e-class', category: 'luxury-sedan', seatingCapacity: 5, engineCC: 1991, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 8000, isPopular: true },
  { brand: 'mercedes-benz', name: 'Mercedes S-Class', slug: 'mercedes-s-class', category: 'luxury-sedan', seatingCapacity: 5, engineCC: 2999, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 25000, tagline: 'The Best or Nothing', isPopular: true },
  { brand: 'mercedes-benz', name: 'Mercedes GLE', slug: 'mercedes-gle', category: 'luxury-suv', seatingCapacity: 5, engineCC: 2999, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 15000, isPopular: true },
  { brand: 'mercedes-benz', name: 'Mercedes GLS', slug: 'mercedes-gls', category: 'luxury-suv', seatingCapacity: 7, engineCC: 2999, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 22000 },
  { brand: 'mercedes-benz', name: 'Mercedes AMG GT', slug: 'mercedes-amg-gt', category: 'sports-car', seatingCapacity: 2, engineCC: 3982, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 45000 },
  { brand: 'mercedes-benz', name: 'Mercedes Maybach', slug: 'mercedes-maybach', category: 'ultra-luxury', seatingCapacity: 4, engineCC: 3982, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 75000 },

  // BMW
  { brand: 'bmw', name: 'BMW 5 Series', slug: 'bmw-5-series', category: 'luxury-sedan', seatingCapacity: 5, engineCC: 1998, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 7500, isPopular: true },
  { brand: 'bmw', name: 'BMW 7 Series', slug: 'bmw-7-series', category: 'luxury-sedan', seatingCapacity: 5, engineCC: 2998, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 20000 },
  { brand: 'bmw', name: 'BMW X5', slug: 'bmw-x5', category: 'luxury-suv', seatingCapacity: 5, engineCC: 2998, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 12000, isPopular: true },
  { brand: 'bmw', name: 'BMW X7', slug: 'bmw-x7', category: 'luxury-suv', seatingCapacity: 7, engineCC: 2998, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 18000 },
  { brand: 'bmw', name: 'BMW Z4', slug: 'bmw-z4', category: 'convertible', seatingCapacity: 2, engineCC: 2998, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 15000 },
  { brand: 'bmw', name: 'BMW M8', slug: 'bmw-m8', category: 'sports-car', seatingCapacity: 4, engineCC: 4395, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 35000 },

  // Audi
  { brand: 'audi', name: 'Audi A6', slug: 'audi-a6', category: 'luxury-sedan', seatingCapacity: 5, engineCC: 1984, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 7000, isPopular: true },
  { brand: 'audi', name: 'Audi A8', slug: 'audi-a8', category: 'luxury-sedan', seatingCapacity: 5, engineCC: 2995, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 18000 },
  { brand: 'audi', name: 'Audi Q7', slug: 'audi-q7', category: 'luxury-suv', seatingCapacity: 7, engineCC: 2995, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 12000, isPopular: true },
  { brand: 'audi', name: 'Audi Q8', slug: 'audi-q8', category: 'luxury-suv', seatingCapacity: 5, engineCC: 2995, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 16000 },
  { brand: 'audi', name: 'Audi R8', slug: 'audi-r8', category: 'super-car', seatingCapacity: 2, engineCC: 5204, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 65000 },
  { brand: 'audi', name: 'Audi RS7', slug: 'audi-rs7', category: 'sports-car', seatingCapacity: 4, engineCC: 3996, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 40000 },

  // Jaguar & Land Rover
  { brand: 'jaguar', name: 'Jaguar XF', slug: 'jaguar-xf', category: 'luxury-sedan', seatingCapacity: 5, engineCC: 1999, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 8000 },
  { brand: 'jaguar', name: 'Jaguar F-Type', slug: 'jaguar-f-type', category: 'sports-car', seatingCapacity: 2, engineCC: 5000, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 35000, isPopular: true },
  { brand: 'land-rover', name: 'Range Rover Sport', slug: 'range-rover-sport', category: 'luxury-suv', seatingCapacity: 5, engineCC: 2996, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 18000, isPopular: true },
  { brand: 'land-rover', name: 'Range Rover Vogue', slug: 'range-rover-vogue', category: 'luxury-suv', seatingCapacity: 5, engineCC: 2996, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 28000, tagline: 'Above & Beyond' },
  { brand: 'land-rover', name: 'Range Rover Defender', slug: 'range-rover-defender', category: 'luxury-suv', seatingCapacity: 7, engineCC: 2996, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 15000 },

  // Porsche
  { brand: 'porsche', name: 'Porsche Cayenne', slug: 'porsche-cayenne', category: 'luxury-suv', seatingCapacity: 5, engineCC: 2995, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 25000, isPopular: true },
  { brand: 'porsche', name: 'Porsche Panamera', slug: 'porsche-panamera', category: 'luxury-sedan', seatingCapacity: 4, engineCC: 2894, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 30000 },
  { brand: 'porsche', name: 'Porsche 911', slug: 'porsche-911', category: 'sports-car', seatingCapacity: 2, engineCC: 2981, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 50000, tagline: 'Iconic Sports Car', isPopular: true },
  { brand: 'porsche', name: 'Porsche 718 Boxster', slug: 'porsche-718-boxster', category: 'convertible', seatingCapacity: 2, engineCC: 1988, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 35000 },

  // Ultra Luxury & Supercars
  { brand: 'bentley', name: 'Bentley Continental GT', slug: 'bentley-continental-gt', category: 'ultra-luxury', seatingCapacity: 4, engineCC: 5950, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 85000, isPopular: true },
  { brand: 'bentley', name: 'Bentley Flying Spur', slug: 'bentley-flying-spur', category: 'ultra-luxury', seatingCapacity: 4, engineCC: 5950, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 95000 },
  { brand: 'rolls-royce', name: 'Rolls Royce Ghost', slug: 'rolls-royce-ghost', category: 'ultra-luxury', seatingCapacity: 5, engineCC: 6749, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 150000, tagline: 'The Ultimate Luxury' },
  { brand: 'rolls-royce', name: 'Rolls Royce Phantom', slug: 'rolls-royce-phantom', category: 'ultra-luxury', seatingCapacity: 5, engineCC: 6749, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 200000 },
  { brand: 'rolls-royce', name: 'Rolls Royce Cullinan', slug: 'rolls-royce-cullinan', category: 'ultra-luxury', seatingCapacity: 5, engineCC: 6749, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 175000 },

  // Supercars
  { brand: 'ferrari', name: 'Ferrari Roma', slug: 'ferrari-roma', category: 'super-car', seatingCapacity: 2, engineCC: 3855, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 120000, isPopular: true },
  { brand: 'ferrari', name: 'Ferrari Portofino', slug: 'ferrari-portofino', category: 'super-car', seatingCapacity: 2, engineCC: 3855, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 130000 },
  { brand: 'ferrari', name: 'Ferrari 812 Superfast', slug: 'ferrari-812-superfast', category: 'super-car', seatingCapacity: 2, engineCC: 6496, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 175000 },
  { brand: 'lamborghini', name: 'Lamborghini Huracan', slug: 'lamborghini-huracan', category: 'super-car', seatingCapacity: 2, engineCC: 5204, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 150000, tagline: 'Raging Bull', isPopular: true },
  { brand: 'lamborghini', name: 'Lamborghini Urus', slug: 'lamborghini-urus', category: 'super-car', seatingCapacity: 5, engineCC: 3996, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 125000, isPopular: true },
  { brand: 'lamborghini', name: 'Lamborghini Aventador', slug: 'lamborghini-aventador', category: 'super-car', seatingCapacity: 2, engineCC: 6498, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 200000 },
  { brand: 'maserati', name: 'Maserati Ghibli', slug: 'maserati-ghibli', category: 'luxury-sedan', seatingCapacity: 5, engineCC: 2979, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 35000 },
  { brand: 'maserati', name: 'Maserati Quattroporte', slug: 'maserati-quattroporte', category: 'luxury-sedan', seatingCapacity: 5, engineCC: 3799, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 45000 },
  { brand: 'aston-martin', name: 'Aston Martin DB11', slug: 'aston-martin-db11', category: 'super-car', seatingCapacity: 2, engineCC: 3982, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 95000 },
  { brand: 'aston-martin', name: 'Aston Martin Vantage', slug: 'aston-martin-vantage', category: 'super-car', seatingCapacity: 2, engineCC: 3982, fuelType: 'Petrol', transmission: 'Automatic', basePricePerDay: 85000, isPopular: true },

  // Lexus & Volvo
  { brand: 'lexus', name: 'Lexus ES', slug: 'lexus-es', category: 'luxury-sedan', seatingCapacity: 5, engineCC: 2487, fuelType: 'Hybrid', transmission: 'Automatic', basePricePerDay: 8000 },
  { brand: 'lexus', name: 'Lexus LX', slug: 'lexus-lx', category: 'luxury-suv', seatingCapacity: 7, engineCC: 3445, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 18000 },
  { brand: 'volvo-cars', name: 'Volvo XC90', slug: 'volvo-xc90', category: 'luxury-suv', seatingCapacity: 7, engineCC: 1969, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 10000, isPopular: true },
  { brand: 'volvo-cars', name: 'Volvo S90', slug: 'volvo-s90', category: 'luxury-sedan', seatingCapacity: 5, engineCC: 1969, fuelType: 'Diesel', transmission: 'Automatic', basePricePerDay: 8500 },
];

// ========== EQUIPMENT RENTAL DATA ==========
const equipmentBrands = [
  { name: 'JCB', slug: 'jcb', country: 'UK' },
  { name: 'Caterpillar', slug: 'caterpillar', country: 'USA' },
  { name: 'Komatsu', slug: 'komatsu', country: 'Japan' },
  { name: 'Volvo CE', slug: 'volvo-ce', country: 'Sweden' },
  { name: 'Hitachi', slug: 'hitachi', country: 'Japan' },
  { name: 'TATA Hitachi', slug: 'tata-hitachi', country: 'India' },
  { name: 'L&T', slug: 'l-and-t', country: 'India' },
  { name: 'Escorts', slug: 'escorts', country: 'India' },
  { name: 'ACE', slug: 'ace-cranes', country: 'India' },
  { name: 'Cummins', slug: 'cummins', country: 'USA' },
  { name: 'Kirloskar', slug: 'kirloskar', country: 'India' },
];

const equipmentCategories = [
  { name: 'Excavator', slug: 'excavator', description: 'Hydraulic excavators for digging', displayOrder: 1 },
  { name: 'Backhoe Loader', slug: 'backhoe-loader', description: 'JCB and backhoe loaders', displayOrder: 2 },
  { name: 'Crane', slug: 'crane', description: 'Mobile and tower cranes', displayOrder: 3 },
  { name: 'Bulldozer', slug: 'bulldozer', description: 'Dozers for earthmoving', displayOrder: 4 },
  { name: 'Road Roller', slug: 'road-roller', description: 'Compaction equipment', displayOrder: 5 },
  { name: 'Concrete Equipment', slug: 'concrete-equipment', description: 'Mixers, pumps and batching plants', displayOrder: 6 },
  { name: 'Generator', slug: 'generator', description: 'Power generators - DG sets', displayOrder: 7 },
  { name: 'Forklift', slug: 'forklift', description: 'Material handling forklifts', displayOrder: 8 },
  { name: 'Tower Crane', slug: 'tower-crane', description: 'Fixed tower cranes for construction', displayOrder: 9 },
  { name: 'Compressor', slug: 'compressor', description: 'Air compressors', displayOrder: 10 },
];

const equipmentModels = [
  // Excavators
  { brand: 'jcb', name: 'JCB JS120', slug: 'jcb-js120', category: 'excavator', specs: '12 Ton', basePricePerDay: 8000, isPopular: true },
  { brand: 'jcb', name: 'JCB JS205', slug: 'jcb-js205', category: 'excavator', specs: '20 Ton', basePricePerDay: 12000 },
  { brand: 'tata-hitachi', name: 'Tata Hitachi EX200', slug: 'tata-hitachi-ex200', category: 'excavator', specs: '20 Ton', basePricePerDay: 11000, isPopular: true },
  { brand: 'komatsu', name: 'Komatsu PC200', slug: 'komatsu-pc200', category: 'excavator', specs: '20 Ton', basePricePerDay: 13000 },
  { brand: 'caterpillar', name: 'CAT 320D', slug: 'cat-320d', category: 'excavator', specs: '20 Ton', basePricePerDay: 15000 },
  { brand: 'volvo-ce', name: 'Volvo EC210', slug: 'volvo-ec210', category: 'excavator', specs: '21 Ton', basePricePerDay: 14000 },
  { brand: 'hitachi', name: 'Hitachi ZX350', slug: 'hitachi-zx350', category: 'excavator', specs: '35 Ton', basePricePerDay: 22000 },

  // Backhoe Loaders
  { brand: 'jcb', name: 'JCB 3DX', slug: 'jcb-3dx', category: 'backhoe-loader', specs: '76 HP', basePricePerDay: 4500, tagline: 'India\'s Favorite JCB', isPopular: true },
  { brand: 'jcb', name: 'JCB 3DX Super', slug: 'jcb-3dx-super', category: 'backhoe-loader', specs: '92 HP', basePricePerDay: 5500 },
  { brand: 'caterpillar', name: 'CAT 424B', slug: 'cat-424b', category: 'backhoe-loader', specs: '76 HP', basePricePerDay: 5000, isPopular: true },
  { brand: 'tata-hitachi', name: 'Tata Hitachi Shinrai', slug: 'tata-hitachi-shinrai', category: 'backhoe-loader', specs: '74 HP', basePricePerDay: 4000 },
  { brand: 'escorts', name: 'Escorts Digmax-II', slug: 'escorts-digmax-2', category: 'backhoe-loader', specs: '76 HP', basePricePerDay: 3800 },

  // Cranes
  { brand: 'ace-cranes', name: 'ACE 14 Ton Crane', slug: 'ace-14-ton', category: 'crane', specs: '14 Ton Capacity', basePricePerDay: 8000, isPopular: true },
  { brand: 'ace-cranes', name: 'ACE 20 Ton Crane', slug: 'ace-20-ton', category: 'crane', specs: '20 Ton Capacity', basePricePerDay: 12000 },
  { brand: 'ace-cranes', name: 'ACE 30 Ton Crane', slug: 'ace-30-ton', category: 'crane', specs: '30 Ton Capacity', basePricePerDay: 18000 },
  { brand: 'l-and-t', name: 'L&T 50 Ton Crane', slug: 'l-and-t-50-ton', category: 'crane', specs: '50 Ton Capacity', basePricePerDay: 28000, isPopular: true },
  { brand: 'l-and-t', name: 'L&T 100 Ton Crane', slug: 'l-and-t-100-ton', category: 'crane', specs: '100 Ton Capacity', basePricePerDay: 55000 },

  // Bulldozers
  { brand: 'caterpillar', name: 'CAT D6', slug: 'cat-d6', category: 'bulldozer', specs: '165 HP', basePricePerDay: 18000, isPopular: true },
  { brand: 'komatsu', name: 'Komatsu D65', slug: 'komatsu-d65', category: 'bulldozer', specs: '170 HP', basePricePerDay: 17000 },
  { brand: 'caterpillar', name: 'CAT D8', slug: 'cat-d8', category: 'bulldozer', specs: '310 HP', basePricePerDay: 28000 },

  // Road Rollers
  { brand: 'jcb', name: 'JCB VMT 860', slug: 'jcb-vmt-860', category: 'road-roller', specs: '8 Ton', basePricePerDay: 5000, isPopular: true },
  { brand: 'caterpillar', name: 'CAT CS533E', slug: 'cat-cs533e', category: 'road-roller', specs: '10 Ton', basePricePerDay: 6000 },
  { brand: 'volvo-ce', name: 'Volvo SD110', slug: 'volvo-sd110', category: 'road-roller', specs: '11 Ton', basePricePerDay: 6500 },

  // Generators
  { brand: 'cummins', name: 'Cummins 62.5 KVA', slug: 'cummins-62kva', category: 'generator', specs: '62.5 KVA', basePricePerDay: 3000, isPopular: true },
  { brand: 'cummins', name: 'Cummins 125 KVA', slug: 'cummins-125kva', category: 'generator', specs: '125 KVA', basePricePerDay: 5000 },
  { brand: 'cummins', name: 'Cummins 250 KVA', slug: 'cummins-250kva', category: 'generator', specs: '250 KVA', basePricePerDay: 8000, isPopular: true },
  { brand: 'cummins', name: 'Cummins 500 KVA', slug: 'cummins-500kva', category: 'generator', specs: '500 KVA', basePricePerDay: 15000 },
  { brand: 'kirloskar', name: 'Kirloskar 125 KVA', slug: 'kirloskar-125kva', category: 'generator', specs: '125 KVA', basePricePerDay: 4500 },
  { brand: 'kirloskar', name: 'Kirloskar 250 KVA', slug: 'kirloskar-250kva', category: 'generator', specs: '250 KVA', basePricePerDay: 7500 },

  // Forklifts
  { brand: 'jcb', name: 'JCB 930 Forklift', slug: 'jcb-930-forklift', category: 'forklift', specs: '3 Ton', basePricePerDay: 3500, isPopular: true },
  { brand: 'caterpillar', name: 'CAT DP35', slug: 'cat-dp35', category: 'forklift', specs: '3.5 Ton', basePricePerDay: 4000 },
  { brand: 'komatsu', name: 'Komatsu FD50', slug: 'komatsu-fd50', category: 'forklift', specs: '5 Ton', basePricePerDay: 5500 },

  // Concrete Equipment
  { brand: 'jcb', name: 'JCB Concrete Mixer', slug: 'jcb-concrete-mixer', category: 'concrete-equipment', specs: '10/7 CFT', basePricePerDay: 2500 },
  { brand: 'l-and-t', name: 'L&T Batching Plant', slug: 'l-and-t-batching', category: 'concrete-equipment', specs: '30 Cu.m/hr', basePricePerDay: 25000, isPopular: true },
  { brand: 'l-and-t', name: 'L&T Concrete Pump', slug: 'l-and-t-pump', category: 'concrete-equipment', specs: '36m Boom', basePricePerDay: 18000 },
];

async function seedAllServicesData() {
  console.log('=== Starting All Services Data Seed ===\n');

  try {
    // ========== BUS RENTAL ==========
    console.log('========== BUS RENTAL ==========');

    // Add brands
    console.log('\n1. Adding Bus brands...');
    const busBrandMap = {};
    for (const brand of busBrands) {
      const existing = await prisma.brand.findFirst({ where: { slug: brand.slug } });
      if (existing) {
        busBrandMap[brand.slug] = existing.id;
      } else {
        const created = await prisma.brand.create({
          data: {
            id: `BRAND_BUS_${brand.slug.toUpperCase().replace(/-/g, '_')}`,
            name: brand.name,
            slug: brand.slug,
            country: brand.country,
            serviceId: SERVICES.BUS,
            isActive: true,
          }
        });
        busBrandMap[brand.slug] = created.id;
        console.log(`  Added: ${brand.name}`);
      }
    }

    // Add fleet categories for buses
    console.log('\n2. Adding Bus categories...');
    const busCatMap = {};
    for (const cat of busCategories) {
      const existing = await prisma.fleetCategory.findFirst({ where: { slug: cat.slug } });
      if (existing) {
        busCatMap[cat.slug] = existing.id;
      } else {
        const created = await prisma.fleetCategory.create({
          data: {
            id: `FCAT_BUS_${cat.slug.toUpperCase().replace(/-/g, '_')}`,
            name: cat.name,
            slug: cat.slug,
            description: cat.description,
            displayOrder: cat.displayOrder,
            isActive: true,
          }
        });
        busCatMap[cat.slug] = created.id;
        console.log(`  Added: ${cat.name}`);
      }
    }

    // Add bus models
    console.log('\n3. Adding Bus models...');
    for (const model of busModels) {
      const existing = await prisma.vehicleModel.findFirst({ where: { slug: model.slug } });
      if (!existing && busBrandMap[model.brand]) {
        await prisma.vehicleModel.create({
          data: {
            id: `VM_BUS_${model.slug.toUpperCase().replace(/-/g, '_')}`,
            name: model.name,
            slug: model.slug,
            serviceId: SERVICES.BUS,
            brandId: busBrandMap[model.brand],
            seatingCapacity: model.seatingCapacity,
            fuelType: model.fuelType,
            transmission: model.transmission,
            basePricePerDay: model.basePricePerDay,
            tagline: model.tagline || null,
            isPopular: model.isPopular || false,
            isActive: true,
            rating: 4.3 + Math.random() * 0.5,
          }
        });
        console.log(`  Added: ${model.name}`);
      }
    }

    // ========== TRUCK RENTAL ==========
    console.log('\n========== TRUCK RENTAL ==========');

    console.log('\n1. Adding Truck brands...');
    const truckBrandMap = {};
    for (const brand of truckBrands) {
      const existing = await prisma.brand.findFirst({ where: { slug: brand.slug } });
      if (existing) {
        truckBrandMap[brand.slug] = existing.id;
      } else {
        const created = await prisma.brand.create({
          data: {
            id: `BRAND_TRUCK_${brand.slug.toUpperCase().replace(/-/g, '_')}`,
            name: brand.name,
            slug: brand.slug,
            country: brand.country,
            serviceId: SERVICES.TRUCK,
            isActive: true,
          }
        });
        truckBrandMap[brand.slug] = created.id;
        console.log(`  Added: ${brand.name}`);
      }
    }

    console.log('\n2. Adding Truck categories...');
    const truckCatMap = {};
    for (const cat of truckCategories) {
      const existing = await prisma.fleetCategory.findFirst({ where: { slug: cat.slug } });
      if (existing) {
        truckCatMap[cat.slug] = existing.id;
      } else {
        const created = await prisma.fleetCategory.create({
          data: {
            id: `FCAT_TRUCK_${cat.slug.toUpperCase().replace(/-/g, '_')}`,
            name: cat.name,
            slug: cat.slug,
            description: cat.description,
            displayOrder: cat.displayOrder,
            isActive: true,
          }
        });
        truckCatMap[cat.slug] = created.id;
        console.log(`  Added: ${cat.name}`);
      }
    }

    console.log('\n3. Adding Truck models...');
    for (const model of truckModels) {
      const existing = await prisma.vehicleModel.findFirst({ where: { slug: model.slug } });
      if (!existing && truckBrandMap[model.brand]) {
        await prisma.vehicleModel.create({
          data: {
            id: `VM_TRUCK_${model.slug.toUpperCase().replace(/-/g, '_')}`,
            name: model.name,
            slug: model.slug,
            serviceId: SERVICES.TRUCK,
            brandId: truckBrandMap[model.brand],
            loadCapacity: model.loadCapacity,
            fuelType: model.fuelType,
            transmission: model.transmission,
            basePricePerDay: model.basePricePerDay,
            tagline: model.tagline || null,
            isPopular: model.isPopular || false,
            isActive: true,
            rating: 4.2 + Math.random() * 0.5,
          }
        });
        console.log(`  Added: ${model.name}`);
      }
    }

    // ========== LUXURY CAR ==========
    console.log('\n========== LUXURY CAR ==========');

    console.log('\n1. Adding Luxury brands...');
    const luxuryBrandMap = {};
    for (const brand of luxuryBrands) {
      const existing = await prisma.brand.findFirst({ where: { slug: brand.slug } });
      if (existing) {
        luxuryBrandMap[brand.slug] = existing.id;
      } else {
        const created = await prisma.brand.create({
          data: {
            id: `BRAND_LUX_${brand.slug.toUpperCase().replace(/-/g, '_')}`,
            name: brand.name,
            slug: brand.slug,
            country: brand.country,
            serviceId: SERVICES.LUXURY,
            isActive: true,
          }
        });
        luxuryBrandMap[brand.slug] = created.id;
        console.log(`  Added: ${brand.name}`);
      }
    }

    console.log('\n2. Adding Luxury categories...');
    const luxuryCatMap = {};
    for (const cat of luxuryCategories) {
      const existing = await prisma.fleetCategory.findFirst({ where: { slug: cat.slug } });
      if (existing) {
        luxuryCatMap[cat.slug] = existing.id;
      } else {
        const created = await prisma.fleetCategory.create({
          data: {
            id: `FCAT_LUX_${cat.slug.toUpperCase().replace(/-/g, '_')}`,
            name: cat.name,
            slug: cat.slug,
            description: cat.description,
            displayOrder: cat.displayOrder,
            isActive: true,
          }
        });
        luxuryCatMap[cat.slug] = created.id;
        console.log(`  Added: ${cat.name}`);
      }
    }

    console.log('\n3. Adding Luxury car models...');
    for (const model of luxuryModels) {
      const existing = await prisma.vehicleModel.findFirst({ where: { slug: model.slug } });
      if (!existing && luxuryBrandMap[model.brand]) {
        await prisma.vehicleModel.create({
          data: {
            id: `VM_LUX_${model.slug.toUpperCase().replace(/-/g, '_')}`,
            name: model.name,
            slug: model.slug,
            serviceId: SERVICES.LUXURY,
            brandId: luxuryBrandMap[model.brand],
            seatingCapacity: model.seatingCapacity,
            engineCC: model.engineCC,
            fuelType: model.fuelType,
            transmission: model.transmission,
            basePricePerDay: model.basePricePerDay,
            tagline: model.tagline || null,
            isPopular: model.isPopular || false,
            isActive: true,
            rating: 4.6 + Math.random() * 0.3,
          }
        });
        console.log(`  Added: ${model.name}`);
      }
    }

    // ========== EQUIPMENT RENTAL ==========
    console.log('\n========== EQUIPMENT RENTAL ==========');

    console.log('\n1. Adding Equipment brands...');
    const equipBrandMap = {};
    for (const brand of equipmentBrands) {
      const existing = await prisma.brand.findFirst({ where: { slug: brand.slug } });
      if (existing) {
        equipBrandMap[brand.slug] = existing.id;
      } else {
        const created = await prisma.brand.create({
          data: {
            id: `BRAND_EQ_${brand.slug.toUpperCase().replace(/-/g, '_')}`,
            name: brand.name,
            slug: brand.slug,
            country: brand.country,
            serviceId: SERVICES.EQUIPMENT,
            isActive: true,
          }
        });
        equipBrandMap[brand.slug] = created.id;
        console.log(`  Added: ${brand.name}`);
      }
    }

    console.log('\n2. Adding Equipment categories...');
    const equipCatMap = {};
    for (const cat of equipmentCategories) {
      const existing = await prisma.fleetCategory.findFirst({ where: { slug: cat.slug } });
      if (existing) {
        equipCatMap[cat.slug] = existing.id;
      } else {
        const created = await prisma.fleetCategory.create({
          data: {
            id: `FCAT_EQ_${cat.slug.toUpperCase().replace(/-/g, '_')}`,
            name: cat.name,
            slug: cat.slug,
            description: cat.description,
            displayOrder: cat.displayOrder,
            isActive: true,
          }
        });
        equipCatMap[cat.slug] = created.id;
        console.log(`  Added: ${cat.name}`);
      }
    }

    console.log('\n3. Adding Equipment models...');
    for (const model of equipmentModels) {
      const existing = await prisma.vehicleModel.findFirst({ where: { slug: model.slug } });
      if (!existing && equipBrandMap[model.brand]) {
        await prisma.vehicleModel.create({
          data: {
            id: `VM_EQ_${model.slug.toUpperCase().replace(/-/g, '_')}`,
            name: model.name,
            slug: model.slug,
            serviceId: SERVICES.EQUIPMENT,
            brandId: equipBrandMap[model.brand],
            basePricePerDay: model.basePricePerDay,
            tagline: model.specs || null,
            isPopular: model.isPopular || false,
            isActive: true,
            rating: 4.4 + Math.random() * 0.4,
          }
        });
        console.log(`  Added: ${model.name}`);
      }
    }

    console.log('\n\n=== ALL SERVICES DATA SEED COMPLETE! ===');
    console.log(`Bus Rental: ${busBrands.length} brands, ${busCategories.length} categories, ${busModels.length} models`);
    console.log(`Truck Rental: ${truckBrands.length} brands, ${truckCategories.length} categories, ${truckModels.length} models`);
    console.log(`Luxury Car: ${luxuryBrands.length} brands, ${luxuryCategories.length} categories, ${luxuryModels.length} models`);
    console.log(`Equipment Rental: ${equipmentBrands.length} brands, ${equipmentCategories.length} categories, ${equipmentModels.length} models`);

  } catch (error) {
    console.error('Error seeding data:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

seedAllServicesData();
