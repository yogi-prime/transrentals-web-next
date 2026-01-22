-- DropIndex
DROP INDEX `brands_name_key` ON `brands`;

-- AlterTable
ALTER TABLE `bike_bookings` ADD COLUMN `lastPaymentError` TEXT NULL,
    ADD COLUMN `notifiedVendorIds` JSON NULL,
    ADD COLUMN `paymentAttempts` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `razorpayOrderId` VARCHAR(191) NULL,
    ADD COLUMN `razorpayPaymentId` VARCHAR(191) NULL,
    ADD COLUMN `razorpaySignature` VARCHAR(191) NULL,
    ADD COLUMN `requestedModelId` VARCHAR(191) NULL,
    ADD COLUMN `version` INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE `brands` ADD COLUMN `serviceId` VARCHAR(191) NULL;

-- CreateIndex
CREATE INDEX `bike_bookings_requestedModelId_idx` ON `bike_bookings`(`requestedModelId`);

-- CreateIndex
CREATE INDEX `bike_bookings_version_idx` ON `bike_bookings`(`version`);

-- CreateIndex
CREATE INDEX `brands_serviceId_idx` ON `brands`(`serviceId`);

-- CreateIndex
CREATE INDEX `brands_name_idx` ON `brands`(`name`);

-- AddForeignKey
ALTER TABLE `brands` ADD CONSTRAINT `brands_serviceId_fkey` FOREIGN KEY (`serviceId`) REFERENCES `services`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `bike_bookings` ADD CONSTRAINT `bike_bookings_requestedModelId_fkey` FOREIGN KEY (`requestedModelId`) REFERENCES `vehicle_models`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
