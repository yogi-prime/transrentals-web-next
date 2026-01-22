const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Self-Drive Service ID - Will be fetched dynamically
let SELF_DRIVE_SERVICE_ID = null;

// Generate CUID-like ID
function generateId() {
  return 'cm' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

// Vehicle Categories for Self-Drive (uses ChauffeurVehicleCategory table)
const vehicleCategories = [
  { name: 'Hatchback', slug: 'self-drive-hatchback', description: 'Compact cars perfect for city driving. Fuel efficient and easy to park.', displayOrder: 1 },
  { name: 'Sedan', slug: 'self-drive-sedan', description: 'Comfortable sedans for longer trips. More boot space and premium feel.', displayOrder: 2 },
  { name: 'Compact SUV', slug: 'self-drive-compact-suv', description: 'Small SUVs with good ground clearance. Perfect for urban adventures.', displayOrder: 3 },
  { name: 'SUV', slug: 'self-drive-suv', description: 'Full-size SUVs for family trips and off-road adventures.', displayOrder: 4 },
  { name: 'MUV', slug: 'self-drive-muv', description: 'Multi-utility vehicles for group travel. 7-8 seater capacity.', displayOrder: 5 },
  { name: 'Premium', slug: 'self-drive-premium', description: 'Premium cars for business and special occasions.', displayOrder: 6 },
  { name: 'Luxury', slug: 'self-drive-luxury', description: 'Luxury cars for ultimate comfort and style.', displayOrder: 7 },
];

// Car Brands
const brands = [
  { name: 'Maruti Suzuki', slug: 'maruti-suzuki', logo: '/brands/maruti.png', country: 'India' },
  { name: 'Hyundai', slug: 'hyundai', logo: '/brands/hyundai.png', country: 'South Korea' },
  { name: 'Tata', slug: 'tata', logo: '/brands/tata.png', country: 'India' },
  { name: 'Mahindra', slug: 'mahindra', logo: '/brands/mahindra.png', country: 'India' },
  { name: 'Honda', slug: 'honda', logo: '/brands/honda.png', country: 'Japan' },
  { name: 'Toyota', slug: 'toyota', logo: '/brands/toyota.png', country: 'Japan' },
  { name: 'Kia', slug: 'kia', logo: '/brands/kia.png', country: 'South Korea' },
  { name: 'Renault', slug: 'renault', logo: '/brands/renault.png', country: 'France' },
  { name: 'Skoda', slug: 'skoda', logo: '/brands/skoda.png', country: 'Czech Republic' },
  { name: 'Volkswagen', slug: 'volkswagen', logo: '/brands/volkswagen.png', country: 'Germany' },
  { name: 'MG', slug: 'mg', logo: '/brands/mg.png', country: 'UK' },
  { name: 'Nissan', slug: 'nissan', logo: '/brands/nissan.png', country: 'Japan' },
  { name: 'Ford', slug: 'ford', logo: '/brands/ford.png', country: 'USA' },
  { name: 'Jeep', slug: 'jeep', logo: '/brands/jeep.png', country: 'USA' },
];

// Vehicle Models with specs and pricing (based on Zoomcar/market data)
const vehicleModels = [
  // HATCHBACKS (₹1,500 - ₹2,500/day)
  { brand: 'Maruti Suzuki', category: 'hatchback', name: 'Swift', slug: 'maruti-swift', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1197, mileage: '22 kmpl', basePricePerDay: 1799, features: ['Power Steering', 'AC', 'Music System', 'Power Windows'] },
  { brand: 'Maruti Suzuki', category: 'hatchback', name: 'Swift AMT', slug: 'maruti-swift-amt', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 1197, mileage: '22 kmpl', basePricePerDay: 1999, features: ['Power Steering', 'AC', 'Music System', 'Power Windows', 'Auto Gear'] },
  { brand: 'Maruti Suzuki', category: 'hatchback', name: 'Baleno', slug: 'maruti-baleno', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1197, mileage: '22.35 kmpl', basePricePerDay: 1999, features: ['LED DRLs', 'Push Button Start', 'Touchscreen', 'Apple CarPlay'] },
  { brand: 'Maruti Suzuki', category: 'hatchback', name: 'Baleno CVT', slug: 'maruti-baleno-cvt', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 1197, mileage: '22.94 kmpl', basePricePerDay: 2299, features: ['LED DRLs', 'Push Button Start', 'Touchscreen', 'Apple CarPlay', 'CVT'] },
  { brand: 'Maruti Suzuki', category: 'hatchback', name: 'WagonR', slug: 'maruti-wagonr', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1197, mileage: '24.35 kmpl', basePricePerDay: 1499, features: ['Power Steering', 'AC', 'Tall Boy Design'] },
  { brand: 'Maruti Suzuki', category: 'hatchback', name: 'Alto K10', slug: 'maruti-alto-k10', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 998, mileage: '24.39 kmpl', basePricePerDay: 1299, features: ['AC', 'Power Steering', 'Music System'] },
  { brand: 'Maruti Suzuki', category: 'hatchback', name: 'Celerio', slug: 'maruti-celerio', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 998, mileage: '25.24 kmpl', basePricePerDay: 1399, features: ['AC', 'Power Steering', 'Touchscreen'] },
  { brand: 'Maruti Suzuki', category: 'hatchback', name: 'Ignis', slug: 'maruti-ignis', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1197, mileage: '20.89 kmpl', basePricePerDay: 1699, features: ['Touchscreen', 'Apple CarPlay', 'Roof Rails'] },

  { brand: 'Hyundai', category: 'hatchback', name: 'Grand i10 Nios', slug: 'hyundai-grand-i10-nios', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1197, mileage: '20.7 kmpl', basePricePerDay: 1699, features: ['Wireless Charging', 'Touchscreen', 'Rear AC Vents'] },
  { brand: 'Hyundai', category: 'hatchback', name: 'i20', slug: 'hyundai-i20', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1197, mileage: '20.35 kmpl', basePricePerDay: 1999, features: ['Sunroof', 'Digital Cluster', 'BlueLink Connected'] },
  { brand: 'Hyundai', category: 'hatchback', name: 'i20 DCT', slug: 'hyundai-i20-dct', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 998, mileage: '20.25 kmpl', basePricePerDay: 2299, features: ['Sunroof', 'Digital Cluster', 'BlueLink Connected', 'DCT Auto'] },

  { brand: 'Tata', category: 'hatchback', name: 'Tiago', slug: 'tata-tiago', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1199, mileage: '23.84 kmpl', basePricePerDay: 1499, features: ['Harman Music', 'Apple CarPlay', 'Dual Airbags'] },
  { brand: 'Tata', category: 'hatchback', name: 'Altroz', slug: 'tata-altroz', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1199, mileage: '22.5 kmpl', basePricePerDay: 1799, features: ['5-Star Safety', '7" Touchscreen', 'iRA Connected'] },
  { brand: 'Tata', category: 'hatchback', name: 'Punch', slug: 'tata-punch', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1199, mileage: '20.09 kmpl', basePricePerDay: 1899, features: ['5-Star Safety', 'High Ground Clearance', 'Roof Rails'] },

  // SEDANS (₹2,000 - ₹3,500/day)
  { brand: 'Maruti Suzuki', category: 'sedan', name: 'Dzire', slug: 'maruti-dzire', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1197, mileage: '23.26 kmpl', basePricePerDay: 1999, features: ['Touchscreen', 'Cruise Control', 'Auto Climate'] },
  { brand: 'Maruti Suzuki', category: 'sedan', name: 'Dzire AMT', slug: 'maruti-dzire-amt', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 1197, mileage: '24.12 kmpl', basePricePerDay: 2299, features: ['Touchscreen', 'Cruise Control', 'Auto Climate', 'AGS'] },
  { brand: 'Maruti Suzuki', category: 'sedan', name: 'Ciaz', slug: 'maruti-ciaz', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1462, mileage: '20.65 kmpl', basePricePerDay: 2499, features: ['Cruise Control', 'Leather Seats', 'Auto AC', 'Smart Hybrid'] },

  { brand: 'Hyundai', category: 'sedan', name: 'Aura', slug: 'hyundai-aura', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1197, mileage: '20.5 kmpl', basePricePerDay: 1899, features: ['Wireless Charging', 'Rear AC Vents', 'Digital Cluster'] },
  { brand: 'Hyundai', category: 'sedan', name: 'Verna', slug: 'hyundai-verna', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1497, mileage: '18.6 kmpl', basePricePerDay: 2799, features: ['ADAS', 'Ventilated Seats', 'Sunroof', 'BlueLink'] },
  { brand: 'Hyundai', category: 'sedan', name: 'Verna Turbo DCT', slug: 'hyundai-verna-turbo-dct', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 998, mileage: '20.6 kmpl', basePricePerDay: 3299, features: ['ADAS', 'Ventilated Seats', 'Sunroof', 'BlueLink', 'Turbo'] },

  { brand: 'Honda', category: 'sedan', name: 'Amaze', slug: 'honda-amaze', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1199, mileage: '18.6 kmpl', basePricePerDay: 1999, features: ['Honda SENSING', 'Lane Watch', 'Wireless Charger'] },
  { brand: 'Honda', category: 'sedan', name: 'City', slug: 'honda-city', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1498, mileage: '17.8 kmpl', basePricePerDay: 2999, features: ['Honda SENSING', 'Lane Watch', 'Sunroof', 'Alexa'] },
  { brand: 'Honda', category: 'sedan', name: 'City CVT', slug: 'honda-city-cvt', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 1498, mileage: '18.4 kmpl', basePricePerDay: 3299, features: ['Honda SENSING', 'Lane Watch', 'Sunroof', 'Alexa', 'CVT'] },

  { brand: 'Tata', category: 'sedan', name: 'Tigor', slug: 'tata-tigor', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1199, mileage: '20.3 kmpl', basePricePerDay: 1699, features: ['Harman Music', 'Dual Airbags', 'Digital Cluster'] },

  { brand: 'Skoda', category: 'sedan', name: 'Slavia', slug: 'skoda-slavia', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1498, mileage: '19.47 kmpl', basePricePerDay: 2999, features: ['Sunroof', 'Ventilated Seats', '10" Touchscreen'] },
  { brand: 'Volkswagen', category: 'sedan', name: 'Virtus', slug: 'volkswagen-virtus', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1498, mileage: '19.40 kmpl', basePricePerDay: 2999, features: ['Sunroof', 'Ventilated Seats', '10" Touchscreen'] },

  // COMPACT SUVs (₹2,500 - ₹4,000/day)
  { brand: 'Maruti Suzuki', category: 'compact-suv', name: 'Brezza', slug: 'maruti-brezza', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1462, mileage: '19.80 kmpl', basePricePerDay: 2699, features: ['Sunroof', 'Cruise Control', 'HUD', 'Wireless Charging'] },
  { brand: 'Maruti Suzuki', category: 'compact-suv', name: 'Brezza AT', slug: 'maruti-brezza-at', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 1462, mileage: '19.32 kmpl', basePricePerDay: 2999, features: ['Sunroof', 'Cruise Control', 'HUD', 'Wireless Charging', '6AT'] },
  { brand: 'Maruti Suzuki', category: 'compact-suv', name: 'Fronx', slug: 'maruti-fronx', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1197, mileage: '21.5 kmpl', basePricePerDay: 2499, features: ['360 Camera', 'HUD', 'Wireless Charging'] },

  { brand: 'Hyundai', category: 'compact-suv', name: 'Venue', slug: 'hyundai-venue', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1197, mileage: '17.5 kmpl', basePricePerDay: 2499, features: ['BlueLink Connected', 'Sunroof', 'Wireless Charging'] },
  { brand: 'Hyundai', category: 'compact-suv', name: 'Venue DCT', slug: 'hyundai-venue-dct', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 998, mileage: '18.1 kmpl', basePricePerDay: 2899, features: ['BlueLink Connected', 'Sunroof', 'Wireless Charging', 'DCT'] },
  { brand: 'Hyundai', category: 'compact-suv', name: 'Exter', slug: 'hyundai-exter', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1197, mileage: '19.2 kmpl', basePricePerDay: 2199, features: ['Dashcam', 'Sunroof', 'BlueLink'] },

  { brand: 'Tata', category: 'compact-suv', name: 'Nexon', slug: 'tata-nexon', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1199, mileage: '17.4 kmpl', basePricePerDay: 2599, features: ['5-Star Safety', 'Sunroof', 'Air Purifier', 'iRA Connected'] },
  { brand: 'Tata', category: 'compact-suv', name: 'Nexon AMT', slug: 'tata-nexon-amt', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 1199, mileage: '17.1 kmpl', basePricePerDay: 2899, features: ['5-Star Safety', 'Sunroof', 'Air Purifier', 'iRA Connected', 'AMT'] },

  { brand: 'Mahindra', category: 'compact-suv', name: 'XUV 3XO', slug: 'mahindra-xuv-3xo', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1197, mileage: '18.89 kmpl', basePricePerDay: 2599, features: ['Panoramic Sunroof', 'Dual 10.25" Screens', 'ADAS', 'Level 2 Autonomy'] },

  { brand: 'Kia', category: 'compact-suv', name: 'Sonet', slug: 'kia-sonet', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1197, mileage: '18.4 kmpl', basePricePerDay: 2599, features: ['UVO Connected', 'Sunroof', 'Ventilated Seats', 'Bose Audio'] },
  { brand: 'Kia', category: 'compact-suv', name: 'Sonet DCT', slug: 'kia-sonet-dct', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 998, mileage: '18.2 kmpl', basePricePerDay: 2999, features: ['UVO Connected', 'Sunroof', 'Ventilated Seats', 'Bose Audio', 'DCT'] },

  { brand: 'Renault', category: 'compact-suv', name: 'Kiger', slug: 'renault-kiger', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 999, mileage: '20.5 kmpl', basePricePerDay: 2299, features: ['Wireless Charger', 'PM 2.5 Filter', 'LED Lighting'] },
  { brand: 'Nissan', category: 'compact-suv', name: 'Magnite', slug: 'nissan-magnite', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 999, mileage: '20 kmpl', basePricePerDay: 2199, features: ['360 Camera', 'Wireless Charger', 'JBL Audio'] },

  // SUVs (₹3,500 - ₹6,000/day)
  { brand: 'Hyundai', category: 'suv', name: 'Creta', slug: 'hyundai-creta', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1497, mileage: '17.4 kmpl', basePricePerDay: 3499, features: ['ADAS', 'Panoramic Sunroof', 'Ventilated Seats', 'BlueLink'] },
  { brand: 'Hyundai', category: 'suv', name: 'Creta AT', slug: 'hyundai-creta-at', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 1497, mileage: '17.7 kmpl', basePricePerDay: 3999, features: ['ADAS', 'Panoramic Sunroof', 'Ventilated Seats', 'BlueLink', 'IVT'] },

  { brand: 'Kia', category: 'suv', name: 'Seltos', slug: 'kia-seltos', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1497, mileage: '17.7 kmpl', basePricePerDay: 3499, features: ['ADAS', 'Panoramic Sunroof', 'UVO Connected', 'Bose Audio'] },
  { brand: 'Kia', category: 'suv', name: 'Seltos DCT', slug: 'kia-seltos-dct', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 998, mileage: '18.2 kmpl', basePricePerDay: 3999, features: ['ADAS', 'Panoramic Sunroof', 'UVO Connected', 'Bose Audio', 'DCT'] },

  { brand: 'Tata', category: 'suv', name: 'Harrier', slug: 'tata-harrier', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1956, mileage: '14.6 kmpl', basePricePerDay: 3999, features: ['ADAS', 'Panoramic Sunroof', 'JBL Audio', 'Air Purifier'] },
  { brand: 'Tata', category: 'suv', name: 'Harrier AT', slug: 'tata-harrier-at', fuelType: 'DIESEL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 1956, mileage: '14.6 kmpl', basePricePerDay: 4499, features: ['ADAS', 'Panoramic Sunroof', 'JBL Audio', 'Air Purifier', '6AT'] },

  { brand: 'Mahindra', category: 'suv', name: 'XUV700', slug: 'mahindra-xuv700', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 7, engineCC: 1997, mileage: '13 kmpl', basePricePerDay: 4499, features: ['ADAS', 'Dual 10.25" Screens', 'Panoramic Sunroof', 'Alexa'] },
  { brand: 'Mahindra', category: 'suv', name: 'XUV700 AT', slug: 'mahindra-xuv700-at', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 7, engineCC: 1997, mileage: '12.4 kmpl', basePricePerDay: 4999, features: ['ADAS', 'Dual 10.25" Screens', 'Panoramic Sunroof', 'Alexa', '6AT'] },
  { brand: 'Mahindra', category: 'suv', name: 'Scorpio N', slug: 'mahindra-scorpio-n', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 7, engineCC: 2184, mileage: '13.07 kmpl', basePricePerDay: 3999, features: ['AdrenoX Connected', 'Sunroof', 'Sony Audio', '4WD Available'] },
  { brand: 'Mahindra', category: 'suv', name: 'Thar', slug: 'mahindra-thar', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 4, engineCC: 1997, mileage: '15.2 kmpl', basePricePerDay: 4999, features: ['4x4', 'Convertible Top', 'AdrenoX', 'Off-Road Capable'] },
  { brand: 'Mahindra', category: 'suv', name: 'Thar Roxx', slug: 'mahindra-thar-roxx', fuelType: 'DIESEL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 2184, mileage: '15.3 kmpl', basePricePerDay: 5499, features: ['4x4', 'Panoramic Sunroof', 'ADAS', 'AdrenoX'] },

  { brand: 'MG', category: 'suv', name: 'Hector', slug: 'mg-hector', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1451, mileage: '14.1 kmpl', basePricePerDay: 3999, features: ['14" Touchscreen', 'Panoramic Sunroof', 'i-Smart Connected'] },
  { brand: 'MG', category: 'suv', name: 'Astor', slug: 'mg-astor', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 1349, mileage: '15.9 kmpl', basePricePerDay: 3499, features: ['AI Assistant', 'ADAS', 'Digital Key'] },

  { brand: 'Toyota', category: 'suv', name: 'Urban Cruiser Hyryder', slug: 'toyota-urban-cruiser-hyryder', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1462, mileage: '19.38 kmpl', basePricePerDay: 3299, features: ['Strong Hybrid', 'Panoramic Sunroof', 'HUD'] },
  { brand: 'Maruti Suzuki', category: 'suv', name: 'Grand Vitara', slug: 'maruti-grand-vitara', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 5, engineCC: 1462, mileage: '19.38 kmpl', basePricePerDay: 3299, features: ['Strong Hybrid', 'Panoramic Sunroof', 'HUD', 'AllGrip'] },

  // MUVs (₹2,500 - ₹5,000/day)
  { brand: 'Maruti Suzuki', category: 'muv', name: 'Ertiga', slug: 'maruti-ertiga', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 7, engineCC: 1462, mileage: '19.01 kmpl', basePricePerDay: 2699, features: ['7 Seater', 'Touchscreen', 'Cruise Control', 'Rear AC'] },
  { brand: 'Maruti Suzuki', category: 'muv', name: 'Ertiga AT', slug: 'maruti-ertiga-at', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 7, engineCC: 1462, mileage: '18.69 kmpl', basePricePerDay: 2999, features: ['7 Seater', 'Touchscreen', 'Cruise Control', 'Rear AC', '6AT'] },
  { brand: 'Maruti Suzuki', category: 'muv', name: 'XL6', slug: 'maruti-xl6', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 6, engineCC: 1462, mileage: '18.8 kmpl', basePricePerDay: 2899, features: ['Captain Seats', 'Ventilated Seats', 'Cruise Control'] },
  { brand: 'Maruti Suzuki', category: 'muv', name: 'Invicto', slug: 'maruti-invicto', fuelType: 'HYBRID', transmission: 'AUTOMATIC', seatingCapacity: 7, engineCC: 1987, mileage: '23.24 kmpl', basePricePerDay: 4999, features: ['Strong Hybrid', 'Ottoman Seats', 'Panoramic Sunroof'] },

  { brand: 'Toyota', category: 'muv', name: 'Innova Crysta', slug: 'toyota-innova-crysta', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 7, engineCC: 2393, mileage: '15.1 kmpl', basePricePerDay: 3999, features: ['Captain Seats', 'Touchscreen', 'Cruise Control'] },
  { brand: 'Toyota', category: 'muv', name: 'Innova Crysta AT', slug: 'toyota-innova-crysta-at', fuelType: 'DIESEL', transmission: 'AUTOMATIC', seatingCapacity: 7, engineCC: 2393, mileage: '14.29 kmpl', basePricePerDay: 4499, features: ['Captain Seats', 'Touchscreen', 'Cruise Control', '6AT'] },
  { brand: 'Toyota', category: 'muv', name: 'Innova Hycross', slug: 'toyota-innova-hycross', fuelType: 'HYBRID', transmission: 'AUTOMATIC', seatingCapacity: 7, engineCC: 1987, mileage: '21.1 kmpl', basePricePerDay: 5499, features: ['Strong Hybrid', 'Ottoman Seats', 'Panoramic Sunroof', 'ADAS'] },

  { brand: 'Kia', category: 'muv', name: 'Carens', slug: 'kia-carens', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 7, engineCC: 1497, mileage: '16.5 kmpl', basePricePerDay: 2899, features: ['Ventilated Seats', 'Sunroof', 'UVO Connected', 'Bose Audio'] },
  { brand: 'Kia', category: 'muv', name: 'Carens DCT', slug: 'kia-carens-dct', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 7, engineCC: 998, mileage: '17.1 kmpl', basePricePerDay: 3299, features: ['Ventilated Seats', 'Sunroof', 'UVO Connected', 'Bose Audio', 'DCT'] },

  { brand: 'Renault', category: 'muv', name: 'Triber', slug: 'renault-triber', fuelType: 'PETROL', transmission: 'MANUAL', seatingCapacity: 7, engineCC: 999, mileage: '20 kmpl', basePricePerDay: 1899, features: ['7 Seater Compact', 'Modular Seating', 'Touchscreen'] },

  { brand: 'Mahindra', category: 'muv', name: 'Marazzo', slug: 'mahindra-marazzo', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 8, engineCC: 1497, mileage: '17.3 kmpl', basePricePerDay: 2799, features: ['8 Seater', 'Shark Inspired Design', 'Roof AC'] },

  // PREMIUM (₹5,000 - ₹10,000/day)
  { brand: 'Skoda', category: 'premium', name: 'Kushaq', slug: 'skoda-kushaq', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 1498, mileage: '17.72 kmpl', basePricePerDay: 3999, features: ['Sunroof', 'Ventilated Seats', '10" Touchscreen', 'TSI'] },
  { brand: 'Volkswagen', category: 'premium', name: 'Taigun', slug: 'volkswagen-taigun', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 1498, mileage: '17.88 kmpl', basePricePerDay: 3999, features: ['Sunroof', 'Ventilated Seats', '10" Touchscreen', 'TSI'] },
  { brand: 'Hyundai', category: 'premium', name: 'Tucson', slug: 'hyundai-tucson', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 1999, mileage: '14.4 kmpl', basePricePerDay: 5999, features: ['ADAS', 'Panoramic Sunroof', 'Ventilated Seats', 'BlueLink', 'AWD'] },
  { brand: 'Jeep', category: 'premium', name: 'Compass', slug: 'jeep-compass', fuelType: 'DIESEL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 1956, mileage: '17.1 kmpl', basePricePerDay: 5999, features: ['Panoramic Sunroof', '4x4', 'Meridian Audio', 'UConnect'] },
  { brand: 'Jeep', category: 'premium', name: 'Meridian', slug: 'jeep-meridian', fuelType: 'DIESEL', transmission: 'AUTOMATIC', seatingCapacity: 7, engineCC: 1956, mileage: '15.6 kmpl', basePricePerDay: 7999, features: ['7 Seater', '4x4', 'Meridian Audio', 'UConnect', 'Leather'] },

  { brand: 'Toyota', category: 'premium', name: 'Fortuner', slug: 'toyota-fortuner', fuelType: 'DIESEL', transmission: 'MANUAL', seatingCapacity: 7, engineCC: 2755, mileage: '10.1 kmpl', basePricePerDay: 7999, features: ['4x4', 'Cruise Control', 'Leather Seats', '7 Seater'] },
  { brand: 'Toyota', category: 'premium', name: 'Fortuner AT', slug: 'toyota-fortuner-at', fuelType: 'DIESEL', transmission: 'AUTOMATIC', seatingCapacity: 7, engineCC: 2755, mileage: '11.2 kmpl', basePricePerDay: 8999, features: ['4x4', 'Cruise Control', 'Leather Seats', '7 Seater', '6AT'] },
  { brand: 'Toyota', category: 'premium', name: 'Fortuner Legender', slug: 'toyota-fortuner-legender', fuelType: 'DIESEL', transmission: 'AUTOMATIC', seatingCapacity: 7, engineCC: 2755, mileage: '11.2 kmpl', basePricePerDay: 9999, features: ['4x4', '360 Camera', 'Leather Seats', 'Premium Sound'] },

  { brand: 'MG', category: 'premium', name: 'Gloster', slug: 'mg-gloster', fuelType: 'DIESEL', transmission: 'AUTOMATIC', seatingCapacity: 7, engineCC: 1996, mileage: '11.25 kmpl', basePricePerDay: 7999, features: ['ADAS', '4x4', 'Panoramic Sunroof', '12.3" Screen'] },

  // LUXURY (₹15,000+/day) - Linking to existing luxury brands
  { brand: 'Mercedes-Benz', category: 'luxury', name: 'E-Class', slug: 'mercedes-e-class', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 1991, mileage: '14.2 kmpl', basePricePerDay: 19999, features: ['MBUX', 'Air Suspension', 'Burmester Audio', 'ADAS'] },
  { brand: 'BMW', category: 'luxury', name: '5 Series', slug: 'bmw-5-series', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 1998, mileage: '14.5 kmpl', basePricePerDay: 19999, features: ['iDrive 7', 'Harman Kardon', 'Gesture Control'] },
  { brand: 'Mercedes-Benz', category: 'luxury', name: 'GLC', slug: 'mercedes-glc', fuelType: 'DIESEL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 1950, mileage: '17.8 kmpl', basePricePerDay: 24999, features: ['MBUX', 'AMG Line', 'Burmester', 'Panoramic Sunroof'] },
  { brand: 'BMW', category: 'luxury', name: 'X3', slug: 'bmw-x3', fuelType: 'PETROL', transmission: 'AUTOMATIC', seatingCapacity: 5, engineCC: 1998, mileage: '13.2 kmpl', basePricePerDay: 24999, features: ['xDrive', 'Panoramic Sunroof', 'Harman Kardon'] },
];

// Major cities for self-drive
const selfDriveCities = [
  'Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata',
  'Jaipur', 'Ahmedabad', 'Chandigarh', 'Goa', 'Kochi', 'Lucknow', 'Coimbatore',
  'Mangalore', 'Mysore', 'Vizag', 'Nagpur', 'Indore', 'Bhopal', 'Surat',
  'Vadodara', 'Nashik', 'Udaipur', 'Guwahati', 'Bhubaneswar', 'Thiruvananthapuram',
  'Madurai', 'Trichy', 'Vijayawada', 'Siliguri', 'Ludhiana', 'Amritsar'
];

async function seedData() {
  console.log('🚀 Starting Self-Drive Data Seeding...\n');

  try {
    // Fetch Self-Drive Service ID dynamically
    const selfDriveService = await prisma.service.findFirst({
      where: { slug: 'self-drive-car-rentals' }
    });

    if (!selfDriveService) {
      console.log('❌ Self-Drive service not found! Run seed-locations-services.js first.');
      return;
    }

    SELF_DRIVE_SERVICE_ID = selfDriveService.id;
    console.log(`✅ Found Self-Drive service: ${selfDriveService.name} (${SELF_DRIVE_SERVICE_ID})\n`);

    // 1. Create Vehicle Categories (in chauffeur_vehicle_categories table)
    console.log('📁 Creating Vehicle Categories...');
    const categoryMap = {
      'hatchback': null,
      'sedan': null,
      'compact-suv': null,
      'suv': null,
      'muv': null,
      'premium': null,
      'luxury': null,
    };

    for (const cat of vehicleCategories) {
      const existing = await prisma.chauffeurVehicleCategory.findFirst({
        where: {
          slug: cat.slug,
          serviceId: SELF_DRIVE_SERVICE_ID
        }
      });
      if (existing) {
        // Map the original category key to the ID
        const key = cat.slug.replace('self-drive-', '');
        categoryMap[key] = existing.id;
        console.log(`  ⏭️  Category "${cat.name}" already exists`);
      } else {
        const created = await prisma.chauffeurVehicleCategory.create({
          data: {
            id: generateId(),
            name: cat.name,
            slug: cat.slug,
            description: cat.description,
            displayOrder: cat.displayOrder,
            isActive: true,
            serviceId: SELF_DRIVE_SERVICE_ID,
          }
        });
        const key = cat.slug.replace('self-drive-', '');
        categoryMap[key] = created.id;
        console.log(`  ✅ Created category: ${cat.name}`);
      }
    }

    // 2. Create Brands
    console.log('\n🏭 Creating Brands...');
    const brandMap = {};
    for (const brand of brands) {
      const existing = await prisma.brand.findFirst({ where: { slug: brand.slug } });
      if (existing) {
        brandMap[brand.name] = existing.id;
        console.log(`  ⏭️  Brand "${brand.name}" already exists`);
      } else {
        const created = await prisma.brand.create({
          data: {
            id: generateId(),
            name: brand.name,
            slug: brand.slug,
            logo: brand.logo,
            country: brand.country,
            isActive: true,
            serviceId: SELF_DRIVE_SERVICE_ID,
          }
        });
        brandMap[brand.name] = created.id;
        console.log(`  ✅ Created brand: ${brand.name}`);
      }
    }

    // Also add existing brands to brandMap
    const existingBrands = await prisma.brand.findMany();
    for (const b of existingBrands) {
      if (!brandMap[b.name]) {
        brandMap[b.name] = b.id;
      }
    }

    // 3. Create Vehicle Models
    console.log('\n🚗 Creating Vehicle Models...');
    let modelsCreated = 0;
    let modelsSkipped = 0;

    for (const model of vehicleModels) {
      const brandId = brandMap[model.brand];
      const categoryId = categoryMap[model.category];

      if (!brandId) {
        console.log(`  ⚠️  Brand not found for: ${model.name} (${model.brand})`);
        continue;
      }

      const existing = await prisma.vehicleModel.findFirst({ where: { slug: model.slug } });
      if (existing) {
        modelsSkipped++;
        continue;
      }

      await prisma.vehicleModel.create({
        data: {
          id: generateId(),
          name: model.name,
          slug: model.slug,
          serviceId: SELF_DRIVE_SERVICE_ID,
          brandId: brandId,
          vehicleCategoryId: categoryId,
          fuelType: model.fuelType,
          transmission: model.transmission,
          seatingCapacity: model.seatingCapacity,
          engineCC: model.engineCC,
          mileage: model.mileage,
          basePricePerDay: model.basePricePerDay,
          weeklyDiscount: 10,
          monthlyDiscount: 20,
          features: JSON.stringify(model.features),
          isActive: true,
        }
      });
      modelsCreated++;
    }
    console.log(`  ✅ Created ${modelsCreated} vehicle models, skipped ${modelsSkipped} existing`);

    // 4. Enable self-drive service for major cities
    console.log('\n🏙️  Enabling Self-Drive in Cities...');
    let citiesEnabled = 0;

    for (const cityName of selfDriveCities) {
      const location = await prisma.location.findFirst({
        where: {
          name: { contains: cityName },
          type: 'CITY'
        }
      });

      if (location) {
        const existing = await prisma.serviceLocation.findFirst({
          where: {
            serviceId: SELF_DRIVE_SERVICE_ID,
            locationId: location.id
          }
        });

        if (!existing) {
          await prisma.serviceLocation.create({
            data: {
              id: generateId(),
              serviceId: SELF_DRIVE_SERVICE_ID,
              locationId: location.id,
              isActive: true,
            }
          });
          citiesEnabled++;
        }
      }
    }
    console.log(`  ✅ Enabled self-drive in ${citiesEnabled} new cities`);

    // 5. Create vehicle-location mappings for some popular models
    console.log('\n🔗 Creating Vehicle-Location Mappings...');
    const popularModels = await prisma.vehicleModel.findMany({
      where: { serviceId: SELF_DRIVE_SERVICE_ID },
      take: 20
    });

    const majorCityLocations = await prisma.location.findMany({
      where: {
        name: { in: ['Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai', 'Pune'] },
        type: 'CITY'
      }
    });

    let mappingsCreated = 0;
    for (const model of popularModels) {
      for (const city of majorCityLocations) {
        const existing = await prisma.vehicleModelLocation.findFirst({
          where: {
            vehicleModelId: model.id,
            locationId: city.id
          }
        });

        if (!existing) {
          await prisma.vehicleModelLocation.create({
            data: {
              id: generateId(),
              vehicleModelId: model.id,
              locationId: city.id,
              isActive: true,
              basePricePerDay: model.basePricePerDay,
            }
          });
          mappingsCreated++;
        }
      }
    }
    console.log(`  ✅ Created ${mappingsCreated} vehicle-location mappings`);

    console.log('\n✨ Self-Drive Data Seeding Complete!\n');
    console.log('Summary:');
    console.log(`  - Vehicle Categories: ${vehicleCategories.length}`);
    console.log(`  - Brands: ${brands.length}`);
    console.log(`  - Vehicle Models: ${modelsCreated} created`);
    console.log(`  - Cities Enabled: ${citiesEnabled}`);
    console.log(`  - Location Mappings: ${mappingsCreated}`);

  } catch (error) {
    console.error('❌ Error seeding data:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

seedData();
