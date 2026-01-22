const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/**
 * Car Rental (Chauffeur-Driven) Service Data Seeding
 * Based on Savaari-style data
 */

// Car Rental Service ID
const CAR_RENTAL_SERVICE_ID = 'SVC_5';

// Starting IDs (continue from existing)
let nextVCId = 25;  // Next vehicle category ID (VC_22, 23, 24 already created)
let nextVMId = 86;  // Next vehicle model ID

// Vehicle Categories for Chauffeur Service (Savaari-style)
const vehicleCategories = [
  { name: 'Compact Hatchback', slug: 'car-rental-hatchback', description: 'Compact cars for budget-friendly city travel. Ideal for 1-3 passengers.', displayOrder: 1, seatingCapacity: 4, luggageCapacity: 2 },
  { name: 'Standard Sedan', slug: 'car-rental-sedan', description: 'Comfortable sedans for business and family travel. Spacious boot for luggage.', displayOrder: 2, seatingCapacity: 4, luggageCapacity: 3 },
  { name: 'Executive Sedan', slug: 'car-rental-sedan-executive', description: 'Premium sedans like Honda City, Ciaz for executive travel.', displayOrder: 3, seatingCapacity: 4, luggageCapacity: 3 },
  { name: 'MUV 6-Seater', slug: 'car-rental-suv', description: 'Spacious MUVs for group and family travel. Ertiga, Marazzo category.', displayOrder: 4, seatingCapacity: 6, luggageCapacity: 3 },
  { name: 'Innova', slug: 'car-rental-suv-plus', description: 'Premium 7-seater Toyota Innova category.', displayOrder: 5, seatingCapacity: 7, luggageCapacity: 4 },
  { name: 'Innova Crysta', slug: 'car-rental-innova-crysta', description: 'Toyota Innova Crysta - Premium comfort for long journeys.', displayOrder: 6, seatingCapacity: 7, luggageCapacity: 4 },
  { name: 'Tempo 9-Seater', slug: 'car-rental-tempo-9-seater', description: '9-Seater Tempo Traveller for small group travel.', displayOrder: 7, seatingCapacity: 9, luggageCapacity: 9 },
  { name: 'Tempo 12-Seater', slug: 'car-rental-tempo-12-seater', description: '12-Seater Tempo Traveller for medium groups.', displayOrder: 8, seatingCapacity: 12, luggageCapacity: 12 },
  { name: 'Tempo 17-Seater', slug: 'car-rental-tempo-17-seater', description: '17-Seater Tempo Traveller for large groups.', displayOrder: 9, seatingCapacity: 17, luggageCapacity: 17 },
  { name: 'Premium Luxury Sedan', slug: 'car-rental-luxury-sedan', description: 'Mercedes E-Class, BMW 5 Series, Audi A6 for luxury travel.', displayOrder: 10, seatingCapacity: 4, luggageCapacity: 3 },
  { name: 'Premium Luxury SUV', slug: 'car-rental-luxury-suv', description: 'Mercedes GLC, BMW X5, Audi Q7 for premium group travel.', displayOrder: 11, seatingCapacity: 5, luggageCapacity: 4 },
];

// Vehicle Models for Car Rental (Chauffeur)
const vehicleModels = [
  // HATCHBACK
  { category: 'car-rental-hatchback', brand: 'Maruti Suzuki', name: 'Swift', slug: 'chauffeur-swift', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 4, perKmRate: 11, baseFare: 300, driverAllowance: 300 },
  { category: 'car-rental-hatchback', brand: 'Maruti Suzuki', name: 'WagonR', slug: 'chauffeur-wagonr', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 4, perKmRate: 10, baseFare: 250, driverAllowance: 300 },
  { category: 'car-rental-hatchback', brand: 'Tata', name: 'Indica', slug: 'chauffeur-indica', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 4, perKmRate: 9, baseFare: 200, driverAllowance: 300 },
  { category: 'car-rental-hatchback', brand: 'Hyundai', name: 'Grand i10', slug: 'chauffeur-grand-i10', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 4, perKmRate: 10, baseFare: 250, driverAllowance: 300 },

  // SEDAN
  { category: 'car-rental-sedan', brand: 'Maruti Suzuki', name: 'Dzire', slug: 'chauffeur-dzire', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 4, perKmRate: 12, baseFare: 350, driverAllowance: 350 },
  { category: 'car-rental-sedan', brand: 'Maruti Suzuki', name: 'Dzire CNG', slug: 'chauffeur-dzire-cng', fuelType: 'CNG', transmission: 'MANUAL', seatingCapacity: 4, perKmRate: 11, baseFare: 300, driverAllowance: 350 },
  { category: 'car-rental-sedan', brand: 'Toyota', name: 'Etios', slug: 'chauffeur-etios', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 4, perKmRate: 12, baseFare: 350, driverAllowance: 350 },
  { category: 'car-rental-sedan', brand: 'Honda', name: 'Amaze', slug: 'chauffeur-amaze', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 4, perKmRate: 12, baseFare: 350, driverAllowance: 350 },
  { category: 'car-rental-sedan', brand: 'Hyundai', name: 'Aura', slug: 'chauffeur-aura', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 4, perKmRate: 12, baseFare: 350, driverAllowance: 350 },
  { category: 'car-rental-sedan', brand: 'Tata', name: 'Tigor', slug: 'chauffeur-tigor', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 4, perKmRate: 11, baseFare: 300, driverAllowance: 350 },

  // SEDAN EXECUTIVE
  { category: 'car-rental-sedan-executive', brand: 'Honda', name: 'City', slug: 'chauffeur-city', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 4, perKmRate: 15, baseFare: 500, driverAllowance: 400 },
  { category: 'car-rental-sedan-executive', brand: 'Maruti Suzuki', name: 'Ciaz', slug: 'chauffeur-ciaz', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 4, perKmRate: 14, baseFare: 450, driverAllowance: 400 },
  { category: 'car-rental-sedan-executive', brand: 'Hyundai', name: 'Verna', slug: 'chauffeur-verna', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 4, perKmRate: 15, baseFare: 500, driverAllowance: 400 },
  { category: 'car-rental-sedan-executive', brand: 'Skoda', name: 'Slavia', slug: 'chauffeur-slavia', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 4, perKmRate: 16, baseFare: 550, driverAllowance: 400 },

  // SUV (6-7 Seater)
  { category: 'car-rental-suv', brand: 'Maruti Suzuki', name: 'Ertiga', slug: 'chauffeur-ertiga', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 6, perKmRate: 15, baseFare: 450, driverAllowance: 400 },
  { category: 'car-rental-suv', brand: 'Maruti Suzuki', name: 'Ertiga CNG', slug: 'chauffeur-ertiga-cng', fuelType: 'CNG', transmission: 'MANUAL', seatingCapacity: 6, perKmRate: 14, baseFare: 400, driverAllowance: 400 },
  { category: 'car-rental-suv', brand: 'Mahindra', name: 'Marazzo', slug: 'chauffeur-marazzo', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 7, perKmRate: 16, baseFare: 500, driverAllowance: 400 },
  { category: 'car-rental-suv', brand: 'Kia', name: 'Carens', slug: 'chauffeur-carens', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 6, perKmRate: 17, baseFare: 550, driverAllowance: 400 },
  { category: 'car-rental-suv', brand: 'Mahindra', name: 'Xylo', slug: 'chauffeur-xylo', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 7, perKmRate: 15, baseFare: 450, driverAllowance: 400 },

  // SUV+ (Innova)
  { category: 'car-rental-suv-plus', brand: 'Toyota', name: 'Innova', slug: 'chauffeur-innova', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 7, perKmRate: 18, baseFare: 600, driverAllowance: 450 },
  { category: 'car-rental-suv-plus', brand: 'Toyota', name: 'Innova (7+1)', slug: 'chauffeur-innova-7plus1', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 8, perKmRate: 19, baseFare: 650, driverAllowance: 450 },
  { category: 'car-rental-suv-plus', brand: 'Mahindra', name: 'XUV700', slug: 'chauffeur-xuv700', fuelType: 'DIESEL', transmission: 'AUTOMATIC', seatingCapacity: 7, perKmRate: 20, baseFare: 700, driverAllowance: 450 },

  // INNOVA CRYSTA
  { category: 'car-rental-innova-crysta', brand: 'Toyota', name: 'Innova Crysta', slug: 'chauffeur-innova-crysta', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 7, perKmRate: 22, baseFare: 800, driverAllowance: 500 },
  { category: 'car-rental-innova-crysta', brand: 'Toyota', name: 'Innova Crysta AT', slug: 'chauffeur-innova-crysta-at', fuelType: 'DIESEL', transmission: 'AUTOMATIC', seatingCapacity: 7, perKmRate: 24, baseFare: 900, driverAllowance: 500 },
  { category: 'car-rental-innova-crysta', brand: 'Toyota', name: 'Innova Hycross', slug: 'chauffeur-innova-hycross', fuelType: 'HYBRID', transmission: 'AUTOMATIC', seatingCapacity: 7, perKmRate: 26, baseFare: 1000, driverAllowance: 500 },

  // TEMPO TRAVELLER 9S
  { category: 'car-rental-tempo-9-seater', brand: 'Force', name: 'Traveller 9S Non-AC', slug: 'chauffeur-tempo-9s-nonac', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 9, perKmRate: 20, baseFare: 800, driverAllowance: 500 },
  { category: 'car-rental-tempo-9-seater', brand: 'Force', name: 'Traveller 9S AC', slug: 'chauffeur-tempo-9s-ac', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 9, perKmRate: 24, baseFare: 1000, driverAllowance: 500 },
  { category: 'car-rental-tempo-9-seater', brand: 'Force', name: 'Urbania', slug: 'chauffeur-urbania-9s', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 9, perKmRate: 28, baseFare: 1200, driverAllowance: 500 },

  // TEMPO TRAVELLER 12S
  { category: 'car-rental-tempo-12-seater', brand: 'Force', name: 'Traveller 12S Non-AC', slug: 'chauffeur-tempo-12s-nonac', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 12, perKmRate: 22, baseFare: 900, driverAllowance: 600 },
  { category: 'car-rental-tempo-12-seater', brand: 'Force', name: 'Traveller 12S AC', slug: 'chauffeur-tempo-12s-ac', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 12, perKmRate: 26, baseFare: 1100, driverAllowance: 600 },
  { category: 'car-rental-tempo-12-seater', brand: 'Force', name: 'Traveller 12S Maharaja', slug: 'chauffeur-tempo-12s-maharaja', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 12, perKmRate: 30, baseFare: 1400, driverAllowance: 600 },

  // TEMPO TRAVELLER 17S
  { category: 'car-rental-tempo-17-seater', brand: 'Force', name: 'Traveller 17S Non-AC', slug: 'chauffeur-tempo-17s-nonac', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 17, perKmRate: 28, baseFare: 1200, driverAllowance: 700 },
  { category: 'car-rental-tempo-17-seater', brand: 'Force', name: 'Traveller 17S AC', slug: 'chauffeur-tempo-17s-ac', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 17, perKmRate: 32, baseFare: 1500, driverAllowance: 700 },
  { category: 'car-rental-tempo-17-seater', brand: 'Force', name: 'Traveller 17S Maharaja', slug: 'chauffeur-tempo-17s-maharaja', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 17, perKmRate: 38, baseFare: 1800, driverAllowance: 700 },

  // LUXURY SEDAN
  { category: 'car-rental-luxury-sedan', brand: 'Mercedes-Benz', name: 'E-Class', slug: 'chauffeur-mercedes-e-class', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 4, perKmRate: 85, baseFare: 5000, driverAllowance: 800 },
  { category: 'car-rental-luxury-sedan', brand: 'BMW', name: '5 Series', slug: 'chauffeur-bmw-5-series', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 4, perKmRate: 85, baseFare: 5000, driverAllowance: 800 },
  { category: 'car-rental-luxury-sedan', brand: 'Mercedes-Benz', name: 'S-Class', slug: 'chauffeur-mercedes-s-class', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 4, perKmRate: 150, baseFare: 10000, driverAllowance: 1000 },

  // LUXURY SUV
  { category: 'car-rental-luxury-suv', brand: 'Toyota', name: 'Fortuner', slug: 'chauffeur-fortuner', fuelType: 'DIESEL', transmission: 'AUTOMATIC', seatingCapacity: 7, perKmRate: 35, baseFare: 2000, driverAllowance: 600 },
  { category: 'car-rental-luxury-suv', brand: 'Mercedes-Benz', name: 'GLC', slug: 'chauffeur-mercedes-glc', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, perKmRate: 100, baseFare: 6000, driverAllowance: 800 },
  { category: 'car-rental-luxury-suv', brand: 'BMW', name: 'X5', slug: 'chauffeur-bmw-x5', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, perKmRate: 120, baseFare: 8000, driverAllowance: 1000 },
];

// Local Packages (4hr/40km, 8hr/80km, 12hr/120km)
const localPackages = [
  // Hatchback
  { category: 'car-rental-hatchback', hours: 4, kms: 40, price: 999, extraKmRate: 11, extraHourRate: 100 },
  { category: 'car-rental-hatchback', hours: 8, kms: 80, price: 1799, extraKmRate: 11, extraHourRate: 100 },
  { category: 'car-rental-hatchback', hours: 12, kms: 120, price: 2499, extraKmRate: 11, extraHourRate: 100 },

  // Sedan
  { category: 'car-rental-sedan', hours: 4, kms: 40, price: 1299, extraKmRate: 12, extraHourRate: 120 },
  { category: 'car-rental-sedan', hours: 8, kms: 80, price: 2199, extraKmRate: 12, extraHourRate: 120 },
  { category: 'car-rental-sedan', hours: 12, kms: 120, price: 2999, extraKmRate: 12, extraHourRate: 120 },

  // Sedan Executive
  { category: 'car-rental-sedan-executive', hours: 4, kms: 40, price: 1799, extraKmRate: 15, extraHourRate: 150 },
  { category: 'car-rental-sedan-executive', hours: 8, kms: 80, price: 2999, extraKmRate: 15, extraHourRate: 150 },
  { category: 'car-rental-sedan-executive', hours: 12, kms: 120, price: 3999, extraKmRate: 15, extraHourRate: 150 },

  // SUV (Ertiga)
  { category: 'car-rental-suv', hours: 4, kms: 40, price: 1599, extraKmRate: 15, extraHourRate: 130 },
  { category: 'car-rental-suv', hours: 8, kms: 80, price: 2699, extraKmRate: 15, extraHourRate: 130 },
  { category: 'car-rental-suv', hours: 12, kms: 120, price: 3599, extraKmRate: 15, extraHourRate: 130 },

  // SUV+ (Innova)
  { category: 'car-rental-suv-plus', hours: 4, kms: 40, price: 2199, extraKmRate: 18, extraHourRate: 180 },
  { category: 'car-rental-suv-plus', hours: 8, kms: 80, price: 3499, extraKmRate: 18, extraHourRate: 180 },
  { category: 'car-rental-suv-plus', hours: 12, kms: 120, price: 4499, extraKmRate: 18, extraHourRate: 180 },

  // Innova Crysta
  { category: 'car-rental-innova-crysta', hours: 4, kms: 40, price: 2999, extraKmRate: 22, extraHourRate: 220 },
  { category: 'car-rental-innova-crysta', hours: 8, kms: 80, price: 4499, extraKmRate: 22, extraHourRate: 220 },
  { category: 'car-rental-innova-crysta', hours: 12, kms: 120, price: 5999, extraKmRate: 22, extraHourRate: 220 },

  // Tempo 12S
  { category: 'car-rental-tempo-12-seater', hours: 4, kms: 40, price: 3499, extraKmRate: 26, extraHourRate: 250 },
  { category: 'car-rental-tempo-12-seater', hours: 8, kms: 80, price: 5499, extraKmRate: 26, extraHourRate: 250 },
  { category: 'car-rental-tempo-12-seater', hours: 12, kms: 120, price: 6999, extraKmRate: 26, extraHourRate: 250 },
];

// Major cities for Car Rental (Savaari covers 2000+ cities, we'll add top 100)
const carRentalCities = [
  // Metro Cities
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad',
  // Tier 1 Cities
  'Jaipur', 'Lucknow', 'Chandigarh', 'Bhopal', 'Indore', 'Nagpur', 'Patna', 'Vadodara',
  'Surat', 'Coimbatore', 'Kochi', 'Visakhapatnam', 'Agra', 'Varanasi', 'Madurai',
  'Nashik', 'Aurangabad', 'Rajkot', 'Meerut', 'Jodhpur', 'Raipur', 'Kanpur',
  // Tier 2 Cities
  'Udaipur', 'Mysore', 'Mangalore', 'Thiruvananthapuram', 'Vijayawada', 'Guwahati',
  'Bhubaneswar', 'Dehradun', 'Amritsar', 'Ludhiana', 'Ranchi', 'Gwalior', 'Jabalpur',
  'Allahabad', 'Bareilly', 'Moradabad', 'Gorakhpur', 'Bikaner', 'Ajmer', 'Kota',
  'Bhavnagar', 'Junagadh', 'Jamnagar', 'Gandhinagar', 'Anand', 'Bharuch', 'Vapi',
  'Kolhapur', 'Sangli', 'Solapur', 'Belgaum', 'Hubli', 'Davangere', 'Bellary',
  'Tirupati', 'Guntur', 'Nellore', 'Kakinada', 'Warangal', 'Nizamabad', 'Karimnagar',
  'Salem', 'Erode', 'Tirunelveli', 'Vellore', 'Tiruchirappalli', 'Thanjavur', 'Dindigul',
  'Thrissur', 'Kollam', 'Kozhikode', 'Palakkad', 'Alappuzha', 'Kannur',
  // Tourist Destinations
  'Goa', 'Manali', 'Shimla', 'Mussoorie', 'Nainital', 'Rishikesh', 'Haridwar',
  'Darjeeling', 'Gangtok', 'Ooty', 'Kodaikanal', 'Munnar', 'Mahabaleshwar', 'Lonavala',
  'Mount Abu', 'Pushkar', 'Jaisalmer', 'Ranthambore', 'Jim Corbett', 'Shirdi',
  // Airport Cities
  'Cochin Airport', 'Goa Airport', 'Jaipur Airport', 'Ahmedabad Airport',
];

// Popular One-Way Routes (with reverse routes auto-generated)
const popularRoutes = [
  // Delhi Routes
  { from: 'Delhi', to: 'Agra', distance: 233, tollCost: 650, duration: '3h 30m', via: 'Yamuna Expressway', isPopular: true },
  { from: 'Delhi', to: 'Jaipur', distance: 281, tollCost: 800, duration: '4h 30m', via: 'NH48', isPopular: true },
  { from: 'Delhi', to: 'Chandigarh', distance: 252, tollCost: 500, duration: '4h', via: 'NH44', isPopular: true },
  { from: 'Delhi', to: 'Haridwar', distance: 225, tollCost: 450, duration: '4h 30m', via: 'NH334', isPopular: true },
  { from: 'Delhi', to: 'Manali', distance: 536, tollCost: 900, duration: '12h', via: 'NH3', isPopular: true },
  { from: 'Delhi', to: 'Shimla', distance: 343, tollCost: 600, duration: '7h', via: 'NH5', isPopular: true },
  { from: 'Delhi', to: 'Rishikesh', distance: 240, tollCost: 500, duration: '5h', via: 'NH334', isPopular: true },
  { from: 'Delhi', to: 'Mussoorie', distance: 280, tollCost: 550, duration: '6h', via: 'NH58', isPopular: true },
  { from: 'Delhi', to: 'Dehradun', distance: 255, tollCost: 520, duration: '5h 30m', via: 'NH58', isPopular: true },
  { from: 'Delhi', to: 'Amritsar', distance: 450, tollCost: 750, duration: '7h', via: 'NH44', isPopular: true },
  { from: 'Delhi', to: 'Nainital', distance: 300, tollCost: 600, duration: '6h', via: 'NH9', isPopular: false },
  { from: 'Delhi', to: 'Mathura', distance: 180, tollCost: 400, duration: '3h', via: 'NH44', isPopular: false },
  { from: 'Delhi', to: 'Lucknow', distance: 550, tollCost: 1000, duration: '7h', via: 'NH27', isPopular: false },

  // Mumbai Routes
  { from: 'Mumbai', to: 'Pune', distance: 149, tollCost: 350, duration: '2h 30m', via: 'Mumbai-Pune Expressway', isPopular: true },
  { from: 'Mumbai', to: 'Lonavala', distance: 83, tollCost: 200, duration: '1h 30m', via: 'Mumbai-Pune Expressway', isPopular: true },
  { from: 'Mumbai', to: 'Nashik', distance: 167, tollCost: 400, duration: '3h', via: 'NH160', isPopular: true },
  { from: 'Mumbai', to: 'Shirdi', distance: 241, tollCost: 500, duration: '4h 30m', via: 'NH160', isPopular: true },
  { from: 'Mumbai', to: 'Goa', distance: 594, tollCost: 1200, duration: '10h', via: 'NH66', isPopular: true },
  { from: 'Mumbai', to: 'Mahabaleshwar', distance: 263, tollCost: 450, duration: '5h', via: 'NH48', isPopular: true },
  { from: 'Mumbai', to: 'Alibaug', distance: 95, tollCost: 150, duration: '2h', via: 'SH96', isPopular: true },
  { from: 'Mumbai', to: 'Aurangabad', distance: 332, tollCost: 600, duration: '5h 30m', via: 'NH52', isPopular: false },
  { from: 'Mumbai', to: 'Kolhapur', distance: 380, tollCost: 700, duration: '6h', via: 'NH48', isPopular: false },

  // Bangalore Routes
  { from: 'Bangalore', to: 'Mysore', distance: 145, tollCost: 200, duration: '2h 30m', via: 'NH275', isPopular: true },
  { from: 'Bangalore', to: 'Ooty', distance: 276, tollCost: 400, duration: '5h', via: 'NH275', isPopular: true },
  { from: 'Bangalore', to: 'Coorg', distance: 265, tollCost: 350, duration: '5h', via: 'NH275', isPopular: true },
  { from: 'Bangalore', to: 'Chennai', distance: 346, tollCost: 600, duration: '5h', via: 'NH44', isPopular: true },
  { from: 'Bangalore', to: 'Tirupati', distance: 250, tollCost: 500, duration: '4h 30m', via: 'NH44', isPopular: true },
  { from: 'Bangalore', to: 'Pondicherry', distance: 310, tollCost: 500, duration: '5h 30m', via: 'NH44', isPopular: true },
  { from: 'Bangalore', to: 'Hyderabad', distance: 570, tollCost: 900, duration: '8h', via: 'NH44', isPopular: true },
  { from: 'Bangalore', to: 'Goa', distance: 560, tollCost: 1000, duration: '9h', via: 'NH48', isPopular: false },
  { from: 'Bangalore', to: 'Mangalore', distance: 350, tollCost: 450, duration: '6h', via: 'NH75', isPopular: false },

  // Chennai Routes
  { from: 'Chennai', to: 'Pondicherry', distance: 150, tollCost: 250, duration: '2h 30m', via: 'ECR', isPopular: true },
  { from: 'Chennai', to: 'Tirupati', distance: 136, tollCost: 300, duration: '2h 30m', via: 'NH48', isPopular: true },
  { from: 'Chennai', to: 'Mahabalipuram', distance: 58, tollCost: 100, duration: '1h', via: 'ECR', isPopular: true },
  { from: 'Chennai', to: 'Vellore', distance: 145, tollCost: 200, duration: '2h 30m', via: 'NH46', isPopular: true },
  { from: 'Chennai', to: 'Coimbatore', distance: 505, tollCost: 700, duration: '8h', via: 'NH48', isPopular: true },
  { from: 'Chennai', to: 'Madurai', distance: 462, tollCost: 600, duration: '7h', via: 'NH45', isPopular: false },
  { from: 'Chennai', to: 'Kanchipuram', distance: 75, tollCost: 100, duration: '1h 30m', via: 'NH48', isPopular: false },

  // Hyderabad Routes
  { from: 'Hyderabad', to: 'Vijayawada', distance: 275, tollCost: 450, duration: '4h', via: 'NH65', isPopular: true },
  { from: 'Hyderabad', to: 'Tirupati', distance: 557, tollCost: 800, duration: '8h', via: 'NH65', isPopular: true },
  { from: 'Hyderabad', to: 'Warangal', distance: 148, tollCost: 200, duration: '2h 30m', via: 'NH163', isPopular: true },
  { from: 'Hyderabad', to: 'Bangalore', distance: 570, tollCost: 900, duration: '8h', via: 'NH44', isPopular: true },
  { from: 'Hyderabad', to: 'Guntur', distance: 300, tollCost: 500, duration: '5h', via: 'NH65', isPopular: false },
  { from: 'Hyderabad', to: 'Shirdi', distance: 570, tollCost: 900, duration: '9h', via: 'NH161', isPopular: false },

  // Pune Routes
  { from: 'Pune', to: 'Mumbai', distance: 149, tollCost: 350, duration: '2h 30m', via: 'Expressway', isPopular: true },
  { from: 'Pune', to: 'Lonavala', distance: 65, tollCost: 100, duration: '1h', via: 'Mumbai-Pune Expressway', isPopular: true },
  { from: 'Pune', to: 'Mahabaleshwar', distance: 120, tollCost: 200, duration: '2h 30m', via: 'NH48', isPopular: true },
  { from: 'Pune', to: 'Goa', distance: 448, tollCost: 900, duration: '8h', via: 'NH48', isPopular: true },
  { from: 'Pune', to: 'Shirdi', distance: 185, tollCost: 350, duration: '3h 30m', via: 'NH60', isPopular: true },
  { from: 'Pune', to: 'Kolhapur', distance: 230, tollCost: 400, duration: '4h', via: 'NH48', isPopular: false },

  // Ahmedabad Routes
  { from: 'Ahmedabad', to: 'Udaipur', distance: 262, tollCost: 400, duration: '4h', via: 'NH48', isPopular: true },
  { from: 'Ahmedabad', to: 'Mount Abu', distance: 224, tollCost: 350, duration: '4h', via: 'NH27', isPopular: true },
  { from: 'Ahmedabad', to: 'Vadodara', distance: 112, tollCost: 200, duration: '1h 30m', via: 'Expressway', isPopular: true },
  { from: 'Ahmedabad', to: 'Rajkot', distance: 216, tollCost: 300, duration: '3h', via: 'NH27', isPopular: true },
  { from: 'Ahmedabad', to: 'Somnath', distance: 412, tollCost: 600, duration: '6h', via: 'NH8E', isPopular: true },
  { from: 'Ahmedabad', to: 'Surat', distance: 265, tollCost: 450, duration: '4h', via: 'NH48', isPopular: true },
  { from: 'Ahmedabad', to: 'Dwarka', distance: 440, tollCost: 650, duration: '7h', via: 'NH27', isPopular: false },
  { from: 'Ahmedabad', to: 'Jaipur', distance: 670, tollCost: 1100, duration: '9h', via: 'NH48', isPopular: false },

  // Kolkata Routes
  { from: 'Kolkata', to: 'Digha', distance: 184, tollCost: 200, duration: '4h', via: 'NH116B', isPopular: true },
  { from: 'Kolkata', to: 'Darjeeling', distance: 615, tollCost: 800, duration: '11h', via: 'NH34', isPopular: true },
  { from: 'Kolkata', to: 'Puri', distance: 499, tollCost: 700, duration: '8h', via: 'NH16', isPopular: true },
  { from: 'Kolkata', to: 'Gangtok', distance: 600, tollCost: 750, duration: '12h', via: 'NH31A', isPopular: true },
  { from: 'Kolkata', to: 'Bhubaneswar', distance: 450, tollCost: 650, duration: '7h', via: 'NH16', isPopular: false },

  // Jaipur Routes
  { from: 'Jaipur', to: 'Udaipur', distance: 393, tollCost: 550, duration: '5h 30m', via: 'NH48', isPopular: true },
  { from: 'Jaipur', to: 'Jodhpur', distance: 335, tollCost: 500, duration: '5h', via: 'NH62', isPopular: true },
  { from: 'Jaipur', to: 'Jaisalmer', distance: 558, tollCost: 700, duration: '8h', via: 'NH62', isPopular: true },
  { from: 'Jaipur', to: 'Pushkar', distance: 145, tollCost: 200, duration: '2h 30m', via: 'NH48', isPopular: true },
  { from: 'Jaipur', to: 'Ajmer', distance: 135, tollCost: 180, duration: '2h', via: 'NH48', isPopular: true },
  { from: 'Jaipur', to: 'Bikaner', distance: 330, tollCost: 450, duration: '5h', via: 'NH11', isPopular: false },

  // Kochi Routes
  { from: 'Kochi', to: 'Munnar', distance: 130, tollCost: 150, duration: '3h 30m', via: 'SH39', isPopular: true },
  { from: 'Kochi', to: 'Thekkady', distance: 165, tollCost: 200, duration: '4h', via: 'NH85', isPopular: true },
  { from: 'Kochi', to: 'Alleppey', distance: 55, tollCost: 50, duration: '1h 15m', via: 'NH66', isPopular: true },
  { from: 'Kochi', to: 'Thiruvananthapuram', distance: 220, tollCost: 300, duration: '4h 30m', via: 'NH66', isPopular: true },
  { from: 'Kochi', to: 'Coimbatore', distance: 195, tollCost: 250, duration: '3h 30m', via: 'NH544', isPopular: false },

  // Goa Routes
  { from: 'Goa', to: 'Mumbai', distance: 594, tollCost: 1200, duration: '10h', via: 'NH66', isPopular: true },
  { from: 'Goa', to: 'Bangalore', distance: 560, tollCost: 1000, duration: '9h', via: 'NH48', isPopular: true },
  { from: 'Goa', to: 'Pune', distance: 448, tollCost: 900, duration: '8h', via: 'NH48', isPopular: true },
  { from: 'Goa', to: 'Mangalore', distance: 360, tollCost: 500, duration: '6h', via: 'NH66', isPopular: false },
];

// City Pricing - Base rates per km for each category in each city type
const cityPricingTiers = {
  metro: { // Mumbai, Delhi, Bangalore, Chennai, Hyderabad, Kolkata
    hatchback: { baseKmRate: 12, minKmPerDay: 300, driverDayAllowance: 350, driverNightAllowance: 300 },
    sedan: { baseKmRate: 14, minKmPerDay: 300, driverDayAllowance: 400, driverNightAllowance: 350 },
    sedanExecutive: { baseKmRate: 17, minKmPerDay: 300, driverDayAllowance: 450, driverNightAllowance: 400 },
    suv: { baseKmRate: 17, minKmPerDay: 300, driverDayAllowance: 450, driverNightAllowance: 400 },
    suvPlus: { baseKmRate: 20, minKmPerDay: 300, driverDayAllowance: 500, driverNightAllowance: 450 },
    innovaCrysta: { baseKmRate: 25, minKmPerDay: 300, driverDayAllowance: 550, driverNightAllowance: 500 },
    tempo9: { baseKmRate: 26, minKmPerDay: 300, driverDayAllowance: 600, driverNightAllowance: 550 },
    tempo12: { baseKmRate: 30, minKmPerDay: 300, driverDayAllowance: 700, driverNightAllowance: 650 },
    tempo17: { baseKmRate: 38, minKmPerDay: 300, driverDayAllowance: 800, driverNightAllowance: 750 },
    luxurySedan: { baseKmRate: 95, minKmPerDay: 300, driverDayAllowance: 1000, driverNightAllowance: 900 },
    luxurySuv: { baseKmRate: 115, minKmPerDay: 300, driverDayAllowance: 1200, driverNightAllowance: 1100 },
  },
  tier1: { // Pune, Ahmedabad, Jaipur, Chandigarh, Lucknow etc.
    hatchback: { baseKmRate: 10, minKmPerDay: 250, driverDayAllowance: 300, driverNightAllowance: 250 },
    sedan: { baseKmRate: 12, minKmPerDay: 250, driverDayAllowance: 350, driverNightAllowance: 300 },
    sedanExecutive: { baseKmRate: 15, minKmPerDay: 250, driverDayAllowance: 400, driverNightAllowance: 350 },
    suv: { baseKmRate: 15, minKmPerDay: 250, driverDayAllowance: 400, driverNightAllowance: 350 },
    suvPlus: { baseKmRate: 18, minKmPerDay: 250, driverDayAllowance: 450, driverNightAllowance: 400 },
    innovaCrysta: { baseKmRate: 22, minKmPerDay: 250, driverDayAllowance: 500, driverNightAllowance: 450 },
    tempo9: { baseKmRate: 24, minKmPerDay: 250, driverDayAllowance: 550, driverNightAllowance: 500 },
    tempo12: { baseKmRate: 28, minKmPerDay: 250, driverDayAllowance: 650, driverNightAllowance: 600 },
    tempo17: { baseKmRate: 35, minKmPerDay: 250, driverDayAllowance: 750, driverNightAllowance: 700 },
    luxurySedan: { baseKmRate: 85, minKmPerDay: 250, driverDayAllowance: 900, driverNightAllowance: 850 },
    luxurySuv: { baseKmRate: 100, minKmPerDay: 250, driverDayAllowance: 1100, driverNightAllowance: 1000 },
  },
  tier2: { // Other cities
    hatchback: { baseKmRate: 9, minKmPerDay: 250, driverDayAllowance: 250, driverNightAllowance: 200 },
    sedan: { baseKmRate: 11, minKmPerDay: 250, driverDayAllowance: 300, driverNightAllowance: 250 },
    sedanExecutive: { baseKmRate: 14, minKmPerDay: 250, driverDayAllowance: 350, driverNightAllowance: 300 },
    suv: { baseKmRate: 14, minKmPerDay: 250, driverDayAllowance: 350, driverNightAllowance: 300 },
    suvPlus: { baseKmRate: 17, minKmPerDay: 250, driverDayAllowance: 400, driverNightAllowance: 350 },
    innovaCrysta: { baseKmRate: 20, minKmPerDay: 250, driverDayAllowance: 450, driverNightAllowance: 400 },
    tempo9: { baseKmRate: 22, minKmPerDay: 250, driverDayAllowance: 500, driverNightAllowance: 450 },
    tempo12: { baseKmRate: 25, minKmPerDay: 250, driverDayAllowance: 600, driverNightAllowance: 550 },
    tempo17: { baseKmRate: 32, minKmPerDay: 250, driverDayAllowance: 700, driverNightAllowance: 650 },
    luxurySedan: { baseKmRate: 80, minKmPerDay: 250, driverDayAllowance: 850, driverNightAllowance: 800 },
    luxurySuv: { baseKmRate: 95, minKmPerDay: 250, driverDayAllowance: 1000, driverNightAllowance: 950 },
  },
  tourist: { // Goa, Manali, Shimla, Ooty, Munnar etc.
    hatchback: { baseKmRate: 13, minKmPerDay: 200, driverDayAllowance: 400, driverNightAllowance: 350 },
    sedan: { baseKmRate: 15, minKmPerDay: 200, driverDayAllowance: 450, driverNightAllowance: 400 },
    sedanExecutive: { baseKmRate: 18, minKmPerDay: 200, driverDayAllowance: 500, driverNightAllowance: 450 },
    suv: { baseKmRate: 18, minKmPerDay: 200, driverDayAllowance: 500, driverNightAllowance: 450 },
    suvPlus: { baseKmRate: 22, minKmPerDay: 200, driverDayAllowance: 550, driverNightAllowance: 500 },
    innovaCrysta: { baseKmRate: 28, minKmPerDay: 200, driverDayAllowance: 600, driverNightAllowance: 550 },
    tempo9: { baseKmRate: 30, minKmPerDay: 200, driverDayAllowance: 650, driverNightAllowance: 600 },
    tempo12: { baseKmRate: 35, minKmPerDay: 200, driverDayAllowance: 750, driverNightAllowance: 700 },
    tempo17: { baseKmRate: 45, minKmPerDay: 200, driverDayAllowance: 850, driverNightAllowance: 800 },
    luxurySedan: { baseKmRate: 100, minKmPerDay: 200, driverDayAllowance: 1100, driverNightAllowance: 1000 },
    luxurySuv: { baseKmRate: 125, minKmPerDay: 200, driverDayAllowance: 1300, driverNightAllowance: 1200 },
  },
};

// City tier classification
const metroCities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Kolkata'];
const tier1Cities = ['Pune', 'Ahmedabad', 'Jaipur', 'Chandigarh', 'Lucknow', 'Bhopal', 'Indore', 'Nagpur', 'Vadodara', 'Surat', 'Coimbatore', 'Kochi', 'Visakhapatnam', 'Patna', 'Thiruvananthapuram'];
const touristCities = ['Goa', 'Manali', 'Shimla', 'Mussoorie', 'Nainital', 'Rishikesh', 'Haridwar', 'Darjeeling', 'Gangtok', 'Ooty', 'Kodaikanal', 'Munnar', 'Mahabaleshwar', 'Lonavala', 'Mount Abu', 'Pushkar', 'Jaisalmer', 'Udaipur', 'Coorg', 'Alleppey'];

// Category slug to pricing key mapping
const categoryToPricingKey = {
  'car-rental-hatchback': 'hatchback',
  'car-rental-sedan': 'sedan',
  'car-rental-sedan-executive': 'sedanExecutive',
  'car-rental-suv': 'suv',
  'car-rental-suv-plus': 'suvPlus',
  'car-rental-innova-crysta': 'innovaCrysta',
  'car-rental-tempo-9-seater': 'tempo9',
  'car-rental-tempo-12-seater': 'tempo12',
  'car-rental-tempo-17-seater': 'tempo17',
  'car-rental-luxury-sedan': 'luxurySedan',
  'car-rental-luxury-suv': 'luxurySuv',
};

async function seedCarRentalData() {
  console.log('🚗 Starting Car Rental (Chauffeur) Data Seeding...\n');

  try {
    // Disable foreign key checks
    await prisma.$executeRawUnsafe('SET FOREIGN_KEY_CHECKS = 0');

    // 1. Create Vehicle Categories
    console.log('📁 Creating Vehicle Categories...');
    const categoryMap = {};

    for (const cat of vehicleCategories) {
      const existing = await prisma.chauffeurVehicleCategory.findFirst({
        where: { slug: cat.slug, serviceId: CAR_RENTAL_SERVICE_ID }
      });

      if (existing) {
        categoryMap[cat.slug] = existing.id;
        console.log(`  ⏭️  Category "${cat.name}" already exists (${existing.id})`);
      } else {
        const newId = `VC_${nextVCId++}`;
        await prisma.$executeRawUnsafe(`
          INSERT INTO chauffeur_vehicle_categories (id, name, slug, description, serviceId, displayOrder, isActive, seatingCapacity, luggageCapacity, createdAt, updatedAt)
          VALUES ('${newId}', '${cat.name}', '${cat.slug}', '${cat.description}', '${CAR_RENTAL_SERVICE_ID}', ${cat.displayOrder}, 1, ${cat.seatingCapacity}, ${cat.luggageCapacity}, NOW(), NOW())
        `);
        categoryMap[cat.slug] = newId;
        console.log(`  ✅ Created category: ${cat.name} (${newId})`);
      }
    }
    console.log(`  Total: ${Object.keys(categoryMap).length} categories\n`);

    // 2. Get existing brands
    console.log('📦 Loading Brands...');
    const brands = await prisma.brand.findMany();
    const brandMap = {};
    for (const b of brands) {
      brandMap[b.name] = b.id;
    }

    // Add Force brand if not exists
    if (!brandMap['Force']) {
      const forceId = `BR_${26}`;  // Next brand ID
      await prisma.$executeRawUnsafe(`
        INSERT INTO brands (id, name, slug, country, isActive, displayOrder, createdAt, updatedAt)
        VALUES ('${forceId}', 'Force', 'force', 'India', 1, 0, NOW(), NOW())
      `);
      brandMap['Force'] = forceId;
      console.log(`  ✅ Created brand: Force (${forceId})`);
    }
    console.log(`  Loaded ${Object.keys(brandMap).length} brands\n`);

    // 3. Create Vehicle Models
    console.log('🚙 Creating Vehicle Models...');
    let modelsCreated = 0;

    for (const model of vehicleModels) {
      const categoryId = categoryMap[model.category];
      const brandId = brandMap[model.brand];

      if (!categoryId) {
        console.log(`  ⚠️  Category not found: ${model.category}`);
        continue;
      }
      if (!brandId) {
        console.log(`  ⚠️  Brand not found: ${model.brand}`);
        continue;
      }

      const existing = await prisma.vehicleModel.findFirst({
        where: { slug: model.slug, serviceId: CAR_RENTAL_SERVICE_ID }
      });

      if (existing) {
        continue;
      }

      const newId = `VM_${nextVMId++}`;
      const features = JSON.stringify(['AC', 'Music System', 'GPS', 'First Aid Kit']);

      await prisma.$executeRawUnsafe(`
        INSERT INTO vehicle_models (id, name, slug, serviceId, brandId, vehicleCategoryId, fuelType, transmission, seatingCapacity, features, isActive, displayOrder, basePricePerDay, createdAt, updatedAt)
        VALUES ('${newId}', '${model.name}', '${model.slug}', '${CAR_RENTAL_SERVICE_ID}', '${brandId}', '${categoryId}', '${model.fuelType}', '${model.transmission}', ${model.seatingCapacity}, '${features}', 1, 0, ${model.baseFare}, NOW(), NOW())
      `);
      modelsCreated++;
    }
    console.log(`  ✅ Created ${modelsCreated} vehicle models\n`);

    // 4. Enable Car Rental in cities
    console.log('🏙️  Enabling Car Rental in Cities...');
    let citiesEnabled = 0;

    for (const cityName of carRentalCities) {
      const location = await prisma.location.findFirst({
        where: { name: { contains: cityName.replace(' Airport', '') }, type: 'CITY' }
      });

      if (location) {
        const existing = await prisma.serviceLocation.findFirst({
          where: { serviceId: CAR_RENTAL_SERVICE_ID, locationId: location.id }
        });

        if (!existing) {
          const slId = `SL_${174 + citiesEnabled}`;  // Continue from existing
          await prisma.$executeRawUnsafe(`
            INSERT INTO service_locations (id, serviceId, locationId, isActive, createdAt, updatedAt)
            VALUES ('${slId}', '${CAR_RENTAL_SERVICE_ID}', '${location.id}', 1, NOW(), NOW())
          `);
          citiesEnabled++;
        }
      }
    }
    console.log(`  ✅ Enabled car rental in ${citiesEnabled} new cities\n`);

    // 5. Create Local Packages
    console.log('📦 Creating Local Packages...');
    let packagesCreated = 0;

    for (const pkg of localPackages) {
      const categoryId = categoryMap[pkg.category];
      if (!categoryId) continue;

      const existing = await prisma.chauffeurLocalPackage.findFirst({
        where: { vehicleCategoryId: categoryId, hours: pkg.hours, kms: pkg.kms }
      });

      if (!existing) {
        const pkgId = `CLP_${packagesCreated + 1}`;
        const pkgName = `${pkg.hours}hr/${pkg.kms}km Package`;
        await prisma.$executeRawUnsafe(`
          INSERT INTO chauffeur_local_packages (id, vehicleCategoryId, name, hours, kms, basePrice, extraKmCharge, extraHourCharge, isActive, createdAt, updatedAt)
          VALUES ('${pkgId}', '${categoryId}', '${pkgName}', ${pkg.hours}, ${pkg.kms}, ${pkg.price}, ${pkg.extraKmRate}, ${pkg.extraHourRate}, 1, NOW(), NOW())
        `);
        packagesCreated++;
      }
    }
    console.log(`  ✅ Created ${packagesCreated} local packages\n`);

    // 6. Create City Pricing
    console.log('💰 Creating City Pricing...');
    let pricingCreated = 0;

    // Get all enabled city locations for car rental
    const enabledCities = await prisma.$queryRaw`
      SELECT l.id, l.name FROM locations l
      JOIN service_locations sl ON l.id = sl.locationId
      WHERE sl.serviceId = ${CAR_RENTAL_SERVICE_ID} AND l.type = 'CITY'
    `;

    function getCityTier(cityName) {
      if (metroCities.includes(cityName)) return 'metro';
      if (tier1Cities.includes(cityName)) return 'tier1';
      if (touristCities.includes(cityName)) return 'tourist';
      return 'tier2';
    }

    for (const city of enabledCities) {
      const tier = getCityTier(city.name);
      const tierPricing = cityPricingTiers[tier];

      for (const [catSlug, catId] of Object.entries(categoryMap)) {
        const pricingKey = categoryToPricingKey[catSlug];
        if (!pricingKey || !tierPricing[pricingKey]) continue;

        const pricing = tierPricing[pricingKey];

        // Check if exists
        const existing = await prisma.chauffeurCityPricing.findFirst({
          where: { vehicleCategoryId: catId, locationId: city.id }
        });

        if (!existing) {
          const cpId = `CCP_${pricingCreated + 1}`;
          await prisma.$executeRawUnsafe(`
            INSERT INTO chauffeur_city_pricing (id, vehicleCategoryId, locationId, baseKmRate, minKmPerDay, driverDayAllowance, driverNightAllowance, nightSurcharge, airportSurcharge, outstationMinDays, tollsIncluded, statePermitIncluded, parkingIncluded, isActive, createdAt, updatedAt)
            VALUES ('${cpId}', '${catId}', '${city.id}', ${pricing.baseKmRate}, ${pricing.minKmPerDay}, ${pricing.driverDayAllowance}, ${pricing.driverNightAllowance}, 200, 300, 1, 0, 0, 0, 1, NOW(), NOW())
          `);
          pricingCreated++;
        }
      }
    }
    console.log(`  ✅ Created ${pricingCreated} city pricing entries\n`);

    // 7. Create Route Packages
    console.log('🛣️  Creating Route Packages...');
    let routesCreated = 0;

    // Get location map
    const allLocations = await prisma.location.findMany({ where: { type: 'CITY' } });
    const locationMap = {};
    for (const loc of allLocations) {
      locationMap[loc.name] = loc.id;
    }

    // Base pricing per km for route packages by category
    const routeCategoryPricing = {
      'car-rental-hatchback': { perKm: 11, statePermit: 500 },
      'car-rental-sedan': { perKm: 13, statePermit: 600 },
      'car-rental-sedan-executive': { perKm: 16, statePermit: 800 },
      'car-rental-suv': { perKm: 16, statePermit: 800 },
      'car-rental-suv-plus': { perKm: 19, statePermit: 1000 },
      'car-rental-innova-crysta': { perKm: 24, statePermit: 1200 },
      'car-rental-tempo-9-seater': { perKm: 26, statePermit: 1500 },
      'car-rental-tempo-12-seater': { perKm: 30, statePermit: 1800 },
      'car-rental-tempo-17-seater': { perKm: 38, statePermit: 2000 },
      'car-rental-luxury-sedan': { perKm: 90, statePermit: 2500 },
      'car-rental-luxury-suv': { perKm: 110, statePermit: 3000 },
    };

    for (const route of popularRoutes) {
      const fromId = locationMap[route.from];
      const toId = locationMap[route.to];

      if (!fromId || !toId) {
        continue;
      }

      // Create route package for each category
      for (const [catSlug, catId] of Object.entries(categoryMap)) {
        const catPricing = routeCategoryPricing[catSlug];
        if (!catPricing) continue;

        const basePrice = Math.round(route.distance * catPricing.perKm);

        // Check if exists
        const existing = await prisma.chauffeurRoutePackage.findFirst({
          where: { vehicleCategoryId: catId, fromLocationId: fromId, toLocationId: toId }
        });

        if (!existing) {
          const rpId = `CRP_${routesCreated + 1}`;
          const routeDesc = `${route.from} to ${route.to} via ${route.via}`;
          await prisma.$executeRawUnsafe(`
            INSERT INTO chauffeur_route_packages (id, vehicleCategoryId, fromLocationId, toLocationId, estimatedKm, estimatedDuration, routeDescription, basePrice, returnMultiplier, tollsEstimate, statePermitCharge, nightSurcharge, airportSurcharge, isPopular, displayOrder, isActive, createdAt, updatedAt)
            VALUES ('${rpId}', '${catId}', '${fromId}', '${toId}', ${route.distance}, '${route.duration}', '${routeDesc}', ${basePrice}, 1.8, ${route.tollCost}, ${catPricing.statePermit}, 200, 300, ${route.isPopular ? 1 : 0}, ${routesCreated}, 1, NOW(), NOW())
          `);
          routesCreated++;
        }
      }
    }
    console.log(`  ✅ Created ${routesCreated} route packages\n`);

    // 8. Create Distance Matrix
    console.log('📏 Creating Distance Matrix...');
    let distancesCreated = 0;

    for (const route of popularRoutes) {
      const fromId = locationMap[route.from];
      const toId = locationMap[route.to];

      if (!fromId || !toId) continue;

      // Parse duration to minutes
      let durationMinutes = 0;
      const durationParts = route.duration.match(/(\d+)h\s*(\d+)?m?/);
      if (durationParts) {
        durationMinutes = parseInt(durationParts[1]) * 60 + (parseInt(durationParts[2]) || 0);
      }

      // Check if exists (forward direction)
      const existingFwd = await prisma.$queryRaw`
        SELECT id FROM city_distance_matrix WHERE fromLocationId = ${fromId} AND toLocationId = ${toId}
      `;

      if (existingFwd.length === 0) {
        const dmId = `CDM_${distancesCreated + 1}`;
        await prisma.$executeRawUnsafe(`
          INSERT INTO city_distance_matrix (id, fromLocationId, toLocationId, distanceKm, durationMinutes, durationText, routeVia, tollEstimate, statePermit, isVerified, source, isActive, createdAt, updatedAt)
          VALUES ('${dmId}', '${fromId}', '${toId}', ${route.distance}, ${durationMinutes}, '${route.duration}', '${route.via}', ${route.tollCost}, 0, 1, 'savaari-data', 1, NOW(), NOW())
        `);
        distancesCreated++;
      }

      // Also create reverse direction
      const existingRev = await prisma.$queryRaw`
        SELECT id FROM city_distance_matrix WHERE fromLocationId = ${toId} AND toLocationId = ${fromId}
      `;

      if (existingRev.length === 0) {
        const dmId = `CDM_${distancesCreated + 1}`;
        await prisma.$executeRawUnsafe(`
          INSERT INTO city_distance_matrix (id, fromLocationId, toLocationId, distanceKm, durationMinutes, durationText, routeVia, tollEstimate, statePermit, isVerified, source, isActive, createdAt, updatedAt)
          VALUES ('${dmId}', '${toId}', '${fromId}', ${route.distance}, ${durationMinutes}, '${route.duration}', '${route.via}', ${route.tollCost}, 0, 1, 'savaari-data', 1, NOW(), NOW())
        `);
        distancesCreated++;
      }
    }
    console.log(`  ✅ Created ${distancesCreated} distance matrix entries\n`);

    // Re-enable foreign key checks
    await prisma.$executeRawUnsafe('SET FOREIGN_KEY_CHECKS = 1');

    console.log('🎉 Car Rental Data Seeding Complete!\n');
    console.log('📊 Summary:');
    console.log(`  - Vehicle Categories: ${Object.keys(categoryMap).length}`);
    console.log(`  - Vehicle Models: ${modelsCreated}`);
    console.log(`  - Cities Enabled: ${citiesEnabled}`);
    console.log(`  - Local Packages: ${packagesCreated}`);
    console.log(`  - City Pricing: ${pricingCreated}`);
    console.log(`  - Route Packages: ${routesCreated}`);
    console.log(`  - Distance Matrix: ${distancesCreated}`);

  } catch (error) {
    await prisma.$executeRawUnsafe('SET FOREIGN_KEY_CHECKS = 1');
    console.error('❌ Error:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

seedCarRentalData();
