const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

// Vendor Data
const vendorData = {
  email: 'book@transrentals.in',
  password: 'book@Trans',
  phone: '9737965551',
  businessName: 'TransRentals India Pvt Ltd',
  businessType: 'PRIVATE_LIMITED',
  ownerName: 'ANRoute',
  gstNumber: '24AABCT1234F1ZH',
  panNumber: 'AABCT1234F',
  address: '215, Galaxy Business Park, 2nd Floor, SP Ring Road',
  city: 'Ahmedabad',
  state: 'Gujarat',
  pincode: '382350',
  logo: '/uploads/vendors/transrentals-logo.png',
  description: 'TransRentals is one of the largest vehicle rental marketplace in India, offering a wide range of vehicles for rent including cars, bikes, buses, trucks, and luxury cars.',
  website: 'https://transrentals.in',
  bankName: 'HDFC Bank',
  accountNumber: '50200012345678',
  ifscCode: 'HDFC0001234',
  accountHolderName: 'TransRentals India Pvt Ltd',
  rating: 4.8,
  totalRatings: 1250,
};

// Documents Data
const documentsData = [
  {
    documentType: 'GST_CERTIFICATE',
    documentName: 'GST Certificate',
    documentUrl: '/uploads/vendors/documents/gst-certificate.pdf',
    documentNumber: '24AABCT1234F1ZH',
  },
  {
    documentType: 'PAN_CARD',
    documentName: 'Company PAN Card',
    documentUrl: '/uploads/vendors/documents/pan-card.pdf',
    documentNumber: 'AABCT1234F',
  },
  {
    documentType: 'BUSINESS_REGISTRATION',
    documentName: 'Certificate of Incorporation',
    documentUrl: '/uploads/vendors/documents/coi.pdf',
    documentNumber: 'U74999GJ2020PTC123456',
  },
  {
    documentType: 'ADDRESS_PROOF',
    documentName: 'Utility Bill',
    documentUrl: '/uploads/vendors/documents/address-proof.pdf',
    documentNumber: null,
  },
  {
    documentType: 'CANCELLED_CHEQUE',
    documentName: 'Cancelled Cheque',
    documentUrl: '/uploads/vendors/documents/cancelled-cheque.pdf',
    documentNumber: null,
  },
  {
    documentType: 'OWNER_AADHAAR',
    documentName: 'Owner Aadhaar Card',
    documentUrl: '/uploads/vendors/documents/owner-aadhaar.pdf',
    documentNumber: 'XXXX XXXX 1234',
  },
  {
    documentType: 'OWNER_PAN',
    documentName: 'Owner PAN Card',
    documentUrl: '/uploads/vendors/documents/owner-pan.pdf',
    documentNumber: 'ABCDE1234F',
  },
];

// Sample Fleet Data for different services
const fleetData = [
  // Car Rental Fleets
  {
    serviceName: 'car-rental',
    vehicles: [
      { name: 'Swift Dzire', regNo: 'GJ01AB1234', year: 2023, color: 'White', seats: 5, fuel: 'PETROL', transmission: 'MANUAL', categorySlug: 'car-rental-sedan' },
      { name: 'Toyota Innova Crysta', regNo: 'GJ01CD5678', year: 2023, color: 'Silver', seats: 7, fuel: 'DIESEL', transmission: 'MANUAL', categorySlug: 'car-rental-innova-crysta' },
      { name: 'Maruti Ertiga', regNo: 'GJ01EF9012', year: 2022, color: 'Grey', seats: 7, fuel: 'PETROL', transmission: 'AUTOMATIC', categorySlug: 'car-rental-suv' },
      { name: 'Honda City', regNo: 'GJ01GH3456', year: 2023, color: 'Black', seats: 5, fuel: 'PETROL', transmission: 'AUTOMATIC', categorySlug: 'car-rental-sedan-executive' },
      { name: 'Maruti Swift', regNo: 'GJ01IJ7890', year: 2022, color: 'Red', seats: 5, fuel: 'PETROL', transmission: 'MANUAL', categorySlug: 'car-rental-hatchback' },
      { name: 'Force Tempo Traveller 12 Seater', regNo: 'GJ01KL1234', year: 2022, color: 'White', seats: 12, fuel: 'DIESEL', transmission: 'MANUAL', categorySlug: 'car-rental-tempo-12-seater' },
      { name: 'Force Tempo Traveller 17 Seater', regNo: 'GJ01MN5678', year: 2023, color: 'White', seats: 17, fuel: 'DIESEL', transmission: 'MANUAL', categorySlug: 'car-rental-tempo-17-seater' },
    ]
  },
  // Self Drive Fleets
  {
    serviceName: 'self-drive-car-rental',
    vehicles: [
      { name: 'Hyundai i20', regNo: 'GJ05AA1111', year: 2023, color: 'Polar White', seats: 5, fuel: 'PETROL', transmission: 'MANUAL', categorySlug: 'self-drive-hatchback' },
      { name: 'Maruti Baleno', regNo: 'GJ05BB2222', year: 2023, color: 'Nexa Blue', seats: 5, fuel: 'PETROL', transmission: 'AUTOMATIC', categorySlug: 'self-drive-hatchback' },
      { name: 'Honda City 5th Gen', regNo: 'GJ05CC3333', year: 2024, color: 'Platinum White', seats: 5, fuel: 'PETROL', transmission: 'AUTOMATIC', categorySlug: 'self-drive-sedan' },
      { name: 'Hyundai Creta', regNo: 'GJ05DD4444', year: 2023, color: 'Phantom Black', seats: 5, fuel: 'DIESEL', transmission: 'AUTOMATIC', categorySlug: 'self-drive-compact-suv' },
      { name: 'Tata Harrier', regNo: 'GJ05EE5555', year: 2023, color: 'Calypso Red', seats: 5, fuel: 'DIESEL', transmission: 'AUTOMATIC', categorySlug: 'self-drive-suv' },
      { name: 'Toyota Innova Hycross', regNo: 'GJ05FF6666', year: 2024, color: 'Super White', seats: 7, fuel: 'HYBRID', transmission: 'AUTOMATIC', categorySlug: 'self-drive-muv' },
    ]
  },
  // Bike Rental Fleets
  {
    serviceName: 'bike-on-rent',
    vehicles: [
      { name: 'Honda Activa 6G', regNo: 'GJ01XA1001', year: 2023, color: 'Pearl White', seats: 2, fuel: 'PETROL', transmission: 'AUTOMATIC', categorySlug: 'scooter' },
      { name: 'TVS Jupiter', regNo: 'GJ01XB1002', year: 2023, color: 'Midnight Black', seats: 2, fuel: 'PETROL', transmission: 'AUTOMATIC', categorySlug: 'scooter' },
      { name: 'Royal Enfield Classic 350', regNo: 'GJ01XC1003', year: 2023, color: 'Chrome Red', seats: 2, fuel: 'PETROL', transmission: 'MANUAL', categorySlug: 'cruiser' },
      { name: 'Royal Enfield Himalayan', regNo: 'GJ01XD1004', year: 2023, color: 'Gravel Grey', seats: 2, fuel: 'PETROL', transmission: 'MANUAL', categorySlug: 'adventure' },
      { name: 'Bajaj Pulsar NS200', regNo: 'GJ01XE1005', year: 2023, color: 'Graphite Black', seats: 2, fuel: 'PETROL', transmission: 'MANUAL', categorySlug: 'standard-bike' },
      { name: 'KTM Duke 390', regNo: 'GJ01XF1006', year: 2023, color: 'Orange', seats: 2, fuel: 'PETROL', transmission: 'MANUAL', categorySlug: 'sports-bike' },
    ]
  },
  // Luxury Car Fleets
  {
    serviceName: 'luxury-car-rental',
    vehicles: [
      { name: 'Mercedes E-Class', regNo: 'GJ01LX0001', year: 2023, color: 'Obsidian Black', seats: 5, fuel: 'PETROL', transmission: 'AUTOMATIC', categorySlug: 'luxury-sedan' },
      { name: 'BMW 5 Series', regNo: 'GJ01LX0002', year: 2023, color: 'Alpine White', seats: 5, fuel: 'PETROL', transmission: 'AUTOMATIC', categorySlug: 'luxury-sedan' },
      { name: 'Audi A6', regNo: 'GJ01LX0003', year: 2023, color: 'Mythos Black', seats: 5, fuel: 'PETROL', transmission: 'AUTOMATIC', categorySlug: 'luxury-sedan' },
      { name: 'Mercedes GLS', regNo: 'GJ01LX0004', year: 2024, color: 'Diamond White', seats: 7, fuel: 'DIESEL', transmission: 'AUTOMATIC', categorySlug: 'luxury-suv' },
      { name: 'Range Rover Vogue', regNo: 'GJ01LX0005', year: 2023, color: 'Santorini Black', seats: 5, fuel: 'DIESEL', transmission: 'AUTOMATIC', categorySlug: 'luxury-suv' },
      { name: 'Rolls Royce Ghost', regNo: 'GJ01LX0006', year: 2023, color: 'English White', seats: 4, fuel: 'PETROL', transmission: 'AUTOMATIC', categorySlug: 'ultra-luxury' },
    ]
  },
  // Bus Rental Fleets
  {
    serviceName: 'bus-rental',
    vehicles: [
      { name: 'Force Traveller 12 Seater', regNo: 'GJ01BUS001', year: 2023, color: 'White', seats: 12, fuel: 'DIESEL', transmission: 'MANUAL', categorySlug: 'tempo-traveller' },
      { name: 'Force Traveller 17 Seater', regNo: 'GJ01BUS002', year: 2023, color: 'White', seats: 17, fuel: 'DIESEL', transmission: 'MANUAL', categorySlug: 'tempo-traveller' },
      { name: 'Force Urbania', regNo: 'GJ01BUS003', year: 2024, color: 'White', seats: 17, fuel: 'DIESEL', transmission: 'MANUAL', categorySlug: 'tempo-traveller' },
      { name: 'Tata Starbus 35 Seater', regNo: 'GJ01BUS004', year: 2022, color: 'White', seats: 35, fuel: 'DIESEL', transmission: 'MANUAL', categorySlug: 'standard-bus' },
      { name: 'Ashok Leyland 45 Seater', regNo: 'GJ01BUS005', year: 2022, color: 'White', seats: 45, fuel: 'DIESEL', transmission: 'MANUAL', categorySlug: 'standard-bus' },
      { name: 'Volvo B11R Multi Axle', regNo: 'GJ01BUS006', year: 2023, color: 'White', seats: 45, fuel: 'DIESEL', transmission: 'AUTOMATIC', categorySlug: 'luxury-bus' },
    ]
  },
  // Truck Rental Fleets
  {
    serviceName: 'transporter',
    vehicles: [
      { name: 'Tata Ace Gold', regNo: 'GJ01TRK001', year: 2023, color: 'White', seats: 2, fuel: 'DIESEL', transmission: 'MANUAL', categorySlug: 'mini-truck' },
      { name: 'Mahindra Bolero Pik-Up', regNo: 'GJ01TRK002', year: 2023, color: 'White', seats: 2, fuel: 'DIESEL', transmission: 'MANUAL', categorySlug: 'pickup-truck' },
      { name: 'Tata 407', regNo: 'GJ01TRK003', year: 2022, color: 'White', seats: 2, fuel: 'DIESEL', transmission: 'MANUAL', categorySlug: 'light-truck' },
      { name: 'Eicher Pro 3015', regNo: 'GJ01TRK004', year: 2022, color: 'White', seats: 2, fuel: 'DIESEL', transmission: 'MANUAL', categorySlug: 'medium-truck' },
      { name: 'BharatBenz 2823R', regNo: 'GJ01TRK005', year: 2022, color: 'White', seats: 2, fuel: 'DIESEL', transmission: 'MANUAL', categorySlug: 'heavy-truck' },
    ]
  },
];

// Driver/Staff Data
const staffData = [
  {
    name: 'Ramesh Kumar',
    phone: '9876543210',
    email: 'ramesh@transrentals.in',
    role: 'DRIVER',
    city: 'Ahmedabad',
    state: 'Gujarat',
    licenseNumber: 'GJ01-2018-0012345',
    licenseType: 'LMV-TR',
    salary: 18000,
  },
  {
    name: 'Suresh Patel',
    phone: '9876543211',
    email: 'suresh@transrentals.in',
    role: 'DRIVER',
    city: 'Ahmedabad',
    state: 'Gujarat',
    licenseNumber: 'GJ01-2019-0012346',
    licenseType: 'HMV',
    salary: 22000,
  },
  {
    name: 'Mahesh Singh',
    phone: '9876543212',
    email: 'mahesh@transrentals.in',
    role: 'DRIVER',
    city: 'Ahmedabad',
    state: 'Gujarat',
    licenseNumber: 'GJ01-2020-0012347',
    licenseType: 'LMV',
    salary: 15000,
  },
  {
    name: 'Ganesh Sharma',
    phone: '9876543213',
    role: 'HELPER',
    city: 'Ahmedabad',
    state: 'Gujarat',
    salary: 12000,
  },
];

async function main() {
  console.log('🚀 Starting Vendor Data Seeding...\n');

  try {
    // 1. Create or Update Vendor
    console.log('👤 Creating/Updating Vendor...');
    const hashedPassword = await bcrypt.hash(vendorData.password, 10);

    const vendor = await prisma.vendor.upsert({
      where: { email: vendorData.email },
      update: {
        ...vendorData,
        password: hashedPassword,
        status: 'APPROVED',
        isEmailVerified: true,
        isPhoneVerified: true,
        approvedAt: new Date(),
      },
      create: {
        ...vendorData,
        password: hashedPassword,
        status: 'APPROVED',
        isEmailVerified: true,
        isPhoneVerified: true,
        approvedAt: new Date(),
      },
    });
    console.log(`  ✅ Vendor created: ${vendor.email} (ID: ${vendor.id})`);
    console.log(`     Password: ${vendorData.password}`);

    // 2. Add Documents (All Approved)
    console.log('\n📄 Adding Vendor Documents (Approved)...');
    for (const doc of documentsData) {
      await prisma.vendorDocument.upsert({
        where: {
          id: `${vendor.id}_${doc.documentType}`,
        },
        update: {
          ...doc,
          status: 'APPROVED',
          verifiedAt: new Date(),
        },
        create: {
          id: `${vendor.id}_${doc.documentType}`,
          vendorId: vendor.id,
          ...doc,
          status: 'APPROVED',
          verifiedAt: new Date(),
        },
      });
      console.log(`  ✅ ${doc.documentName}: APPROVED`);
    }

    // 3. Approve for All Services
    console.log('\n🔧 Approving Vendor for All Services...');
    const services = await prisma.service.findMany({
      where: { parentId: null }, // Only parent services
    });

    for (const service of services) {
      await prisma.vendorApprovedService.upsert({
        where: {
          vendorId_serviceId: {
            vendorId: vendor.id,
            serviceId: service.id,
          },
        },
        update: { isActive: true },
        create: {
          vendorId: vendor.id,
          serviceId: service.id,
          isActive: true,
        },
      });
      console.log(`  ✅ Approved for: ${service.name}`);
    }

    // 4. Approve for All Locations (Cities, States, Airports, etc.)
    console.log('\n📍 Approving Vendor for All Locations...');
    const locations = await prisma.location.findMany({
      where: {
        isActive: true,
      },
    });

    let locationCount = 0;
    for (const location of locations) {
      await prisma.vendorApprovedLocation.upsert({
        where: {
          vendorId_locationId: {
            vendorId: vendor.id,
            locationId: location.id,
          },
        },
        update: { isActive: true },
        create: {
          vendorId: vendor.id,
          locationId: location.id,
          isActive: true,
        },
      });
      locationCount++;
    }
    console.log(`  ✅ Approved for ${locationCount} locations`);

    // 5. Add Fleet Vehicles
    console.log('\n🚗 Adding Fleet Vehicles...');
    let fleetCount = 0;

    for (const serviceFleet of fleetData) {
      const service = await prisma.service.findFirst({
        where: { slug: serviceFleet.serviceName },
      });

      if (!service) {
        console.log(`  ⚠️  Service not found: ${serviceFleet.serviceName}`);
        continue;
      }

      for (const vehicle of serviceFleet.vehicles) {
        // Find category
        const category = await prisma.chauffeurVehicleCategory.findFirst({
          where: { slug: vehicle.categorySlug },
        });

        // Find or create fleet
        const fleet = await prisma.vendorFleet.upsert({
          where: {
            id: `fleet_${vendor.id}_${vehicle.regNo.replace(/[^a-zA-Z0-9]/g, '')}`,
          },
          update: {
            vehicleName: vehicle.name,
            registrationNumber: vehicle.regNo,
            yearOfManufacture: vehicle.year,
            color: vehicle.color,
            seatingCapacity: vehicle.seats,
            fuelType: vehicle.fuel,
            transmission: vehicle.transmission,
            isAvailable: true,
            isActive: true,
            isVerified: true,
          },
          create: {
            id: `fleet_${vendor.id}_${vehicle.regNo.replace(/[^a-zA-Z0-9]/g, '')}`,
            vendorId: vendor.id,
            serviceId: service.id,
            vehicleCategoryId: category?.id || null,
            vehicleName: vehicle.name,
            registrationNumber: vehicle.regNo,
            yearOfManufacture: vehicle.year,
            color: vehicle.color,
            seatingCapacity: vehicle.seats,
            fuelType: vehicle.fuel,
            transmission: vehicle.transmission,
            vehicleCondition: 'EXCELLENT',
            isAvailable: true,
            isActive: true,
            isVerified: true,
            chauffeurIncluded: true,
            availableForLocal: true,
            availableForOutstation: true,
            availableForAirport: true,
            availableForWedding: true,
            availableForCorporate: true,
            images: JSON.stringify([`/uploads/fleet/${vehicle.regNo.replace(/[^a-zA-Z0-9]/g, '_')}.jpg`]),
            amenities: JSON.stringify(['AC', 'Music System', 'First Aid Kit', 'Fire Extinguisher']),
            safetyFeatures: JSON.stringify(['ABS', 'Airbags', 'Central Locking', 'GPS Tracking']),
          },
        });

        fleetCount++;
        console.log(`  ✅ Added: ${vehicle.name} (${vehicle.regNo})`);
      }
    }
    console.log(`  Total Fleet: ${fleetCount} vehicles`);

    // 6. Add Staff/Drivers
    console.log('\n👥 Adding Vendor Staff...');
    for (const staff of staffData) {
      const hashedStaffPass = staff.email ? await bcrypt.hash('staff@123', 10) : null;

      try {
        await prisma.vendorStaff.upsert({
          where: {
            vendorId_phone: {
              vendorId: vendor.id,
              phone: staff.phone,
            },
          },
          update: {
            name: staff.name,
            email: staff.email,
            role: staff.role,
            status: 'ACTIVE',
          },
          create: {
            vendorId: vendor.id,
            name: staff.name,
            phone: staff.phone,
            email: staff.email,
            password: hashedStaffPass,
            role: staff.role,
            city: staff.city,
            state: staff.state,
            licenseNumber: staff.licenseNumber,
            licenseType: staff.licenseType,
            salary: staff.salary,
            status: 'ACTIVE',
          },
        });
        console.log(`  ✅ Added: ${staff.name} (${staff.role})`);
      } catch (err) {
        console.log(`  ⚠️  Skipped: ${staff.name} (already exists or error)`);
      }
    }

    // Summary
    console.log('\n' + '='.repeat(50));
    console.log('🎉 Vendor Data Seeding Complete!\n');
    console.log('📊 Summary:');
    console.log(`   - Vendor: ${vendor.businessName}`);
    console.log(`   - Email: ${vendor.email}`);
    console.log(`   - Password: ${vendorData.password}`);
    console.log(`   - Status: APPROVED`);
    console.log(`   - Documents: ${documentsData.length} (All Approved)`);
    console.log(`   - Services: ${services.length} (All Approved)`);
    console.log(`   - Locations: ${locationCount} (All Approved)`);
    console.log(`   - Fleet: ${fleetCount} vehicles`);
    console.log(`   - Staff: ${staffData.length} members`);
    console.log('='.repeat(50));

  } catch (error) {
    console.error('❌ Error seeding vendor data:', error);
    throw error;
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
