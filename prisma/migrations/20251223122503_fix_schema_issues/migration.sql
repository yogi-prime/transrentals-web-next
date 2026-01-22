/*
  Warnings:

  - A unique constraint covering the columns `[serviceId,slug]` on the table `brands` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[serviceId,slug]` on the table `chauffeur_vehicle_categories` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[serviceId,name]` on the table `chauffeur_vehicle_categories` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[serviceId,slug]` on the table `vehicle_models` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
-- DropIndex
DROP INDEX IF EXISTS `brands_slug_key` ON `brands`;

-- DropIndex
DROP INDEX IF EXISTS `chauffeur_vehicle_categories_name_key` ON `chauffeur_vehicle_categories`;

-- DropIndex
DROP INDEX IF EXISTS `chauffeur_vehicle_categories_slug_key` ON `chauffeur_vehicle_categories`;

-- DropIndex
DROP INDEX IF EXISTS `vehicle_models_slug_key` ON `vehicle_models`;
-- AlterTable
ALTER TABLE `bus_quotes`
ADD COLUMN `fleetId` VARCHAR(191) NULL
AFTER `id`;

-- AlterTable
ALTER TABLE `chauffeur_vehicle_categories` ADD COLUMN `serviceId` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `truck_quotes` ADD COLUMN `templateId` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `vehicle_models` ADD COLUMN `vehicleCategoryId` VARCHAR(191) NULL;

-- CreateTable
CREATE TABLE `vendor_truck_templates` (
    `id` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `category` VARCHAR(191) NOT NULL,
    `description` TEXT NULL,
    `truckTypes` JSON NULL,
    `inclusions` JSON NOT NULL,
    `exclusions` JSON NOT NULL,
    `termsConditions` JSON NOT NULL,
    `ratePerKm` DOUBLE NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `isDefault` BOOLEAN NOT NULL DEFAULT false,
    `usageCount` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `vendor_truck_templates_vendorId_idx`(`vendorId`),
    INDEX `vendor_truck_templates_category_idx`(`category`),
    INDEX `vendor_truck_templates_isActive_idx`(`isActive`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `brands_serviceId_slug_key` ON `brands`(`serviceId`, `slug`);

-- CreateIndex
CREATE INDEX `chauffeur_vehicle_categories_serviceId_idx` ON `chauffeur_vehicle_categories`(`serviceId`);

-- CreateIndex
CREATE UNIQUE INDEX `chauffeur_vehicle_categories_serviceId_slug_key` ON `chauffeur_vehicle_categories`(`serviceId`, `slug`);

-- CreateIndex
CREATE UNIQUE INDEX `chauffeur_vehicle_categories_serviceId_name_key` ON `chauffeur_vehicle_categories`(`serviceId`, `name`);

-- CreateIndex
CREATE INDEX `truck_quotes_templateId_idx` ON `truck_quotes`(`templateId`);

-- CreateIndex
CREATE INDEX `vehicle_models_vehicleCategoryId_idx` ON `vehicle_models`(`vehicleCategoryId`);

-- CreateIndex
CREATE UNIQUE INDEX `vehicle_models_serviceId_slug_key` ON `vehicle_models`(`serviceId`, `slug`);

-- AddForeignKey
ALTER TABLE `vehicle_models` ADD CONSTRAINT `vehicle_models_vehicleCategoryId_fkey` FOREIGN KEY (`vehicleCategoryId`) REFERENCES `chauffeur_vehicle_categories`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_truck_templates` ADD CONSTRAINT `vendor_truck_templates_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `truck_quotes` ADD CONSTRAINT `truck_quotes_templateId_fkey` FOREIGN KEY (`templateId`) REFERENCES `vendor_truck_templates`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chauffeur_vehicle_categories` ADD CONSTRAINT `chauffeur_vehicle_categories_serviceId_fkey` FOREIGN KEY (`serviceId`) REFERENCES `services`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
