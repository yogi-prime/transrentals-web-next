-- AlterTable
ALTER TABLE `brands` ADD COLUMN `vehicleCategoryId` VARCHAR(191) NULL;

-- CreateIndex
CREATE INDEX `brands_vehicleCategoryId_idx` ON `brands`(`vehicleCategoryId`);

-- AddForeignKey
ALTER TABLE `brands` ADD CONSTRAINT `brands_vehicleCategoryId_fkey` FOREIGN KEY (`vehicleCategoryId`) REFERENCES `chauffeur_vehicle_categories`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
