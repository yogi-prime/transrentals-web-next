/*
  Warnings:

  - The values [FLEET_BASED] on the enum `services_flowType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterTable
ALTER TABLE `admin_users` ADD COLUMN `createdById` VARCHAR(191) NULL,
    ADD COLUMN `phone` VARCHAR(191) NULL,
    MODIFY `role` ENUM('SUPER_ADMIN', 'ADMIN', 'SUB_ADMIN', 'MANAGER', 'EDITOR') NOT NULL DEFAULT 'ADMIN';

-- AlterTable
ALTER TABLE `services` MODIFY `flowType` ENUM('BROWSE_FIRST', 'TRIP_FIRST', 'QUOTE_BASED') NOT NULL DEFAULT 'QUOTE_BASED';

-- CreateTable
CREATE TABLE `manager_locations` (
    `id` VARCHAR(191) NOT NULL,
    `managerId` VARCHAR(191) NOT NULL,
    `locationId` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `manager_locations_managerId_locationId_key`(`managerId`, `locationId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `manager_services` (
    `id` VARCHAR(191) NOT NULL,
    `managerId` VARCHAR(191) NOT NULL,
    `serviceId` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `manager_services_managerId_serviceId_key`(`managerId`, `serviceId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `trip_types` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `description` TEXT NULL,
    `icon` VARCHAR(191) NULL,
    `requiresFromLocation` BOOLEAN NOT NULL DEFAULT true,
    `requiresToLocation` BOOLEAN NOT NULL DEFAULT false,
    `requiresReturnDate` BOOLEAN NOT NULL DEFAULT false,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `displayOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `trip_types_name_key`(`name`),
    UNIQUE INDEX `trip_types_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `service_trip_types` (
    `id` VARCHAR(191) NOT NULL,
    `serviceId` VARCHAR(191) NOT NULL,
    `tripTypeId` VARCHAR(191) NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `service_trip_types_serviceId_idx`(`serviceId`),
    INDEX `service_trip_types_tripTypeId_idx`(`tripTypeId`),
    UNIQUE INDEX `service_trip_types_serviceId_tripTypeId_key`(`serviceId`, `tripTypeId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `local_packages` (
    `id` VARCHAR(191) NOT NULL,
    `serviceId` VARCHAR(191) NOT NULL,
    `tripTypeId` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `hours` INTEGER NOT NULL,
    `kms` INTEGER NOT NULL,
    `description` VARCHAR(191) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `displayOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `local_packages_serviceId_idx`(`serviceId`),
    INDEX `local_packages_tripTypeId_idx`(`tripTypeId`),
    UNIQUE INDEX `local_packages_serviceId_hours_kms_key`(`serviceId`, `hours`, `kms`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `brands` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `logo` VARCHAR(191) NULL,
    `description` TEXT NULL,
    `country` VARCHAR(191) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `displayOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `brands_name_key`(`name`),
    UNIQUE INDEX `brands_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `vehicle_models` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `serviceId` VARCHAR(191) NOT NULL,
    `subServiceId` VARCHAR(191) NULL,
    `brandId` VARCHAR(191) NOT NULL,
    `sideImage` VARCHAR(191) NULL,
    `fuelType` VARCHAR(191) NULL,
    `transmission` VARCHAR(191) NULL,
    `seatingCapacity` INTEGER NULL,
    `engineCC` INTEGER NULL,
    `mileage` VARCHAR(191) NULL,
    `specs` JSON NULL,
    `features` JSON NULL,
    `metaTitle` VARCHAR(191) NULL,
    `metaDescription` TEXT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `displayOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `vehicle_models_slug_key`(`slug`),
    INDEX `vehicle_models_serviceId_idx`(`serviceId`),
    INDEX `vehicle_models_subServiceId_idx`(`subServiceId`),
    INDEX `vehicle_models_brandId_idx`(`brandId`),
    INDEX `vehicle_models_isActive_idx`(`isActive`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `vendor_fleets` (
    `id` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `vehicleModelId` VARCHAR(191) NOT NULL,
    `serviceId` VARCHAR(191) NOT NULL,
    `subServiceId` VARCHAR(191) NULL,
    `registrationNumber` VARCHAR(191) NULL,
    `yearOfManufacture` INTEGER NULL,
    `color` VARCHAR(191) NULL,
    `images` JSON NULL,
    `isAvailable` BOOLEAN NOT NULL DEFAULT true,
    `availableFrom` DATETIME(3) NULL,
    `availableTo` DATETIME(3) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `isVerified` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `vendor_fleets_vendorId_idx`(`vendorId`),
    INDEX `vendor_fleets_vehicleModelId_idx`(`vehicleModelId`),
    INDEX `vendor_fleets_serviceId_idx`(`serviceId`),
    INDEX `vendor_fleets_isActive_idx`(`isActive`),
    INDEX `vendor_fleets_isAvailable_idx`(`isAvailable`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `vendor_fleet_locations` (
    `id` VARCHAR(191) NOT NULL,
    `vendorFleetId` VARCHAR(191) NOT NULL,
    `locationId` VARCHAR(191) NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `vendor_fleet_locations_vendorFleetId_idx`(`vendorFleetId`),
    INDEX `vendor_fleet_locations_locationId_idx`(`locationId`),
    UNIQUE INDEX `vendor_fleet_locations_vendorFleetId_locationId_key`(`vendorFleetId`, `locationId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fleet_pricing` (
    `id` VARCHAR(191) NOT NULL,
    `vendorFleetId` VARCHAR(191) NOT NULL,
    `tripTypeId` VARCHAR(191) NOT NULL,
    `localPackageId` VARCHAR(191) NULL,
    `priceType` ENUM('FIXED', 'PER_KM', 'PER_HOUR', 'PER_DAY') NOT NULL DEFAULT 'PER_DAY',
    `basePrice` DOUBLE NOT NULL,
    `perKmRate` DOUBLE NULL,
    `perHourRate` DOUBLE NULL,
    `perDayRate` DOUBLE NULL,
    `kmLimitPerDay` INTEGER NULL,
    `extraKmCharge` DOUBLE NULL,
    `extraHourCharge` DOUBLE NULL,
    `driverAllowance` DOUBLE NULL,
    `nightCharges` DOUBLE NULL,
    `deposit` DOUBLE NULL,
    `minKm` INTEGER NULL,
    `minDays` INTEGER NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `fleet_pricing_vendorFleetId_idx`(`vendorFleetId`),
    INDEX `fleet_pricing_tripTypeId_idx`(`tripTypeId`),
    INDEX `fleet_pricing_localPackageId_idx`(`localPackageId`),
    UNIQUE INDEX `fleet_pricing_vendorFleetId_tripTypeId_localPackageId_key`(`vendorFleetId`, `tripTypeId`, `localPackageId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `route_pricing` (
    `id` VARCHAR(191) NOT NULL,
    `serviceId` VARCHAR(191) NOT NULL,
    `subServiceId` VARCHAR(191) NULL,
    `tripTypeId` VARCHAR(191) NOT NULL,
    `fromLocationId` VARCHAR(191) NOT NULL,
    `toLocationId` VARCHAR(191) NOT NULL,
    `basePrice` DOUBLE NOT NULL,
    `estimatedKm` INTEGER NULL,
    `estimatedTime` VARCHAR(191) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `route_pricing_serviceId_idx`(`serviceId`),
    INDEX `route_pricing_fromLocationId_idx`(`fromLocationId`),
    INDEX `route_pricing_toLocationId_idx`(`toLocationId`),
    UNIQUE INDEX `route_pricing_serviceId_subServiceId_tripTypeId_fromLocation_key`(`serviceId`, `subServiceId`, `tripTypeId`, `fromLocationId`, `toLocationId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `vendors` (
    `id` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `phone` VARCHAR(191) NOT NULL,
    `businessName` VARCHAR(191) NOT NULL,
    `businessType` VARCHAR(191) NULL,
    `ownerName` VARCHAR(191) NOT NULL,
    `gstNumber` VARCHAR(191) NULL,
    `panNumber` VARCHAR(191) NULL,
    `address` TEXT NULL,
    `city` VARCHAR(191) NULL,
    `state` VARCHAR(191) NULL,
    `pincode` VARCHAR(191) NULL,
    `logo` VARCHAR(191) NULL,
    `description` TEXT NULL,
    `website` VARCHAR(191) NULL,
    `bankName` VARCHAR(191) NULL,
    `accountNumber` VARCHAR(191) NULL,
    `ifscCode` VARCHAR(191) NULL,
    `accountHolderName` VARCHAR(191) NULL,
    `status` ENUM('PENDING', 'DOCUMENTS_PENDING', 'UNDER_REVIEW', 'APPROVED', 'REJECTED', 'SUSPENDED', 'BLOCKED') NOT NULL DEFAULT 'PENDING',
    `isEmailVerified` BOOLEAN NOT NULL DEFAULT false,
    `isPhoneVerified` BOOLEAN NOT NULL DEFAULT false,
    `approvedAt` DATETIME(3) NULL,
    `approvedById` VARCHAR(191) NULL,
    `rejectionReason` TEXT NULL,
    `rating` DOUBLE NULL DEFAULT 0,
    `totalRatings` INTEGER NOT NULL DEFAULT 0,
    `lastLoginAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `vendors_email_key`(`email`),
    UNIQUE INDEX `vendors_phone_key`(`phone`),
    INDEX `vendors_status_idx`(`status`),
    INDEX `vendors_email_idx`(`email`),
    INDEX `vendors_phone_idx`(`phone`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `vendor_documents` (
    `id` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `documentType` ENUM('GST_CERTIFICATE', 'PAN_CARD', 'BUSINESS_REGISTRATION', 'ADDRESS_PROOF', 'BANK_DETAILS', 'CANCELLED_CHEQUE', 'OWNER_AADHAAR', 'OWNER_PAN', 'OTHER') NOT NULL,
    `documentName` VARCHAR(191) NOT NULL,
    `documentUrl` VARCHAR(191) NOT NULL,
    `documentNumber` VARCHAR(191) NULL,
    `status` ENUM('PENDING', 'APPROVED', 'REJECTED') NOT NULL DEFAULT 'PENDING',
    `verifiedAt` DATETIME(3) NULL,
    `verifiedById` VARCHAR(191) NULL,
    `rejectionReason` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `vendor_documents_vendorId_idx`(`vendorId`),
    INDEX `vendor_documents_documentType_idx`(`documentType`),
    INDEX `vendor_documents_status_idx`(`status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `vendor_service_requests` (
    `id` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `serviceId` VARCHAR(191) NOT NULL,
    `message` TEXT NULL,
    `experience` TEXT NULL,
    `status` ENUM('PENDING', 'APPROVED', 'REJECTED') NOT NULL DEFAULT 'PENDING',
    `reviewedAt` DATETIME(3) NULL,
    `reviewedById` VARCHAR(191) NULL,
    `rejectionReason` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `vendor_service_requests_vendorId_idx`(`vendorId`),
    INDEX `vendor_service_requests_serviceId_idx`(`serviceId`),
    INDEX `vendor_service_requests_status_idx`(`status`),
    UNIQUE INDEX `vendor_service_requests_vendorId_serviceId_key`(`vendorId`, `serviceId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `vendor_location_requests` (
    `id` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `locationId` VARCHAR(191) NOT NULL,
    `message` TEXT NULL,
    `localAddress` TEXT NULL,
    `status` ENUM('PENDING', 'APPROVED', 'REJECTED') NOT NULL DEFAULT 'PENDING',
    `reviewedAt` DATETIME(3) NULL,
    `reviewedById` VARCHAR(191) NULL,
    `rejectionReason` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `vendor_location_requests_vendorId_idx`(`vendorId`),
    INDEX `vendor_location_requests_locationId_idx`(`locationId`),
    INDEX `vendor_location_requests_status_idx`(`status`),
    UNIQUE INDEX `vendor_location_requests_vendorId_locationId_key`(`vendorId`, `locationId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `vendor_approved_services` (
    `id` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `serviceId` VARCHAR(191) NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `approvedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `vendor_approved_services_vendorId_idx`(`vendorId`),
    INDEX `vendor_approved_services_serviceId_idx`(`serviceId`),
    UNIQUE INDEX `vendor_approved_services_vendorId_serviceId_key`(`vendorId`, `serviceId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `vendor_approved_locations` (
    `id` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `locationId` VARCHAR(191) NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `approvedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `vendor_approved_locations_vendorId_idx`(`vendorId`),
    INDEX `vendor_approved_locations_locationId_idx`(`locationId`),
    UNIQUE INDEX `vendor_approved_locations_vendorId_locationId_key`(`vendorId`, `locationId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `customers` (
    `id` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NULL,
    `phone` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `avatar` VARCHAR(191) NULL,
    `dateOfBirth` DATETIME(3) NULL,
    `gender` VARCHAR(191) NULL,
    `address` TEXT NULL,
    `city` VARCHAR(191) NULL,
    `state` VARCHAR(191) NULL,
    `pincode` VARCHAR(191) NULL,
    `isEmailVerified` BOOLEAN NOT NULL DEFAULT false,
    `isPhoneVerified` BOOLEAN NOT NULL DEFAULT false,
    `drivingLicenseNumber` VARCHAR(191) NULL,
    `drivingLicenseExpiry` DATETIME(3) NULL,
    `drivingLicenseImage` VARCHAR(191) NULL,
    `aadharNumber` VARCHAR(191) NULL,
    `aadharImage` VARCHAR(191) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `isBanned` BOOLEAN NOT NULL DEFAULT false,
    `banReason` TEXT NULL,
    `totalBookings` INTEGER NOT NULL DEFAULT 0,
    `totalSpent` DOUBLE NOT NULL DEFAULT 0,
    `lastLoginAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `customers_email_key`(`email`),
    UNIQUE INDEX `customers_phone_key`(`phone`),
    INDEX `customers_email_idx`(`email`),
    INDEX `customers_phone_idx`(`phone`),
    INDEX `customers_isActive_idx`(`isActive`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bike_bookings` (
    `id` VARCHAR(191) NOT NULL,
    `bookingNumber` VARCHAR(191) NOT NULL,
    `customerId` VARCHAR(191) NULL,
    `customerName` VARCHAR(191) NOT NULL,
    `customerEmail` VARCHAR(191) NOT NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `locationId` VARCHAR(191) NOT NULL,
    `locationName` VARCHAR(191) NOT NULL,
    `requestedVehicleId` VARCHAR(191) NULL,
    `requestedVehicleName` VARCHAR(191) NOT NULL,
    `requestedBrand` VARCHAR(191) NULL,
    `requestedCategory` VARCHAR(191) NULL,
    `pickupDate` DATETIME(3) NOT NULL,
    `pickupTime` VARCHAR(191) NOT NULL,
    `dropDate` DATETIME(3) NOT NULL,
    `dropTime` VARCHAR(191) NOT NULL,
    `totalDays` INTEGER NOT NULL,
    `assignedVendorId` VARCHAR(191) NULL,
    `acceptedVendorId` VARCHAR(191) NULL,
    `acceptedVehicleId` VARCHAR(191) NULL,
    `acceptedVehicleName` VARCHAR(191) NULL,
    `rejectedByVendors` JSON NULL,
    `responseDeadline` DATETIME(3) NULL,
    `broadcastedAt` DATETIME(3) NULL,
    `acceptedAt` DATETIME(3) NULL,
    `pickedUpAt` DATETIME(3) NULL,
    `returnedAt` DATETIME(3) NULL,
    `status` ENUM('PENDING_PAYMENT', 'PENDING_VENDOR', 'BROADCASTED', 'ACCEPTED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'EXPIRED', 'REFUNDED') NOT NULL DEFAULT 'PENDING_PAYMENT',
    `dailyRate` DOUBLE NOT NULL,
    `totalAmount` DOUBLE NOT NULL,
    `gstAmount` DOUBLE NOT NULL,
    `securityDeposit` DOUBLE NOT NULL,
    `grandTotal` DOUBLE NOT NULL,
    `paymentStatus` ENUM('PENDING', 'PARTIAL', 'PAID', 'REFUNDED', 'FAILED') NOT NULL DEFAULT 'PENDING',
    `paidAmount` DOUBLE NOT NULL DEFAULT 0,
    `paymentMethod` VARCHAR(191) NULL,
    `transactionId` VARCHAR(191) NULL,
    `helmetsRequired` INTEGER NOT NULL DEFAULT 1,
    `addons` JSON NULL,
    `customerNotes` TEXT NULL,
    `vendorNotes` TEXT NULL,
    `adminNotes` TEXT NULL,
    `cancellationReason` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `bike_bookings_bookingNumber_key`(`bookingNumber`),
    INDEX `bike_bookings_customerId_idx`(`customerId`),
    INDEX `bike_bookings_locationId_idx`(`locationId`),
    INDEX `bike_bookings_assignedVendorId_idx`(`assignedVendorId`),
    INDEX `bike_bookings_acceptedVendorId_idx`(`acceptedVendorId`),
    INDEX `bike_bookings_status_idx`(`status`),
    INDEX `bike_bookings_bookingNumber_idx`(`bookingNumber`),
    INDEX `bike_bookings_pickupDate_idx`(`pickupDate`),
    INDEX `bike_bookings_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `car_bookings` (
    `id` VARCHAR(191) NOT NULL,
    `bookingNumber` VARCHAR(191) NOT NULL,
    `customerId` VARCHAR(191) NULL,
    `customerName` VARCHAR(191) NOT NULL,
    `customerEmail` VARCHAR(191) NOT NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `locationId` VARCHAR(191) NOT NULL,
    `locationName` VARCHAR(191) NOT NULL,
    `requestedVehicleId` VARCHAR(191) NULL,
    `requestedVehicleName` VARCHAR(191) NOT NULL,
    `requestedBrand` VARCHAR(191) NULL,
    `requestedCategory` VARCHAR(191) NULL,
    `requestedVehicleType` VARCHAR(191) NULL,
    `requestedTransmission` VARCHAR(191) NULL,
    `requestedFuelType` VARCHAR(191) NULL,
    `requestedSeats` INTEGER NULL,
    `pickupDate` DATETIME(3) NOT NULL,
    `pickupTime` VARCHAR(191) NOT NULL,
    `dropDate` DATETIME(3) NOT NULL,
    `dropTime` VARCHAR(191) NOT NULL,
    `totalDays` INTEGER NOT NULL,
    `pickupAddress` TEXT NULL,
    `dropAddress` TEXT NULL,
    `isDeliveryRequested` BOOLEAN NOT NULL DEFAULT false,
    `assignedVendorId` VARCHAR(191) NULL,
    `acceptedVendorId` VARCHAR(191) NULL,
    `assignedVehicleId` VARCHAR(191) NULL,
    `assignedVehicleName` VARCHAR(191) NULL,
    `rejectedByVendors` JSON NULL,
    `responseDeadline` DATETIME(3) NULL,
    `broadcastedAt` DATETIME(3) NULL,
    `acceptedAt` DATETIME(3) NULL,
    `pickedUpAt` DATETIME(3) NULL,
    `returnedAt` DATETIME(3) NULL,
    `status` ENUM('PENDING_PAYMENT', 'PENDING_VENDOR', 'BROADCASTED', 'ACCEPTED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'EXPIRED', 'REFUNDED') NOT NULL DEFAULT 'PENDING_PAYMENT',
    `dailyRate` DOUBLE NOT NULL,
    `baseAmount` DOUBLE NOT NULL,
    `gstAmount` DOUBLE NOT NULL,
    `platformFee` DOUBLE NOT NULL DEFAULT 99,
    `securityDeposit` DOUBLE NOT NULL,
    `grandTotal` DOUBLE NOT NULL,
    `kmLimitPerDay` INTEGER NOT NULL DEFAULT 200,
    `extraKmRate` DOUBLE NOT NULL DEFAULT 10,
    `odometerStart` INTEGER NULL,
    `odometerEnd` INTEGER NULL,
    `extraKmCharges` DOUBLE NOT NULL DEFAULT 0,
    `paymentStatus` ENUM('PENDING', 'PARTIAL', 'PAID', 'REFUNDED', 'FAILED') NOT NULL DEFAULT 'PENDING',
    `paidAmount` DOUBLE NOT NULL DEFAULT 0,
    `paymentMethod` VARCHAR(191) NULL,
    `transactionId` VARCHAR(191) NULL,
    `refundAmount` DOUBLE NULL,
    `refundTransactionId` VARCHAR(191) NULL,
    `withFuelIncluded` BOOLEAN NOT NULL DEFAULT false,
    `fuelLevel` VARCHAR(191) NULL,
    `returnFuelLevel` VARCHAR(191) NULL,
    `addons` JSON NULL,
    `licenseNumber` VARCHAR(191) NULL,
    `licenseVerified` BOOLEAN NOT NULL DEFAULT false,
    `customerNotes` TEXT NULL,
    `vendorNotes` TEXT NULL,
    `adminNotes` TEXT NULL,
    `cancellationReason` TEXT NULL,
    `rating` INTEGER NULL,
    `review` TEXT NULL,
    `cancelledAt` DATETIME(3) NULL,
    `cancelledBy` VARCHAR(191) NULL,
    `completedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `car_bookings_bookingNumber_key`(`bookingNumber`),
    INDEX `car_bookings_customerId_idx`(`customerId`),
    INDEX `car_bookings_locationId_idx`(`locationId`),
    INDEX `car_bookings_assignedVendorId_idx`(`assignedVendorId`),
    INDEX `car_bookings_acceptedVendorId_idx`(`acceptedVendorId`),
    INDEX `car_bookings_status_idx`(`status`),
    INDEX `car_bookings_bookingNumber_idx`(`bookingNumber`),
    INDEX `car_bookings_pickupDate_idx`(`pickupDate`),
    INDEX `car_bookings_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `chauffeur_bookings` (
    `id` VARCHAR(191) NOT NULL,
    `bookingNumber` VARCHAR(191) NOT NULL,
    `customerId` VARCHAR(191) NULL,
    `customerName` VARCHAR(191) NOT NULL,
    `customerEmail` VARCHAR(191) NOT NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `locationId` VARCHAR(191) NOT NULL,
    `locationName` VARCHAR(191) NOT NULL,
    `tripType` ENUM('LOCAL', 'OUTSTATION_ONEWAY', 'OUTSTATION_ROUNDTRIP', 'AIRPORT_PICKUP', 'AIRPORT_DROP') NOT NULL DEFAULT 'LOCAL',
    `localPackageId` VARCHAR(191) NULL,
    `localPackageHours` INTEGER NULL,
    `localPackageKm` INTEGER NULL,
    `pickupCity` VARCHAR(191) NOT NULL,
    `dropCity` VARCHAR(191) NULL,
    `pickupAddress` TEXT NULL,
    `dropAddress` TEXT NULL,
    `estimatedDistance` INTEGER NULL,
    `airportName` VARCHAR(191) NULL,
    `flightNumber` VARCHAR(191) NULL,
    `terminalNumber` VARCHAR(191) NULL,
    `carCategory` VARCHAR(191) NOT NULL,
    `carCategoryName` VARCHAR(191) NOT NULL,
    `pickupDate` DATETIME(3) NOT NULL,
    `pickupTime` VARCHAR(191) NOT NULL,
    `returnDate` DATETIME(3) NULL,
    `returnTime` VARCHAR(191) NULL,
    `totalDays` INTEGER NOT NULL DEFAULT 1,
    `totalHours` INTEGER NULL,
    `assignedVendorId` VARCHAR(191) NULL,
    `acceptedVendorId` VARCHAR(191) NULL,
    `driverName` VARCHAR(191) NULL,
    `driverPhone` VARCHAR(191) NULL,
    `driverPhoto` VARCHAR(191) NULL,
    `vehicleNumber` VARCHAR(191) NULL,
    `vehicleModel` VARCHAR(191) NULL,
    `rejectedByVendors` JSON NULL,
    `responseDeadline` DATETIME(3) NULL,
    `broadcastedAt` DATETIME(3) NULL,
    `acceptedAt` DATETIME(3) NULL,
    `driverAssignedAt` DATETIME(3) NULL,
    `tripStartedAt` DATETIME(3) NULL,
    `tripEndedAt` DATETIME(3) NULL,
    `status` ENUM('PENDING_PAYMENT', 'PENDING_VENDOR', 'BROADCASTED', 'ACCEPTED', 'DRIVER_ASSIGNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'EXPIRED', 'REFUNDED') NOT NULL DEFAULT 'PENDING_PAYMENT',
    `baseFare` DOUBLE NOT NULL,
    `perKmRate` DOUBLE NOT NULL,
    `chargeableKm` INTEGER NULL,
    `kmCharges` DOUBLE NOT NULL DEFAULT 0,
    `driverBatta` DOUBLE NOT NULL DEFAULT 0,
    `nightCharges` DOUBLE NOT NULL DEFAULT 0,
    `waitingCharges` DOUBLE NOT NULL DEFAULT 0,
    `extraHourCharges` DOUBLE NOT NULL DEFAULT 0,
    `extraKmCharges` DOUBLE NOT NULL DEFAULT 0,
    `tollCharges` DOUBLE NOT NULL DEFAULT 0,
    `statePermitCharges` DOUBLE NOT NULL DEFAULT 0,
    `gstAmount` DOUBLE NOT NULL,
    `platformFee` DOUBLE NOT NULL DEFAULT 99,
    `grandTotal` DOUBLE NOT NULL,
    `actualKmTravelled` INTEGER NULL,
    `actualHours` INTEGER NULL,
    `actualTollCharges` DOUBLE NULL,
    `actualParkingCharges` DOUBLE NULL,
    `paymentStatus` ENUM('PENDING', 'PARTIAL', 'PAID', 'REFUNDED', 'FAILED') NOT NULL DEFAULT 'PENDING',
    `paidAmount` DOUBLE NOT NULL DEFAULT 0,
    `paymentMethod` VARCHAR(191) NULL,
    `transactionId` VARCHAR(191) NULL,
    `partialPayment` DOUBLE NULL,
    `remainingPayment` DOUBLE NULL,
    `tripStartOtp` VARCHAR(191) NULL,
    `tripEndOtp` VARCHAR(191) NULL,
    `customerNotes` TEXT NULL,
    `vendorNotes` TEXT NULL,
    `adminNotes` TEXT NULL,
    `cancellationReason` TEXT NULL,
    `rating` INTEGER NULL,
    `review` TEXT NULL,
    `driverRating` INTEGER NULL,
    `driverReview` TEXT NULL,
    `cancelledAt` DATETIME(3) NULL,
    `cancelledBy` VARCHAR(191) NULL,
    `refundAmount` DOUBLE NULL,
    `refundTransactionId` VARCHAR(191) NULL,
    `completedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `chauffeur_bookings_bookingNumber_key`(`bookingNumber`),
    INDEX `chauffeur_bookings_customerId_idx`(`customerId`),
    INDEX `chauffeur_bookings_locationId_idx`(`locationId`),
    INDEX `chauffeur_bookings_assignedVendorId_idx`(`assignedVendorId`),
    INDEX `chauffeur_bookings_acceptedVendorId_idx`(`acceptedVendorId`),
    INDEX `chauffeur_bookings_status_idx`(`status`),
    INDEX `chauffeur_bookings_tripType_idx`(`tripType`),
    INDEX `chauffeur_bookings_bookingNumber_idx`(`bookingNumber`),
    INDEX `chauffeur_bookings_pickupDate_idx`(`pickupDate`),
    INDEX `chauffeur_bookings_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `vendor_bus_templates` (
    `id` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `category` VARCHAR(191) NOT NULL,
    `description` TEXT NULL,
    `vehicleTypes` JSON NULL,
    `inclusions` JSON NOT NULL,
    `exclusions` JSON NOT NULL,
    `termsConditions` JSON NOT NULL,
    `baseRateHint` DOUBLE NULL,
    `perKmRateHint` DOUBLE NULL,
    `perDayRateHint` DOUBLE NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `isDefault` BOOLEAN NOT NULL DEFAULT false,
    `usageCount` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `vendor_bus_templates_vendorId_idx`(`vendorId`),
    INDEX `vendor_bus_templates_category_idx`(`category`),
    INDEX `vendor_bus_templates_isActive_idx`(`isActive`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bus_quote_requests` (
    `id` VARCHAR(191) NOT NULL,
    `requestNumber` VARCHAR(191) NOT NULL,
    `customerId` VARCHAR(191) NULL,
    `customerName` VARCHAR(191) NOT NULL,
    `customerEmail` VARCHAR(191) NOT NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `tripType` VARCHAR(191) NOT NULL,
    `vehicleCategory` VARCHAR(191) NOT NULL,
    `vehicleCategoryName` VARCHAR(191) NOT NULL,
    `passengers` INTEGER NOT NULL,
    `pickupCity` VARCHAR(191) NOT NULL,
    `pickupAddress` TEXT NULL,
    `dropCity` VARCHAR(191) NULL,
    `dropAddress` TEXT NULL,
    `routeDetails` TEXT NULL,
    `stops` JSON NULL,
    `pickupDate` DATETIME(3) NOT NULL,
    `pickupTime` VARCHAR(191) NOT NULL,
    `returnDate` DATETIME(3) NULL,
    `returnTime` VARCHAR(191) NULL,
    `tripDays` INTEGER NOT NULL DEFAULT 1,
    `requirements` TEXT NULL,
    `needAC` BOOLEAN NOT NULL DEFAULT true,
    `needLuxury` BOOLEAN NOT NULL DEFAULT false,
    `needSleeper` BOOLEAN NOT NULL DEFAULT false,
    `budgetMin` DOUBLE NULL,
    `budgetMax` DOUBLE NULL,
    `locationId` VARCHAR(191) NULL,
    `status` ENUM('PENDING', 'QUOTES_RECEIVED', 'QUOTE_ACCEPTED', 'BOOKING_CONFIRMED', 'CANCELLED', 'EXPIRED') NOT NULL DEFAULT 'PENDING',
    `expiresAt` DATETIME(3) NOT NULL,
    `quotesOpenTill` DATETIME(3) NULL,
    `totalQuotesReceived` INTEGER NOT NULL DEFAULT 0,
    `quotesViewed` INTEGER NOT NULL DEFAULT 0,
    `acceptedQuoteId` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `bus_quote_requests_requestNumber_key`(`requestNumber`),
    INDEX `bus_quote_requests_customerId_idx`(`customerId`),
    INDEX `bus_quote_requests_locationId_idx`(`locationId`),
    INDEX `bus_quote_requests_status_idx`(`status`),
    INDEX `bus_quote_requests_tripType_idx`(`tripType`),
    INDEX `bus_quote_requests_vehicleCategory_idx`(`vehicleCategory`),
    INDEX `bus_quote_requests_pickupDate_idx`(`pickupDate`),
    INDEX `bus_quote_requests_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bus_quotes` (
    `id` VARCHAR(191) NOT NULL,
    `quoteNumber` VARCHAR(191) NOT NULL,
    `requestId` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `templateId` VARCHAR(191) NULL,
    `vehicleCategory` VARCHAR(191) NOT NULL,
    `vehicleName` VARCHAR(191) NOT NULL,
    `vehicleNumber` VARCHAR(191) NULL,
    `vehicleModel` VARCHAR(191) NULL,
    `vehicleYear` INTEGER NULL,
    `seats` INTEGER NOT NULL,
    `vehicleFeatures` JSON NULL,
    `vehicleImages` JSON NULL,
    `driverName` VARCHAR(191) NULL,
    `driverPhone` VARCHAR(191) NULL,
    `driverExperience` INTEGER NULL,
    `baseAmount` DOUBLE NOT NULL,
    `perKmRate` DOUBLE NULL,
    `perDayRate` DOUBLE NULL,
    `includedKm` INTEGER NULL,
    `includedHours` INTEGER NULL,
    `driverAllowance` DOUBLE NOT NULL DEFAULT 0,
    `nightHaltCharges` DOUBLE NOT NULL DEFAULT 0,
    `tollEstimate` DOUBLE NOT NULL DEFAULT 0,
    `permitCharges` DOUBLE NOT NULL DEFAULT 0,
    `parkingEstimate` DOUBLE NOT NULL DEFAULT 0,
    `gstAmount` DOUBLE NOT NULL DEFAULT 0,
    `totalAmount` DOUBLE NOT NULL,
    `extraKmRate` DOUBLE NULL,
    `extraHourRate` DOUBLE NULL,
    `inclusions` JSON NOT NULL,
    `exclusions` JSON NOT NULL,
    `termsConditions` JSON NOT NULL,
    `validTill` DATETIME(3) NOT NULL,
    `status` ENUM('DRAFT', 'SENT', 'VIEWED', 'ACCEPTED', 'REJECTED', 'EXPIRED', 'WITHDRAWN') NOT NULL DEFAULT 'DRAFT',
    `viewedAt` DATETIME(3) NULL,
    `viewCount` INTEGER NOT NULL DEFAULT 0,
    `vendorMessage` TEXT NULL,
    `customerResponse` TEXT NULL,
    `isNegotiable` BOOLEAN NOT NULL DEFAULT true,
    `negotiatedAmount` DOUBLE NULL,
    `negotiationNotes` JSON NULL,
    `sentAt` DATETIME(3) NULL,
    `respondedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `bus_quotes_quoteNumber_key`(`quoteNumber`),
    INDEX `bus_quotes_requestId_idx`(`requestId`),
    INDEX `bus_quotes_vendorId_idx`(`vendorId`),
    INDEX `bus_quotes_templateId_idx`(`templateId`),
    INDEX `bus_quotes_status_idx`(`status`),
    INDEX `bus_quotes_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `bus_bookings` (
    `id` VARCHAR(191) NOT NULL,
    `bookingNumber` VARCHAR(191) NOT NULL,
    `quoteRequestId` VARCHAR(191) NOT NULL,
    `acceptedQuoteId` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `customerId` VARCHAR(191) NULL,
    `customerName` VARCHAR(191) NOT NULL,
    `customerEmail` VARCHAR(191) NOT NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `tripType` VARCHAR(191) NOT NULL,
    `vehicleCategory` VARCHAR(191) NOT NULL,
    `vehicleName` VARCHAR(191) NOT NULL,
    `passengers` INTEGER NOT NULL,
    `pickupCity` VARCHAR(191) NOT NULL,
    `pickupAddress` TEXT NULL,
    `dropCity` VARCHAR(191) NULL,
    `dropAddress` TEXT NULL,
    `routeDetails` TEXT NULL,
    `pickupDate` DATETIME(3) NOT NULL,
    `pickupTime` VARCHAR(191) NOT NULL,
    `returnDate` DATETIME(3) NULL,
    `returnTime` VARCHAR(191) NULL,
    `tripDays` INTEGER NOT NULL DEFAULT 1,
    `assignedVehicleId` VARCHAR(191) NULL,
    `vehicleNumber` VARCHAR(191) NULL,
    `vehicleModel` VARCHAR(191) NULL,
    `driverName` VARCHAR(191) NULL,
    `driverPhone` VARCHAR(191) NULL,
    `driverPhoto` VARCHAR(191) NULL,
    `baseAmount` DOUBLE NOT NULL,
    `additionalCharges` DOUBLE NOT NULL DEFAULT 0,
    `gstAmount` DOUBLE NOT NULL DEFAULT 0,
    `totalAmount` DOUBLE NOT NULL,
    `advanceAmount` DOUBLE NOT NULL DEFAULT 0,
    `advancePaid` DOUBLE NOT NULL DEFAULT 0,
    `advancePaidAt` DATETIME(3) NULL,
    `balanceAmount` DOUBLE NOT NULL DEFAULT 0,
    `balancePaid` DOUBLE NOT NULL DEFAULT 0,
    `balancePaidAt` DATETIME(3) NULL,
    `paymentStatus` ENUM('PENDING', 'PARTIAL', 'PAID', 'REFUNDED', 'FAILED') NOT NULL DEFAULT 'PENDING',
    `paymentMethod` VARCHAR(191) NULL,
    `transactionIds` JSON NULL,
    `status` ENUM('PENDING_PAYMENT', 'ADVANCE_PAID', 'CONFIRMED', 'VEHICLE_ASSIGNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'PENDING_PAYMENT',
    `tripStartOtp` VARCHAR(191) NULL,
    `tripEndOtp` VARCHAR(191) NULL,
    `tripStartedAt` DATETIME(3) NULL,
    `tripEndedAt` DATETIME(3) NULL,
    `actualKmTravelled` INTEGER NULL,
    `actualDays` INTEGER NULL,
    `extraKmCharges` DOUBLE NOT NULL DEFAULT 0,
    `extraDayCharges` DOUBLE NOT NULL DEFAULT 0,
    `tollCharges` DOUBLE NOT NULL DEFAULT 0,
    `parkingCharges` DOUBLE NOT NULL DEFAULT 0,
    `otherCharges` DOUBLE NOT NULL DEFAULT 0,
    `finalAmount` DOUBLE NULL,
    `customerNotes` TEXT NULL,
    `vendorNotes` TEXT NULL,
    `adminNotes` TEXT NULL,
    `cancelledAt` DATETIME(3) NULL,
    `cancelledBy` VARCHAR(191) NULL,
    `cancellationReason` TEXT NULL,
    `refundAmount` DOUBLE NULL,
    `rating` INTEGER NULL,
    `review` TEXT NULL,
    `driverRating` INTEGER NULL,
    `vehicleRating` INTEGER NULL,
    `confirmedAt` DATETIME(3) NULL,
    `completedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `bus_bookings_bookingNumber_key`(`bookingNumber`),
    UNIQUE INDEX `bus_bookings_quoteRequestId_key`(`quoteRequestId`),
    UNIQUE INDEX `bus_bookings_acceptedQuoteId_key`(`acceptedQuoteId`),
    INDEX `bus_bookings_vendorId_idx`(`vendorId`),
    INDEX `bus_bookings_customerId_idx`(`customerId`),
    INDEX `bus_bookings_status_idx`(`status`),
    INDEX `bus_bookings_pickupDate_idx`(`pickupDate`),
    INDEX `bus_bookings_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `truck_quote_requests` (
    `id` VARCHAR(191) NOT NULL,
    `requestNumber` VARCHAR(191) NOT NULL,
    `customerId` VARCHAR(191) NULL,
    `customerName` VARCHAR(191) NOT NULL,
    `customerEmail` VARCHAR(191) NOT NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `serviceType` VARCHAR(191) NOT NULL,
    `vehicleCategory` VARCHAR(191) NOT NULL,
    `vehicleCategoryName` VARCHAR(191) NOT NULL,
    `goodsType` VARCHAR(191) NOT NULL,
    `goodsDescription` TEXT NULL,
    `estimatedWeight` DOUBLE NULL,
    `estimatedVolume` VARCHAR(191) NULL,
    `requiresLabour` BOOLEAN NOT NULL DEFAULT false,
    `labourCount` INTEGER NULL,
    `pickupCity` VARCHAR(191) NOT NULL,
    `pickupAddress` TEXT NULL,
    `pickupFloor` INTEGER NULL,
    `hasPickupLift` BOOLEAN NOT NULL DEFAULT false,
    `dropCity` VARCHAR(191) NOT NULL,
    `dropAddress` TEXT NULL,
    `dropFloor` INTEGER NULL,
    `hasDropLift` BOOLEAN NOT NULL DEFAULT false,
    `estimatedDistance` DOUBLE NULL,
    `pickupDate` DATETIME(3) NOT NULL,
    `pickupTime` VARCHAR(191) NOT NULL,
    `isFlexibleDate` BOOLEAN NOT NULL DEFAULT false,
    `requirements` TEXT NULL,
    `needInsurance` BOOLEAN NOT NULL DEFAULT false,
    `needPackaging` BOOLEAN NOT NULL DEFAULT false,
    `budgetMin` DOUBLE NULL,
    `budgetMax` DOUBLE NULL,
    `locationId` VARCHAR(191) NULL,
    `status` ENUM('PENDING', 'QUOTES_RECEIVED', 'QUOTE_ACCEPTED', 'BOOKING_CONFIRMED', 'CANCELLED', 'EXPIRED') NOT NULL DEFAULT 'PENDING',
    `expiresAt` DATETIME(3) NOT NULL,
    `quotesOpenTill` DATETIME(3) NULL,
    `totalQuotesReceived` INTEGER NOT NULL DEFAULT 0,
    `quotesViewed` INTEGER NOT NULL DEFAULT 0,
    `acceptedQuoteId` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `truck_quote_requests_requestNumber_key`(`requestNumber`),
    INDEX `truck_quote_requests_customerId_idx`(`customerId`),
    INDEX `truck_quote_requests_locationId_idx`(`locationId`),
    INDEX `truck_quote_requests_status_idx`(`status`),
    INDEX `truck_quote_requests_pickupDate_idx`(`pickupDate`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `truck_quotes` (
    `id` VARCHAR(191) NOT NULL,
    `quoteNumber` VARCHAR(191) NOT NULL,
    `requestId` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `vehicleCategory` VARCHAR(191) NOT NULL,
    `vehicleName` VARCHAR(191) NOT NULL,
    `vehicleNumber` VARCHAR(191) NULL,
    `vehicleCapacity` VARCHAR(191) NULL,
    `driverName` VARCHAR(191) NULL,
    `driverPhone` VARCHAR(191) NULL,
    `labourIncluded` BOOLEAN NOT NULL DEFAULT false,
    `labourCount` INTEGER NULL,
    `labourCharges` DOUBLE NOT NULL DEFAULT 0,
    `baseAmount` DOUBLE NOT NULL,
    `perKmRate` DOUBLE NULL,
    `loadingCharges` DOUBLE NOT NULL DEFAULT 0,
    `unloadingCharges` DOUBLE NOT NULL DEFAULT 0,
    `packagingCharges` DOUBLE NOT NULL DEFAULT 0,
    `insuranceCharges` DOUBLE NOT NULL DEFAULT 0,
    `tollEstimate` DOUBLE NOT NULL DEFAULT 0,
    `gstAmount` DOUBLE NOT NULL DEFAULT 0,
    `totalAmount` DOUBLE NOT NULL,
    `inclusions` JSON NOT NULL,
    `exclusions` JSON NOT NULL,
    `termsConditions` JSON NOT NULL,
    `validTill` DATETIME(3) NOT NULL,
    `status` ENUM('DRAFT', 'SENT', 'VIEWED', 'ACCEPTED', 'REJECTED', 'EXPIRED', 'WITHDRAWN') NOT NULL DEFAULT 'DRAFT',
    `viewedAt` DATETIME(3) NULL,
    `viewCount` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `truck_quotes_quoteNumber_key`(`quoteNumber`),
    INDEX `truck_quotes_requestId_idx`(`requestId`),
    INDEX `truck_quotes_vendorId_idx`(`vendorId`),
    INDEX `truck_quotes_status_idx`(`status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `truck_bookings` (
    `id` VARCHAR(191) NOT NULL,
    `bookingNumber` VARCHAR(191) NOT NULL,
    `quoteRequestId` VARCHAR(191) NOT NULL,
    `acceptedQuoteId` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `customerId` VARCHAR(191) NULL,
    `customerName` VARCHAR(191) NOT NULL,
    `customerEmail` VARCHAR(191) NOT NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `serviceType` VARCHAR(191) NOT NULL,
    `vehicleCategory` VARCHAR(191) NOT NULL,
    `vehicleName` VARCHAR(191) NOT NULL,
    `goodsType` VARCHAR(191) NOT NULL,
    `goodsDescription` TEXT NULL,
    `pickupCity` VARCHAR(191) NOT NULL,
    `pickupAddress` TEXT NULL,
    `pickupFloor` INTEGER NULL,
    `dropCity` VARCHAR(191) NOT NULL,
    `dropAddress` TEXT NULL,
    `dropFloor` INTEGER NULL,
    `estimatedDistance` DOUBLE NULL,
    `pickupDate` DATETIME(3) NOT NULL,
    `pickupTime` VARCHAR(191) NOT NULL,
    `vehicleNumber` VARCHAR(191) NULL,
    `driverName` VARCHAR(191) NULL,
    `driverPhone` VARCHAR(191) NULL,
    `labourCount` INTEGER NULL,
    `labourNames` JSON NULL,
    `baseAmount` DOUBLE NOT NULL,
    `labourCharges` DOUBLE NOT NULL DEFAULT 0,
    `loadingCharges` DOUBLE NOT NULL DEFAULT 0,
    `unloadingCharges` DOUBLE NOT NULL DEFAULT 0,
    `packagingCharges` DOUBLE NOT NULL DEFAULT 0,
    `insuranceCharges` DOUBLE NOT NULL DEFAULT 0,
    `tollCharges` DOUBLE NOT NULL DEFAULT 0,
    `gstAmount` DOUBLE NOT NULL DEFAULT 0,
    `totalAmount` DOUBLE NOT NULL,
    `advanceAmount` DOUBLE NOT NULL DEFAULT 0,
    `advancePaid` DOUBLE NOT NULL DEFAULT 0,
    `advancePaidAt` DATETIME(3) NULL,
    `balanceAmount` DOUBLE NOT NULL DEFAULT 0,
    `balancePaid` DOUBLE NOT NULL DEFAULT 0,
    `balancePaidAt` DATETIME(3) NULL,
    `paymentStatus` ENUM('PENDING', 'PARTIAL', 'PAID', 'REFUNDED', 'FAILED') NOT NULL DEFAULT 'PENDING',
    `status` ENUM('PENDING_PAYMENT', 'ADVANCE_PAID', 'CONFIRMED', 'VEHICLE_ASSIGNED', 'LOADING', 'IN_TRANSIT', 'UNLOADING', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'PENDING_PAYMENT',
    `loadingOtp` VARCHAR(191) NULL,
    `deliveryOtp` VARCHAR(191) NULL,
    `loadingStartedAt` DATETIME(3) NULL,
    `loadingEndedAt` DATETIME(3) NULL,
    `transitStartedAt` DATETIME(3) NULL,
    `transitEndedAt` DATETIME(3) NULL,
    `unloadingStartedAt` DATETIME(3) NULL,
    `completedAt` DATETIME(3) NULL,
    `actualDistance` DOUBLE NULL,
    `extraCharges` DOUBLE NOT NULL DEFAULT 0,
    `extraChargesReason` VARCHAR(191) NULL,
    `finalAmount` DOUBLE NULL,
    `customerNotes` TEXT NULL,
    `vendorNotes` TEXT NULL,
    `cancelledAt` DATETIME(3) NULL,
    `cancelledBy` VARCHAR(191) NULL,
    `cancellationReason` TEXT NULL,
    `refundAmount` DOUBLE NULL,
    `rating` INTEGER NULL,
    `review` TEXT NULL,
    `driverRating` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `truck_bookings_bookingNumber_key`(`bookingNumber`),
    UNIQUE INDEX `truck_bookings_quoteRequestId_key`(`quoteRequestId`),
    UNIQUE INDEX `truck_bookings_acceptedQuoteId_key`(`acceptedQuoteId`),
    INDEX `truck_bookings_vendorId_idx`(`vendorId`),
    INDEX `truck_bookings_customerId_idx`(`customerId`),
    INDEX `truck_bookings_status_idx`(`status`),
    INDEX `truck_bookings_pickupDate_idx`(`pickupDate`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `packers_quote_requests` (
    `id` VARCHAR(191) NOT NULL,
    `requestNumber` VARCHAR(191) NOT NULL,
    `customerId` VARCHAR(191) NULL,
    `customerName` VARCHAR(191) NOT NULL,
    `customerEmail` VARCHAR(191) NOT NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `serviceType` VARCHAR(191) NOT NULL,
    `shiftingType` VARCHAR(191) NOT NULL,
    `propertySize` VARCHAR(191) NULL,
    `inventoryList` JSON NULL,
    `hasHeavyItems` BOOLEAN NOT NULL DEFAULT false,
    `heavyItemsDesc` TEXT NULL,
    `hasFragileItems` BOOLEAN NOT NULL DEFAULT false,
    `fragileItemsDesc` TEXT NULL,
    `hasVehicle` BOOLEAN NOT NULL DEFAULT false,
    `vehicleDetails` VARCHAR(191) NULL,
    `pickupCity` VARCHAR(191) NOT NULL,
    `pickupAddress` TEXT NOT NULL,
    `pickupFloor` INTEGER NULL,
    `hasPickupLift` BOOLEAN NOT NULL DEFAULT false,
    `pickupParkingDist` VARCHAR(191) NULL,
    `dropCity` VARCHAR(191) NOT NULL,
    `dropAddress` TEXT NOT NULL,
    `dropFloor` INTEGER NULL,
    `hasDropLift` BOOLEAN NOT NULL DEFAULT false,
    `dropParkingDist` VARCHAR(191) NULL,
    `preferredDate` DATETIME(3) NOT NULL,
    `isFlexibleDate` BOOLEAN NOT NULL DEFAULT false,
    `flexibleDateRange` VARCHAR(191) NULL,
    `needPacking` BOOLEAN NOT NULL DEFAULT true,
    `needUnpacking` BOOLEAN NOT NULL DEFAULT false,
    `needStorage` BOOLEAN NOT NULL DEFAULT false,
    `storageDays` INTEGER NULL,
    `needInsurance` BOOLEAN NOT NULL DEFAULT false,
    `insuranceValue` DOUBLE NULL,
    `requirements` TEXT NULL,
    `budgetMin` DOUBLE NULL,
    `budgetMax` DOUBLE NULL,
    `locationId` VARCHAR(191) NULL,
    `status` ENUM('PENDING', 'QUOTES_RECEIVED', 'QUOTE_ACCEPTED', 'BOOKING_CONFIRMED', 'CANCELLED', 'EXPIRED') NOT NULL DEFAULT 'PENDING',
    `expiresAt` DATETIME(3) NOT NULL,
    `quotesOpenTill` DATETIME(3) NULL,
    `totalQuotesReceived` INTEGER NOT NULL DEFAULT 0,
    `quotesViewed` INTEGER NOT NULL DEFAULT 0,
    `acceptedQuoteId` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `packers_quote_requests_requestNumber_key`(`requestNumber`),
    INDEX `packers_quote_requests_customerId_idx`(`customerId`),
    INDEX `packers_quote_requests_locationId_idx`(`locationId`),
    INDEX `packers_quote_requests_status_idx`(`status`),
    INDEX `packers_quote_requests_preferredDate_idx`(`preferredDate`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `packers_quotes` (
    `id` VARCHAR(191) NOT NULL,
    `quoteNumber` VARCHAR(191) NOT NULL,
    `requestId` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `vehicleType` VARCHAR(191) NOT NULL,
    `teamSize` INTEGER NOT NULL,
    `estimatedDuration` VARCHAR(191) NOT NULL,
    `packingCharges` DOUBLE NOT NULL DEFAULT 0,
    `loadingCharges` DOUBLE NOT NULL DEFAULT 0,
    `transportCharges` DOUBLE NOT NULL,
    `unloadingCharges` DOUBLE NOT NULL DEFAULT 0,
    `unpackingCharges` DOUBLE NOT NULL DEFAULT 0,
    `storageCharges` DOUBLE NOT NULL DEFAULT 0,
    `insuranceCharges` DOUBLE NOT NULL DEFAULT 0,
    `gstAmount` DOUBLE NOT NULL DEFAULT 0,
    `totalAmount` DOUBLE NOT NULL,
    `packingMaterials` JSON NULL,
    `materialCharges` DOUBLE NOT NULL DEFAULT 0,
    `inclusions` JSON NOT NULL,
    `exclusions` JSON NOT NULL,
    `termsConditions` JSON NOT NULL,
    `validTill` DATETIME(3) NOT NULL,
    `status` ENUM('DRAFT', 'SENT', 'VIEWED', 'ACCEPTED', 'REJECTED', 'EXPIRED', 'WITHDRAWN') NOT NULL DEFAULT 'DRAFT',
    `viewedAt` DATETIME(3) NULL,
    `viewCount` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `packers_quotes_quoteNumber_key`(`quoteNumber`),
    INDEX `packers_quotes_requestId_idx`(`requestId`),
    INDEX `packers_quotes_vendorId_idx`(`vendorId`),
    INDEX `packers_quotes_status_idx`(`status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `packers_bookings` (
    `id` VARCHAR(191) NOT NULL,
    `bookingNumber` VARCHAR(191) NOT NULL,
    `quoteRequestId` VARCHAR(191) NOT NULL,
    `acceptedQuoteId` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `customerId` VARCHAR(191) NULL,
    `customerName` VARCHAR(191) NOT NULL,
    `customerEmail` VARCHAR(191) NOT NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `serviceType` VARCHAR(191) NOT NULL,
    `shiftingType` VARCHAR(191) NOT NULL,
    `pickupCity` VARCHAR(191) NOT NULL,
    `pickupAddress` TEXT NOT NULL,
    `pickupFloor` INTEGER NULL,
    `dropCity` VARCHAR(191) NOT NULL,
    `dropAddress` TEXT NOT NULL,
    `dropFloor` INTEGER NULL,
    `scheduledDate` DATETIME(3) NOT NULL,
    `scheduledTime` VARCHAR(191) NULL,
    `teamLeaderName` VARCHAR(191) NULL,
    `teamLeaderPhone` VARCHAR(191) NULL,
    `teamSize` INTEGER NULL,
    `vehicleNumbers` JSON NULL,
    `packingCharges` DOUBLE NOT NULL DEFAULT 0,
    `loadingCharges` DOUBLE NOT NULL DEFAULT 0,
    `transportCharges` DOUBLE NOT NULL,
    `unloadingCharges` DOUBLE NOT NULL DEFAULT 0,
    `unpackingCharges` DOUBLE NOT NULL DEFAULT 0,
    `storageCharges` DOUBLE NOT NULL DEFAULT 0,
    `insuranceCharges` DOUBLE NOT NULL DEFAULT 0,
    `materialCharges` DOUBLE NOT NULL DEFAULT 0,
    `gstAmount` DOUBLE NOT NULL DEFAULT 0,
    `totalAmount` DOUBLE NOT NULL,
    `advanceAmount` DOUBLE NOT NULL DEFAULT 0,
    `advancePaid` DOUBLE NOT NULL DEFAULT 0,
    `advancePaidAt` DATETIME(3) NULL,
    `balanceAmount` DOUBLE NOT NULL DEFAULT 0,
    `balancePaid` DOUBLE NOT NULL DEFAULT 0,
    `balancePaidAt` DATETIME(3) NULL,
    `paymentStatus` ENUM('PENDING', 'PARTIAL', 'PAID', 'REFUNDED', 'FAILED') NOT NULL DEFAULT 'PENDING',
    `status` ENUM('PENDING_PAYMENT', 'ADVANCE_PAID', 'CONFIRMED', 'TEAM_ASSIGNED', 'PACKING', 'LOADING', 'IN_TRANSIT', 'UNLOADING', 'UNPACKING', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'PENDING_PAYMENT',
    `packingOtp` VARCHAR(191) NULL,
    `loadingOtp` VARCHAR(191) NULL,
    `deliveryOtp` VARCHAR(191) NULL,
    `packingStartedAt` DATETIME(3) NULL,
    `packingEndedAt` DATETIME(3) NULL,
    `loadingStartedAt` DATETIME(3) NULL,
    `loadingEndedAt` DATETIME(3) NULL,
    `transitStartedAt` DATETIME(3) NULL,
    `transitEndedAt` DATETIME(3) NULL,
    `unloadingStartedAt` DATETIME(3) NULL,
    `unloadingEndedAt` DATETIME(3) NULL,
    `unpackingStartedAt` DATETIME(3) NULL,
    `completedAt` DATETIME(3) NULL,
    `itemsPacked` INTEGER NULL,
    `itemsDelivered` INTEGER NULL,
    `damagedItems` JSON NULL,
    `extraCharges` DOUBLE NOT NULL DEFAULT 0,
    `extraChargesReason` VARCHAR(191) NULL,
    `finalAmount` DOUBLE NULL,
    `customerNotes` TEXT NULL,
    `vendorNotes` TEXT NULL,
    `cancelledAt` DATETIME(3) NULL,
    `cancelledBy` VARCHAR(191) NULL,
    `cancellationReason` TEXT NULL,
    `refundAmount` DOUBLE NULL,
    `rating` INTEGER NULL,
    `review` TEXT NULL,
    `teamRating` INTEGER NULL,
    `packingRating` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `packers_bookings_bookingNumber_key`(`bookingNumber`),
    UNIQUE INDEX `packers_bookings_quoteRequestId_key`(`quoteRequestId`),
    UNIQUE INDEX `packers_bookings_acceptedQuoteId_key`(`acceptedQuoteId`),
    INDEX `packers_bookings_vendorId_idx`(`vendorId`),
    INDEX `packers_bookings_customerId_idx`(`customerId`),
    INDEX `packers_bookings_status_idx`(`status`),
    INDEX `packers_bookings_scheduledDate_idx`(`scheduledDate`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `equipment_quote_requests` (
    `id` VARCHAR(191) NOT NULL,
    `requestNumber` VARCHAR(191) NOT NULL,
    `customerId` VARCHAR(191) NULL,
    `customerName` VARCHAR(191) NOT NULL,
    `customerEmail` VARCHAR(191) NOT NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `companyName` VARCHAR(191) NULL,
    `equipmentCategory` VARCHAR(191) NOT NULL,
    `equipmentType` VARCHAR(191) NOT NULL,
    `equipmentName` VARCHAR(191) NULL,
    `quantity` INTEGER NOT NULL DEFAULT 1,
    `rentalDuration` VARCHAR(191) NOT NULL,
    `rentalDays` INTEGER NOT NULL,
    `startDate` DATETIME(3) NOT NULL,
    `endDate` DATETIME(3) NOT NULL,
    `deliveryCity` VARCHAR(191) NOT NULL,
    `deliveryAddress` TEXT NOT NULL,
    `siteType` VARCHAR(191) NULL,
    `needOperator` BOOLEAN NOT NULL DEFAULT false,
    `needDelivery` BOOLEAN NOT NULL DEFAULT true,
    `needInstallation` BOOLEAN NOT NULL DEFAULT false,
    `requirements` TEXT NULL,
    `budgetMin` DOUBLE NULL,
    `budgetMax` DOUBLE NULL,
    `locationId` VARCHAR(191) NULL,
    `status` ENUM('PENDING', 'QUOTES_RECEIVED', 'QUOTE_ACCEPTED', 'BOOKING_CONFIRMED', 'CANCELLED', 'EXPIRED') NOT NULL DEFAULT 'PENDING',
    `expiresAt` DATETIME(3) NOT NULL,
    `quotesOpenTill` DATETIME(3) NULL,
    `totalQuotesReceived` INTEGER NOT NULL DEFAULT 0,
    `quotesViewed` INTEGER NOT NULL DEFAULT 0,
    `acceptedQuoteId` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `equipment_quote_requests_requestNumber_key`(`requestNumber`),
    INDEX `equipment_quote_requests_customerId_idx`(`customerId`),
    INDEX `equipment_quote_requests_locationId_idx`(`locationId`),
    INDEX `equipment_quote_requests_status_idx`(`status`),
    INDEX `equipment_quote_requests_startDate_idx`(`startDate`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `equipment_quotes` (
    `id` VARCHAR(191) NOT NULL,
    `quoteNumber` VARCHAR(191) NOT NULL,
    `requestId` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `equipmentName` VARCHAR(191) NOT NULL,
    `equipmentModel` VARCHAR(191) NULL,
    `equipmentYear` INTEGER NULL,
    `equipmentCondition` VARCHAR(191) NULL,
    `equipmentImages` JSON NULL,
    `specifications` JSON NULL,
    `dailyRate` DOUBLE NULL,
    `weeklyRate` DOUBLE NULL,
    `monthlyRate` DOUBLE NULL,
    `baseAmount` DOUBLE NOT NULL,
    `operatorCharges` DOUBLE NOT NULL DEFAULT 0,
    `deliveryCharges` DOUBLE NOT NULL DEFAULT 0,
    `pickupCharges` DOUBLE NOT NULL DEFAULT 0,
    `installationCharges` DOUBLE NOT NULL DEFAULT 0,
    `securityDeposit` DOUBLE NOT NULL DEFAULT 0,
    `gstAmount` DOUBLE NOT NULL DEFAULT 0,
    `totalAmount` DOUBLE NOT NULL,
    `inclusions` JSON NOT NULL,
    `exclusions` JSON NOT NULL,
    `termsConditions` JSON NOT NULL,
    `validTill` DATETIME(3) NOT NULL,
    `status` ENUM('DRAFT', 'SENT', 'VIEWED', 'ACCEPTED', 'REJECTED', 'EXPIRED', 'WITHDRAWN') NOT NULL DEFAULT 'DRAFT',
    `viewedAt` DATETIME(3) NULL,
    `viewCount` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `equipment_quotes_quoteNumber_key`(`quoteNumber`),
    INDEX `equipment_quotes_requestId_idx`(`requestId`),
    INDEX `equipment_quotes_vendorId_idx`(`vendorId`),
    INDEX `equipment_quotes_status_idx`(`status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `equipment_bookings` (
    `id` VARCHAR(191) NOT NULL,
    `bookingNumber` VARCHAR(191) NOT NULL,
    `quoteRequestId` VARCHAR(191) NOT NULL,
    `acceptedQuoteId` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `customerId` VARCHAR(191) NULL,
    `customerName` VARCHAR(191) NOT NULL,
    `customerEmail` VARCHAR(191) NOT NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `companyName` VARCHAR(191) NULL,
    `equipmentCategory` VARCHAR(191) NOT NULL,
    `equipmentType` VARCHAR(191) NOT NULL,
    `equipmentName` VARCHAR(191) NOT NULL,
    `equipmentModel` VARCHAR(191) NULL,
    `quantity` INTEGER NOT NULL DEFAULT 1,
    `startDate` DATETIME(3) NOT NULL,
    `endDate` DATETIME(3) NOT NULL,
    `rentalDays` INTEGER NOT NULL,
    `actualReturnDate` DATETIME(3) NULL,
    `deliveryCity` VARCHAR(191) NOT NULL,
    `deliveryAddress` TEXT NOT NULL,
    `deliveredAt` DATETIME(3) NULL,
    `deliveryNotes` VARCHAR(191) NULL,
    `operatorName` VARCHAR(191) NULL,
    `operatorPhone` VARCHAR(191) NULL,
    `baseAmount` DOUBLE NOT NULL,
    `operatorCharges` DOUBLE NOT NULL DEFAULT 0,
    `deliveryCharges` DOUBLE NOT NULL DEFAULT 0,
    `pickupCharges` DOUBLE NOT NULL DEFAULT 0,
    `installationCharges` DOUBLE NOT NULL DEFAULT 0,
    `securityDeposit` DOUBLE NOT NULL DEFAULT 0,
    `gstAmount` DOUBLE NOT NULL DEFAULT 0,
    `totalAmount` DOUBLE NOT NULL,
    `advanceAmount` DOUBLE NOT NULL DEFAULT 0,
    `advancePaid` DOUBLE NOT NULL DEFAULT 0,
    `advancePaidAt` DATETIME(3) NULL,
    `depositPaid` DOUBLE NOT NULL DEFAULT 0,
    `depositPaidAt` DATETIME(3) NULL,
    `balanceAmount` DOUBLE NOT NULL DEFAULT 0,
    `balancePaid` DOUBLE NOT NULL DEFAULT 0,
    `balancePaidAt` DATETIME(3) NULL,
    `depositRefunded` DOUBLE NOT NULL DEFAULT 0,
    `depositRefundedAt` DATETIME(3) NULL,
    `paymentStatus` ENUM('PENDING', 'PARTIAL', 'PAID', 'REFUNDED', 'FAILED') NOT NULL DEFAULT 'PENDING',
    `status` ENUM('PENDING_PAYMENT', 'ADVANCE_PAID', 'CONFIRMED', 'DELIVERED', 'IN_USE', 'PICKUP_SCHEDULED', 'RETURNED', 'COMPLETED', 'CANCELLED') NOT NULL DEFAULT 'PENDING_PAYMENT',
    `deliveryOtp` VARCHAR(191) NULL,
    `returnOtp` VARCHAR(191) NULL,
    `scheduledDelivery` DATETIME(3) NULL,
    `deliveredAt2` DATETIME(3) NULL,
    `inUseFrom` DATETIME(3) NULL,
    `scheduledPickup` DATETIME(3) NULL,
    `returnedAt` DATETIME(3) NULL,
    `completedAt` DATETIME(3) NULL,
    `isExtended` BOOLEAN NOT NULL DEFAULT false,
    `extensionDays` INTEGER NULL,
    `extensionCharges` DOUBLE NULL,
    `damageReported` BOOLEAN NOT NULL DEFAULT false,
    `damageDescription` TEXT NULL,
    `damagePhotos` JSON NULL,
    `damageDeduction` DOUBLE NOT NULL DEFAULT 0,
    `extraUsageCharges` DOUBLE NOT NULL DEFAULT 0,
    `lateReturnCharges` DOUBLE NOT NULL DEFAULT 0,
    `finalAmount` DOUBLE NULL,
    `customerNotes` TEXT NULL,
    `vendorNotes` TEXT NULL,
    `cancelledAt` DATETIME(3) NULL,
    `cancelledBy` VARCHAR(191) NULL,
    `cancellationReason` TEXT NULL,
    `refundAmount` DOUBLE NULL,
    `rating` INTEGER NULL,
    `review` TEXT NULL,
    `equipmentRating` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `equipment_bookings_bookingNumber_key`(`bookingNumber`),
    UNIQUE INDEX `equipment_bookings_quoteRequestId_key`(`quoteRequestId`),
    UNIQUE INDEX `equipment_bookings_acceptedQuoteId_key`(`acceptedQuoteId`),
    INDEX `equipment_bookings_vendorId_idx`(`vendorId`),
    INDEX `equipment_bookings_customerId_idx`(`customerId`),
    INDEX `equipment_bookings_status_idx`(`status`),
    INDEX `equipment_bookings_startDate_idx`(`startDate`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `luxury_bookings` (
    `id` VARCHAR(191) NOT NULL,
    `bookingNumber` VARCHAR(191) NOT NULL,
    `customerId` VARCHAR(191) NULL,
    `customerName` VARCHAR(191) NOT NULL,
    `customerEmail` VARCHAR(191) NOT NULL,
    `customerPhone` VARCHAR(191) NOT NULL,
    `locationId` VARCHAR(191) NOT NULL,
    `locationName` VARCHAR(191) NULL,
    `tripType` VARCHAR(191) NOT NULL,
    `eventType` VARCHAR(191) NULL,
    `occasion` VARCHAR(191) NULL,
    `carCategory` VARCHAR(191) NOT NULL,
    `carCategoryName` VARCHAR(191) NULL,
    `preferredBrands` JSON NULL,
    `preferredModels` JSON NULL,
    `pickupCity` VARCHAR(191) NOT NULL,
    `pickupAddress` TEXT NULL,
    `dropCity` VARCHAR(191) NULL,
    `dropAddress` TEXT NULL,
    `venueName` VARCHAR(191) NULL,
    `pickupDate` DATETIME(3) NOT NULL,
    `pickupTime` VARCHAR(191) NOT NULL,
    `returnDate` DATETIME(3) NULL,
    `returnTime` VARCHAR(191) NULL,
    `totalHours` INTEGER NULL,
    `totalDays` INTEGER NOT NULL DEFAULT 1,
    `needDecoration` BOOLEAN NOT NULL DEFAULT false,
    `decorationType` VARCHAR(191) NULL,
    `needChauffeur` BOOLEAN NOT NULL DEFAULT true,
    `chauffeurAttire` VARCHAR(191) NULL,
    `customerNotes` TEXT NULL,
    `baseFare` DOUBLE NOT NULL,
    `decorationCharges` DOUBLE NOT NULL DEFAULT 0,
    `chauffeurCharges` DOUBLE NOT NULL DEFAULT 0,
    `extraHourRate` DOUBLE NULL,
    `gstAmount` DOUBLE NOT NULL DEFAULT 0,
    `platformFee` DOUBLE NOT NULL DEFAULT 0,
    `grandTotal` DOUBLE NOT NULL,
    `assignedVendorId` VARCHAR(191) NULL,
    `acceptedVendorId` VARCHAR(191) NULL,
    `vehicleNumber` VARCHAR(191) NULL,
    `vehicleModel` VARCHAR(191) NULL,
    `vehicleBrand` VARCHAR(191) NULL,
    `vehicleColor` VARCHAR(191) NULL,
    `vehicleImages` JSON NULL,
    `driverName` VARCHAR(191) NULL,
    `driverPhone` VARCHAR(191) NULL,
    `driverPhoto` VARCHAR(191) NULL,
    `status` ENUM('PENDING_VENDOR', 'BROADCASTED', 'ACCEPTED', 'DRIVER_ASSIGNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'EXPIRED') NOT NULL DEFAULT 'PENDING_VENDOR',
    `paymentStatus` ENUM('PENDING', 'PARTIAL', 'PAID', 'REFUNDED', 'FAILED') NOT NULL DEFAULT 'PENDING',
    `broadcastedAt` DATETIME(3) NULL,
    `responseDeadline` DATETIME(3) NULL,
    `rejectedByVendors` JSON NULL,
    `tripStartOtp` VARCHAR(191) NULL,
    `tripEndOtp` VARCHAR(191) NULL,
    `tripStartedAt` DATETIME(3) NULL,
    `tripEndedAt` DATETIME(3) NULL,
    `actualHours` INTEGER NULL,
    `extraHourCharges` DOUBLE NOT NULL DEFAULT 0,
    `completedAt` DATETIME(3) NULL,
    `finalAmount` DOUBLE NULL,
    `cancelledAt` DATETIME(3) NULL,
    `cancelledBy` VARCHAR(191) NULL,
    `cancellationReason` TEXT NULL,
    `rating` INTEGER NULL,
    `review` TEXT NULL,
    `driverRating` INTEGER NULL,
    `vehicleRating` INTEGER NULL,
    `acceptedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `luxury_bookings_bookingNumber_key`(`bookingNumber`),
    INDEX `luxury_bookings_customerId_idx`(`customerId`),
    INDEX `luxury_bookings_locationId_idx`(`locationId`),
    INDEX `luxury_bookings_assignedVendorId_idx`(`assignedVendorId`),
    INDEX `luxury_bookings_acceptedVendorId_idx`(`acceptedVendorId`),
    INDEX `luxury_bookings_status_idx`(`status`),
    INDEX `luxury_bookings_pickupDate_idx`(`pickupDate`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `luxury_bids` (
    `id` VARCHAR(191) NOT NULL,
    `bidNumber` VARCHAR(191) NOT NULL,
    `bookingId` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `vehicleName` VARCHAR(191) NOT NULL,
    `vehicleNumber` VARCHAR(191) NULL,
    `vehicleYear` INTEGER NULL,
    `vehicleColor` VARCHAR(191) NULL,
    `vehicleImages` JSON NULL,
    `baseRate` DOUBLE NOT NULL DEFAULT 0,
    `perKmRate` DOUBLE NOT NULL DEFAULT 0,
    `driverAllowance` DOUBLE NOT NULL DEFAULT 0,
    `decorationCharges` DOUBLE NOT NULL DEFAULT 0,
    `photographerCharges` DOUBLE NOT NULL DEFAULT 0,
    `gstAmount` DOUBLE NOT NULL DEFAULT 0,
    `totalAmount` DOUBLE NOT NULL,
    `inclusions` JSON NULL,
    `exclusions` JSON NULL,
    `termsConditions` TEXT NULL,
    `notes` TEXT NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'PENDING',
    `viewedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `luxury_bids_bidNumber_key`(`bidNumber`),
    INDEX `luxury_bids_bookingId_idx`(`bookingId`),
    INDEX `luxury_bids_vendorId_idx`(`vendorId`),
    INDEX `luxury_bids_status_idx`(`status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `luxury_vendor_rates` (
    `id` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `locationId` VARCHAR(191) NOT NULL,
    `carCategory` VARCHAR(191) NOT NULL,
    `packageType` VARCHAR(191) NOT NULL,
    `packageHours` INTEGER NOT NULL,
    `packageKm` INTEGER NOT NULL,
    `basePrice` DOUBLE NOT NULL,
    `extraKmRate` DOUBLE NOT NULL DEFAULT 0,
    `extraHourRate` DOUBLE NOT NULL DEFAULT 0,
    `vehicleName` VARCHAR(191) NULL,
    `vehicleNumber` VARCHAR(191) NULL,
    `vehicleYear` INTEGER NULL,
    `vehicleColor` VARCHAR(191) NULL,
    `vehicleImages` JSON NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `minBookingHours` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `luxury_vendor_rates_vendorId_idx`(`vendorId`),
    INDEX `luxury_vendor_rates_locationId_idx`(`locationId`),
    INDEX `luxury_vendor_rates_carCategory_idx`(`carCategory`),
    INDEX `luxury_vendor_rates_isActive_idx`(`isActive`),
    UNIQUE INDEX `luxury_vendor_rates_vendorId_locationId_carCategory_packageT_key`(`vendorId`, `locationId`, `carCategory`, `packageType`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `chat_conversations` (
    `id` VARCHAR(191) NOT NULL,
    `customerId` VARCHAR(191) NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `bookingType` VARCHAR(191) NOT NULL,
    `bookingId` VARCHAR(191) NULL,
    `quoteId` VARCHAR(191) NULL,
    `subject` VARCHAR(191) NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'ACTIVE',
    `customerUnread` INTEGER NOT NULL DEFAULT 0,
    `vendorUnread` INTEGER NOT NULL DEFAULT 0,
    `lastMessageAt` DATETIME(3) NULL,
    `lastMessageText` TEXT NULL,
    `lastSenderType` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `chat_conversations_customerId_idx`(`customerId`),
    INDEX `chat_conversations_vendorId_idx`(`vendorId`),
    INDEX `chat_conversations_bookingType_idx`(`bookingType`),
    INDEX `chat_conversations_status_idx`(`status`),
    INDEX `chat_conversations_lastMessageAt_idx`(`lastMessageAt`),
    UNIQUE INDEX `chat_conversations_customerId_vendorId_bookingType_bookingId_key`(`customerId`, `vendorId`, `bookingType`, `bookingId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `chat_messages` (
    `id` VARCHAR(191) NOT NULL,
    `conversationId` VARCHAR(191) NOT NULL,
    `senderType` VARCHAR(191) NOT NULL,
    `senderId` VARCHAR(191) NULL,
    `senderName` VARCHAR(191) NULL,
    `messageType` VARCHAR(191) NOT NULL DEFAULT 'TEXT',
    `content` TEXT NOT NULL,
    `attachmentUrl` VARCHAR(191) NULL,
    `attachmentName` VARCHAR(191) NULL,
    `attachmentSize` INTEGER NULL,
    `attachmentType` VARCHAR(191) NULL,
    `latitude` DOUBLE NULL,
    `longitude` DOUBLE NULL,
    `locationName` VARCHAR(191) NULL,
    `quickReplyId` VARCHAR(191) NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'SENT',
    `deliveredAt` DATETIME(3) NULL,
    `readAt` DATETIME(3) NULL,
    `metadata` JSON NULL,
    `isEdited` BOOLEAN NOT NULL DEFAULT false,
    `editedAt` DATETIME(3) NULL,
    `isDeleted` BOOLEAN NOT NULL DEFAULT false,
    `deletedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `chat_messages_conversationId_idx`(`conversationId`),
    INDEX `chat_messages_senderType_idx`(`senderType`),
    INDEX `chat_messages_status_idx`(`status`),
    INDEX `chat_messages_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `chat_quick_replies` (
    `id` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NULL,
    `title` VARCHAR(191) NOT NULL,
    `message` TEXT NOT NULL,
    `category` VARCHAR(191) NULL,
    `usageCount` INTEGER NOT NULL DEFAULT 0,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `displayOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `chat_quick_replies_vendorId_idx`(`vendorId`),
    INDEX `chat_quick_replies_category_idx`(`category`),
    INDEX `chat_quick_replies_isActive_idx`(`isActive`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `chauffeur_vehicle_categories` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `description` TEXT NULL,
    `seatingCapacity` INTEGER NOT NULL DEFAULT 4,
    `luggageCapacity` VARCHAR(191) NULL,
    `acType` VARCHAR(191) NULL,
    `fuelType` VARCHAR(191) NULL,
    `image` VARCHAR(191) NULL,
    `icon` VARCHAR(191) NULL,
    `displayOrder` INTEGER NOT NULL DEFAULT 0,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `isPopular` BOOLEAN NOT NULL DEFAULT false,
    `exampleVehicles` JSON NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `chauffeur_vehicle_categories_name_key`(`name`),
    UNIQUE INDEX `chauffeur_vehicle_categories_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `chauffeur_city_pricing` (
    `id` VARCHAR(191) NOT NULL,
    `vehicleCategoryId` VARCHAR(191) NOT NULL,
    `locationId` VARCHAR(191) NOT NULL,
    `baseKmRate` DOUBLE NOT NULL,
    `minKmPerDay` INTEGER NOT NULL DEFAULT 250,
    `driverDayAllowance` DOUBLE NOT NULL DEFAULT 300,
    `driverNightAllowance` DOUBLE NOT NULL DEFAULT 250,
    `nightSurcharge` DOUBLE NULL DEFAULT 0,
    `airportSurcharge` DOUBLE NULL DEFAULT 0,
    `outstationMinDays` INTEGER NOT NULL DEFAULT 1,
    `tollsIncluded` BOOLEAN NOT NULL DEFAULT false,
    `statePermitIncluded` BOOLEAN NOT NULL DEFAULT false,
    `parkingIncluded` BOOLEAN NOT NULL DEFAULT false,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `chauffeur_city_pricing_vehicleCategoryId_idx`(`vehicleCategoryId`),
    INDEX `chauffeur_city_pricing_locationId_idx`(`locationId`),
    UNIQUE INDEX `chauffeur_city_pricing_vehicleCategoryId_locationId_key`(`vehicleCategoryId`, `locationId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `chauffeur_local_packages` (
    `id` VARCHAR(191) NOT NULL,
    `vehicleCategoryId` VARCHAR(191) NOT NULL,
    `locationId` VARCHAR(191) NULL,
    `name` VARCHAR(191) NOT NULL,
    `hours` INTEGER NOT NULL,
    `kms` INTEGER NOT NULL,
    `basePrice` DOUBLE NOT NULL,
    `extraKmCharge` DOUBLE NOT NULL,
    `extraHourCharge` DOUBLE NOT NULL,
    `nightChargesApply` BOOLEAN NOT NULL DEFAULT true,
    `nightChargeAmount` DOUBLE NULL DEFAULT 150,
    `isPopular` BOOLEAN NOT NULL DEFAULT false,
    `displayOrder` INTEGER NOT NULL DEFAULT 0,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `chauffeur_local_packages_vehicleCategoryId_idx`(`vehicleCategoryId`),
    INDEX `chauffeur_local_packages_locationId_idx`(`locationId`),
    UNIQUE INDEX `chauffeur_local_packages_vehicleCategoryId_locationId_hours__key`(`vehicleCategoryId`, `locationId`, `hours`, `kms`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `chauffeur_route_packages` (
    `id` VARCHAR(191) NOT NULL,
    `vehicleCategoryId` VARCHAR(191) NOT NULL,
    `fromLocationId` VARCHAR(191) NOT NULL,
    `toLocationId` VARCHAR(191) NOT NULL,
    `estimatedKm` INTEGER NOT NULL,
    `estimatedDuration` VARCHAR(191) NULL,
    `routeDescription` VARCHAR(191) NULL,
    `basePrice` DOUBLE NOT NULL,
    `returnMultiplier` DOUBLE NOT NULL DEFAULT 1.8,
    `tollsEstimate` DOUBLE NULL,
    `statePermitCharge` DOUBLE NULL,
    `nightSurcharge` DOUBLE NULL DEFAULT 0,
    `airportSurcharge` DOUBLE NULL DEFAULT 0,
    `isPopular` BOOLEAN NOT NULL DEFAULT false,
    `displayOrder` INTEGER NOT NULL DEFAULT 0,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `chauffeur_route_packages_vehicleCategoryId_idx`(`vehicleCategoryId`),
    INDEX `chauffeur_route_packages_fromLocationId_idx`(`fromLocationId`),
    INDEX `chauffeur_route_packages_toLocationId_idx`(`toLocationId`),
    UNIQUE INDEX `chauffeur_route_packages_vehicleCategoryId_fromLocationId_to_key`(`vehicleCategoryId`, `fromLocationId`, `toLocationId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `city_distance_matrix` (
    `id` VARCHAR(191) NOT NULL,
    `fromLocationId` VARCHAR(191) NOT NULL,
    `toLocationId` VARCHAR(191) NOT NULL,
    `distanceKm` INTEGER NOT NULL,
    `durationMinutes` INTEGER NULL,
    `durationText` VARCHAR(191) NULL,
    `routeVia` VARCHAR(191) NULL,
    `tollEstimate` DOUBLE NULL,
    `statePermit` BOOLEAN NOT NULL DEFAULT false,
    `isVerified` BOOLEAN NOT NULL DEFAULT false,
    `source` VARCHAR(191) NULL,
    `lastUpdated` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `city_distance_matrix_fromLocationId_idx`(`fromLocationId`),
    INDEX `city_distance_matrix_toLocationId_idx`(`toLocationId`),
    UNIQUE INDEX `city_distance_matrix_fromLocationId_toLocationId_key`(`fromLocationId`, `toLocationId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `admin_users` ADD CONSTRAINT `admin_users_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `manager_locations` ADD CONSTRAINT `manager_locations_managerId_fkey` FOREIGN KEY (`managerId`) REFERENCES `admin_users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `manager_locations` ADD CONSTRAINT `manager_locations_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `locations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `manager_services` ADD CONSTRAINT `manager_services_managerId_fkey` FOREIGN KEY (`managerId`) REFERENCES `admin_users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `manager_services` ADD CONSTRAINT `manager_services_serviceId_fkey` FOREIGN KEY (`serviceId`) REFERENCES `services`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `service_trip_types` ADD CONSTRAINT `service_trip_types_serviceId_fkey` FOREIGN KEY (`serviceId`) REFERENCES `services`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `service_trip_types` ADD CONSTRAINT `service_trip_types_tripTypeId_fkey` FOREIGN KEY (`tripTypeId`) REFERENCES `trip_types`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `local_packages` ADD CONSTRAINT `local_packages_serviceId_fkey` FOREIGN KEY (`serviceId`) REFERENCES `services`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `local_packages` ADD CONSTRAINT `local_packages_tripTypeId_fkey` FOREIGN KEY (`tripTypeId`) REFERENCES `trip_types`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vehicle_models` ADD CONSTRAINT `vehicle_models_serviceId_fkey` FOREIGN KEY (`serviceId`) REFERENCES `services`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vehicle_models` ADD CONSTRAINT `vehicle_models_subServiceId_fkey` FOREIGN KEY (`subServiceId`) REFERENCES `services`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vehicle_models` ADD CONSTRAINT `vehicle_models_brandId_fkey` FOREIGN KEY (`brandId`) REFERENCES `brands`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_fleets` ADD CONSTRAINT `vendor_fleets_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_fleets` ADD CONSTRAINT `vendor_fleets_vehicleModelId_fkey` FOREIGN KEY (`vehicleModelId`) REFERENCES `vehicle_models`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_fleets` ADD CONSTRAINT `vendor_fleets_serviceId_fkey` FOREIGN KEY (`serviceId`) REFERENCES `services`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_fleet_locations` ADD CONSTRAINT `vendor_fleet_locations_vendorFleetId_fkey` FOREIGN KEY (`vendorFleetId`) REFERENCES `vendor_fleets`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_fleet_locations` ADD CONSTRAINT `vendor_fleet_locations_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `locations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fleet_pricing` ADD CONSTRAINT `fleet_pricing_vendorFleetId_fkey` FOREIGN KEY (`vendorFleetId`) REFERENCES `vendor_fleets`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fleet_pricing` ADD CONSTRAINT `fleet_pricing_tripTypeId_fkey` FOREIGN KEY (`tripTypeId`) REFERENCES `trip_types`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fleet_pricing` ADD CONSTRAINT `fleet_pricing_localPackageId_fkey` FOREIGN KEY (`localPackageId`) REFERENCES `local_packages`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `route_pricing` ADD CONSTRAINT `route_pricing_serviceId_fkey` FOREIGN KEY (`serviceId`) REFERENCES `services`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `route_pricing` ADD CONSTRAINT `route_pricing_tripTypeId_fkey` FOREIGN KEY (`tripTypeId`) REFERENCES `trip_types`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `route_pricing` ADD CONSTRAINT `route_pricing_fromLocationId_fkey` FOREIGN KEY (`fromLocationId`) REFERENCES `locations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `route_pricing` ADD CONSTRAINT `route_pricing_toLocationId_fkey` FOREIGN KEY (`toLocationId`) REFERENCES `locations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendors` ADD CONSTRAINT `vendors_approvedById_fkey` FOREIGN KEY (`approvedById`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_documents` ADD CONSTRAINT `vendor_documents_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_documents` ADD CONSTRAINT `vendor_documents_verifiedById_fkey` FOREIGN KEY (`verifiedById`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_service_requests` ADD CONSTRAINT `vendor_service_requests_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_service_requests` ADD CONSTRAINT `vendor_service_requests_serviceId_fkey` FOREIGN KEY (`serviceId`) REFERENCES `services`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_service_requests` ADD CONSTRAINT `vendor_service_requests_reviewedById_fkey` FOREIGN KEY (`reviewedById`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_location_requests` ADD CONSTRAINT `vendor_location_requests_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_location_requests` ADD CONSTRAINT `vendor_location_requests_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `locations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_location_requests` ADD CONSTRAINT `vendor_location_requests_reviewedById_fkey` FOREIGN KEY (`reviewedById`) REFERENCES `admin_users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_approved_services` ADD CONSTRAINT `vendor_approved_services_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_approved_services` ADD CONSTRAINT `vendor_approved_services_serviceId_fkey` FOREIGN KEY (`serviceId`) REFERENCES `services`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_approved_locations` ADD CONSTRAINT `vendor_approved_locations_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_approved_locations` ADD CONSTRAINT `vendor_approved_locations_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `locations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bike_bookings` ADD CONSTRAINT `bike_bookings_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customers`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bike_bookings` ADD CONSTRAINT `bike_bookings_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `locations`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bike_bookings` ADD CONSTRAINT `bike_bookings_assignedVendorId_fkey` FOREIGN KEY (`assignedVendorId`) REFERENCES `vendors`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bike_bookings` ADD CONSTRAINT `bike_bookings_acceptedVendorId_fkey` FOREIGN KEY (`acceptedVendorId`) REFERENCES `vendors`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `car_bookings` ADD CONSTRAINT `car_bookings_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customers`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `car_bookings` ADD CONSTRAINT `car_bookings_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `locations`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `car_bookings` ADD CONSTRAINT `car_bookings_assignedVendorId_fkey` FOREIGN KEY (`assignedVendorId`) REFERENCES `vendors`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `car_bookings` ADD CONSTRAINT `car_bookings_acceptedVendorId_fkey` FOREIGN KEY (`acceptedVendorId`) REFERENCES `vendors`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chauffeur_bookings` ADD CONSTRAINT `chauffeur_bookings_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customers`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chauffeur_bookings` ADD CONSTRAINT `chauffeur_bookings_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `locations`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chauffeur_bookings` ADD CONSTRAINT `chauffeur_bookings_assignedVendorId_fkey` FOREIGN KEY (`assignedVendorId`) REFERENCES `vendors`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chauffeur_bookings` ADD CONSTRAINT `chauffeur_bookings_acceptedVendorId_fkey` FOREIGN KEY (`acceptedVendorId`) REFERENCES `vendors`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_bus_templates` ADD CONSTRAINT `vendor_bus_templates_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bus_quote_requests` ADD CONSTRAINT `bus_quote_requests_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customers`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bus_quote_requests` ADD CONSTRAINT `bus_quote_requests_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `locations`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bus_quote_requests` ADD CONSTRAINT `bus_quote_requests_acceptedQuoteId_fkey` FOREIGN KEY (`acceptedQuoteId`) REFERENCES `bus_quotes`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bus_quotes` ADD CONSTRAINT `bus_quotes_requestId_fkey` FOREIGN KEY (`requestId`) REFERENCES `bus_quote_requests`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bus_quotes` ADD CONSTRAINT `bus_quotes_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bus_quotes` ADD CONSTRAINT `bus_quotes_templateId_fkey` FOREIGN KEY (`templateId`) REFERENCES `vendor_bus_templates`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bus_bookings` ADD CONSTRAINT `bus_bookings_quoteRequestId_fkey` FOREIGN KEY (`quoteRequestId`) REFERENCES `bus_quote_requests`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bus_bookings` ADD CONSTRAINT `bus_bookings_acceptedQuoteId_fkey` FOREIGN KEY (`acceptedQuoteId`) REFERENCES `bus_quotes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bus_bookings` ADD CONSTRAINT `bus_bookings_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bus_bookings` ADD CONSTRAINT `bus_bookings_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customers`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `truck_quote_requests` ADD CONSTRAINT `truck_quote_requests_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customers`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `truck_quote_requests` ADD CONSTRAINT `truck_quote_requests_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `locations`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `truck_quotes` ADD CONSTRAINT `truck_quotes_requestId_fkey` FOREIGN KEY (`requestId`) REFERENCES `truck_quote_requests`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `truck_quotes` ADD CONSTRAINT `truck_quotes_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `truck_bookings` ADD CONSTRAINT `truck_bookings_quoteRequestId_fkey` FOREIGN KEY (`quoteRequestId`) REFERENCES `truck_quote_requests`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `truck_bookings` ADD CONSTRAINT `truck_bookings_acceptedQuoteId_fkey` FOREIGN KEY (`acceptedQuoteId`) REFERENCES `truck_quotes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `truck_bookings` ADD CONSTRAINT `truck_bookings_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `truck_bookings` ADD CONSTRAINT `truck_bookings_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customers`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `packers_quote_requests` ADD CONSTRAINT `packers_quote_requests_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customers`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `packers_quote_requests` ADD CONSTRAINT `packers_quote_requests_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `locations`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `packers_quotes` ADD CONSTRAINT `packers_quotes_requestId_fkey` FOREIGN KEY (`requestId`) REFERENCES `packers_quote_requests`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `packers_quotes` ADD CONSTRAINT `packers_quotes_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `packers_bookings` ADD CONSTRAINT `packers_bookings_quoteRequestId_fkey` FOREIGN KEY (`quoteRequestId`) REFERENCES `packers_quote_requests`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `packers_bookings` ADD CONSTRAINT `packers_bookings_acceptedQuoteId_fkey` FOREIGN KEY (`acceptedQuoteId`) REFERENCES `packers_quotes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `packers_bookings` ADD CONSTRAINT `packers_bookings_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `packers_bookings` ADD CONSTRAINT `packers_bookings_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customers`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `equipment_quote_requests` ADD CONSTRAINT `equipment_quote_requests_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customers`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `equipment_quote_requests` ADD CONSTRAINT `equipment_quote_requests_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `locations`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `equipment_quotes` ADD CONSTRAINT `equipment_quotes_requestId_fkey` FOREIGN KEY (`requestId`) REFERENCES `equipment_quote_requests`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `equipment_quotes` ADD CONSTRAINT `equipment_quotes_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `equipment_bookings` ADD CONSTRAINT `equipment_bookings_quoteRequestId_fkey` FOREIGN KEY (`quoteRequestId`) REFERENCES `equipment_quote_requests`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `equipment_bookings` ADD CONSTRAINT `equipment_bookings_acceptedQuoteId_fkey` FOREIGN KEY (`acceptedQuoteId`) REFERENCES `equipment_quotes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `equipment_bookings` ADD CONSTRAINT `equipment_bookings_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `equipment_bookings` ADD CONSTRAINT `equipment_bookings_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customers`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `luxury_bookings` ADD CONSTRAINT `luxury_bookings_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customers`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `luxury_bookings` ADD CONSTRAINT `luxury_bookings_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `locations`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `luxury_bookings` ADD CONSTRAINT `luxury_bookings_assignedVendorId_fkey` FOREIGN KEY (`assignedVendorId`) REFERENCES `vendors`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `luxury_bookings` ADD CONSTRAINT `luxury_bookings_acceptedVendorId_fkey` FOREIGN KEY (`acceptedVendorId`) REFERENCES `vendors`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `luxury_bids` ADD CONSTRAINT `luxury_bids_bookingId_fkey` FOREIGN KEY (`bookingId`) REFERENCES `luxury_bookings`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `luxury_bids` ADD CONSTRAINT `luxury_bids_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `luxury_vendor_rates` ADD CONSTRAINT `luxury_vendor_rates_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `luxury_vendor_rates` ADD CONSTRAINT `luxury_vendor_rates_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `locations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chat_conversations` ADD CONSTRAINT `chat_conversations_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customers`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chat_conversations` ADD CONSTRAINT `chat_conversations_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chat_messages` ADD CONSTRAINT `chat_messages_conversationId_fkey` FOREIGN KEY (`conversationId`) REFERENCES `chat_conversations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chat_quick_replies` ADD CONSTRAINT `chat_quick_replies_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chauffeur_city_pricing` ADD CONSTRAINT `chauffeur_city_pricing_vehicleCategoryId_fkey` FOREIGN KEY (`vehicleCategoryId`) REFERENCES `chauffeur_vehicle_categories`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chauffeur_city_pricing` ADD CONSTRAINT `chauffeur_city_pricing_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `locations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chauffeur_local_packages` ADD CONSTRAINT `chauffeur_local_packages_vehicleCategoryId_fkey` FOREIGN KEY (`vehicleCategoryId`) REFERENCES `chauffeur_vehicle_categories`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chauffeur_local_packages` ADD CONSTRAINT `chauffeur_local_packages_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `locations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chauffeur_route_packages` ADD CONSTRAINT `chauffeur_route_packages_vehicleCategoryId_fkey` FOREIGN KEY (`vehicleCategoryId`) REFERENCES `chauffeur_vehicle_categories`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chauffeur_route_packages` ADD CONSTRAINT `chauffeur_route_packages_fromLocationId_fkey` FOREIGN KEY (`fromLocationId`) REFERENCES `locations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chauffeur_route_packages` ADD CONSTRAINT `chauffeur_route_packages_toLocationId_fkey` FOREIGN KEY (`toLocationId`) REFERENCES `locations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `city_distance_matrix` ADD CONSTRAINT `city_distance_matrix_fromLocationId_fkey` FOREIGN KEY (`fromLocationId`) REFERENCES `locations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `city_distance_matrix` ADD CONSTRAINT `city_distance_matrix_toLocationId_fkey` FOREIGN KEY (`toLocationId`) REFERENCES `locations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
