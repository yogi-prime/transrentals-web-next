const { PrismaClient } = require('@prisma/client');

const brands = [
  // Car Brands
  { id: 'brand_1', name: 'Maruti Suzuki', slug: 'maruti-suzuki', country: 'India' },
  { id: 'brand_2', name: 'Hyundai', slug: 'hyundai', country: 'South Korea' },
  { id: 'brand_3', name: 'Tata', slug: 'tata', country: 'India' },
  { id: 'brand_4', name: 'Mahindra', slug: 'mahindra', country: 'India' },
  { id: 'brand_5', name: 'Toyota', slug: 'toyota', country: 'Japan' },
  { id: 'brand_6', name: 'Honda', slug: 'honda', country: 'Japan' },
  { id: 'brand_7', name: 'Kia', slug: 'kia', country: 'South Korea' },
  { id: 'brand_8', name: 'MG', slug: 'mg', country: 'UK' },
  { id: 'brand_9', name: 'Skoda', slug: 'skoda', country: 'Czech Republic' },
  { id: 'brand_10', name: 'Volkswagen', slug: 'volkswagen', country: 'Germany' },
  // Luxury Car Brands
  { id: 'brand_11', name: 'Mercedes-Benz', slug: 'mercedes-benz', country: 'Germany' },
  { id: 'brand_12', name: 'BMW', slug: 'bmw', country: 'Germany' },
  { id: 'brand_13', name: 'Audi', slug: 'audi', country: 'Germany' },
  { id: 'brand_14', name: 'Jaguar', slug: 'jaguar', country: 'UK' },
  { id: 'brand_15', name: 'Land Rover', slug: 'land-rover', country: 'UK' },
  { id: 'brand_16', name: 'Porsche', slug: 'porsche', country: 'Germany' },
  { id: 'brand_17', name: 'Lexus', slug: 'lexus', country: 'Japan' },
  { id: 'brand_18', name: 'Volvo', slug: 'volvo', country: 'Sweden' },
  // Bike Brands
  { id: 'brand_19', name: 'Royal Enfield', slug: 'royal-enfield', country: 'India' },
  { id: 'brand_20', name: 'Bajaj', slug: 'bajaj', country: 'India' },
  { id: 'brand_21', name: 'TVS', slug: 'tvs', country: 'India' },
  { id: 'brand_22', name: 'Hero', slug: 'hero', country: 'India' },
  { id: 'brand_23', name: 'KTM', slug: 'ktm', country: 'Austria' },
  { id: 'brand_24', name: 'Yamaha', slug: 'yamaha', country: 'Japan' },
  { id: 'brand_25', name: 'Suzuki', slug: 'suzuki', country: 'Japan' },
  { id: 'brand_26', name: 'Kawasaki', slug: 'kawasaki', country: 'Japan' },
  // Bus/Truck Brands
  { id: 'brand_27', name: 'Force', slug: 'force', country: 'India' },
  { id: 'brand_28', name: 'Ashok Leyland', slug: 'ashok-leyland', country: 'India' },
  { id: 'brand_29', name: 'Eicher', slug: 'eicher', country: 'India' },
  { id: 'brand_30', name: 'BharatBenz', slug: 'bharatbenz', country: 'India' },
  // Equipment Brands
  { id: 'brand_31', name: 'JCB', slug: 'jcb', country: 'UK' },
  { id: 'brand_32', name: 'Caterpillar', slug: 'caterpillar', country: 'USA' },
  { id: 'brand_33', name: 'Kirloskar', slug: 'kirloskar', country: 'India' },
  { id: 'brand_34', name: 'Cummins', slug: 'cummins', country: 'USA' },
];

async function seedBrands() {
  const prisma = new PrismaClient();

  try {
    console.log('Seeding brands...');

    for (const brand of brands) {
      await prisma.brand.upsert({
        where: { id: brand.id },
        update: {
          name: brand.name,
          slug: brand.slug,
          country: brand.country,
        },
        create: {
          id: brand.id,
          name: brand.name,
          slug: brand.slug,
          country: brand.country,
          isActive: true,
          displayOrder: parseInt(brand.id.split('_')[1]),
        },
      });
      console.log(`Upserted: ${brand.name}`);
    }

    console.log(`\nSeeding complete! ${brands.length} brands added.`);
  } catch (error) {
    console.error('Seeding failed:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedBrands();
