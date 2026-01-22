-- CreateTable for VendorSelfDriveTemplate
CREATE TABLE `vendor_self_drive_templates` (
    `id` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `category` VARCHAR(191) NOT NULL,
    `description` TEXT NULL,
    `vehicleTypes` LONGTEXT NULL,
    `inclusions` LONGTEXT NOT NULL,
    `exclusions` LONGTEXT NOT NULL,
    `termsConditions` LONGTEXT NOT NULL,
    `dailyRateHint` DOUBLE NULL,
    `kmLimitPerDayHint` INTEGER NULL,
    `extraKmRateHint` DOUBLE NULL,
    `securityDepositHint` DOUBLE NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `isDefault` BOOLEAN NOT NULL DEFAULT false,
    `usageCount` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `vendor_self_drive_templates_vendorId_idx`(`vendorId`),
    INDEX `vendor_self_drive_templates_category_idx`(`category`),
    INDEX `vendor_self_drive_templates_isActive_idx`(`isActive`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable for VendorBikeTemplate
CREATE TABLE `vendor_bike_templates` (
    `id` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `category` VARCHAR(191) NOT NULL,
    `description` TEXT NULL,
    `bikeTypes` LONGTEXT NULL,
    `inclusions` LONGTEXT NOT NULL,
    `exclusions` LONGTEXT NOT NULL,
    `termsConditions` LONGTEXT NOT NULL,
    `dailyRateHint` DOUBLE NULL,
    `weeklyRateHint` DOUBLE NULL,
    `monthlyRateHint` DOUBLE NULL,
    `securityDepositHint` DOUBLE NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `isDefault` BOOLEAN NOT NULL DEFAULT false,
    `usageCount` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `vendor_bike_templates_vendorId_idx`(`vendorId`),
    INDEX `vendor_bike_templates_category_idx`(`category`),
    INDEX `vendor_bike_templates_isActive_idx`(`isActive`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `vendor_self_drive_templates` ADD CONSTRAINT `vendor_self_drive_templates_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_bike_templates` ADD CONSTRAINT `vendor_bike_templates_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- Add templateId column to self_drive_quotes table if not exists
ALTER TABLE `self_drive_quotes` ADD COLUMN `templateId` VARCHAR(191) NULL;
ALTER TABLE `self_drive_quotes` ADD INDEX `self_drive_quotes_templateId_idx`(`templateId`);

-- Add templateId column to bike_quotes table if not exists
ALTER TABLE `bike_quotes` ADD COLUMN `templateId` VARCHAR(191) NULL;
ALTER TABLE `bike_quotes` ADD INDEX `bike_quotes_templateId_idx`(`templateId`);
