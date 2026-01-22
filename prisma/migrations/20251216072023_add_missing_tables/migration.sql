-- AlterTable
ALTER TABLE `vehicle_models` ADD COLUMN `basePricePerDay` DOUBLE NULL,
    ADD COLUMN `monthlyDiscount` DOUBLE NULL,
    ADD COLUMN `weeklyDiscount` DOUBLE NULL;

-- CreateTable
CREATE TABLE `vehicle_model_locations` (
    `id` VARCHAR(191) NOT NULL,
    `vehicleModelId` VARCHAR(191) NOT NULL,
    `locationId` VARCHAR(191) NOT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `basePricePerDay` DOUBLE NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `vehicle_model_locations_vehicleModelId_idx`(`vehicleModelId`),
    INDEX `vehicle_model_locations_locationId_idx`(`locationId`),
    INDEX `vehicle_model_locations_isActive_idx`(`isActive`),
    UNIQUE INDEX `vehicle_model_locations_vehicleModelId_locationId_key`(`vehicleModelId`, `locationId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `vehicle_model_locations` ADD CONSTRAINT `vehicle_model_locations_vehicleModelId_fkey` FOREIGN KEY (`vehicleModelId`) REFERENCES `vehicle_models`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vehicle_model_locations` ADD CONSTRAINT `vehicle_model_locations_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `locations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
