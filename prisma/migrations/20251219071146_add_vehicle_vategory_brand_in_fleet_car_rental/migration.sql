-- AlterTable
ALTER TABLE `vendor_fleets` ADD COLUMN `brandId` VARCHAR(191) NULL,
    ADD COLUMN `vehicleCategoryId` VARCHAR(191) NULL,
    MODIFY `vehicleModelId` VARCHAR(191) NULL;

-- CreateIndex
CREATE INDEX `vendor_fleets_vehicleCategoryId_idx` ON `vendor_fleets`(`vehicleCategoryId`);

-- CreateIndex
CREATE INDEX `vendor_fleets_brandId_idx` ON `vendor_fleets`(`brandId`);

-- AddForeignKey
ALTER TABLE `vendor_fleets` ADD CONSTRAINT `vendor_fleets_vehicleCategoryId_fkey` FOREIGN KEY (`vehicleCategoryId`) REFERENCES `chauffeur_vehicle_categories`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `vendor_fleets` ADD CONSTRAINT `vendor_fleets_brandId_fkey` FOREIGN KEY (`brandId`) REFERENCES `brands`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
