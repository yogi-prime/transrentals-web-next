-- AlterTable
ALTER TABLE `bike_bookings` ADD COLUMN `advancePercentage` DOUBLE NULL,
    ADD COLUMN `platformFee` DOUBLE NOT NULL DEFAULT 0;

-- AlterTable
-- ALTER TABLE `bus_quotes` ADD COLUMN `advanceAmount` DOUBLE NOT NULL DEFAULT 0,
--    ADD COLUMN `advancePercent` INTEGER NOT NULL DEFAULT 30;

-- AlterTable
ALTER TABLE `car_bookings` ADD COLUMN `advancePercentage` DOUBLE NULL;

-- CreateTable
CREATE TABLE `payment_settings` (
    `id` VARCHAR(191) NOT NULL,
    `defaultGst` DOUBLE NOT NULL DEFAULT 18.0,
    `defaultPlatformFee` DOUBLE NOT NULL DEFAULT 99.0,
    `defaultAdvance` DOUBLE NOT NULL DEFAULT 20.0,
    `defaultSecurityDeposit` DOUBLE NOT NULL DEFAULT 2000.0,
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `service_payment_configs` (
    `id` VARCHAR(191) NOT NULL,
    `serviceId` VARCHAR(191) NOT NULL,
    `serviceName` VARCHAR(191) NOT NULL,
    `gst` DOUBLE NULL,
    `platformFee` DOUBLE NULL,
    `advancePercentage` DOUBLE NULL,
    `securityDeposit` DOUBLE NULL,
    `minBookingDays` INTEGER NULL DEFAULT 1,
    `maxBookingDays` INTEGER NULL DEFAULT 30,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `service_payment_configs_serviceId_key`(`serviceId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
