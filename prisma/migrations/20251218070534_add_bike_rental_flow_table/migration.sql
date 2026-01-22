-- AlterTable
ALTER TABLE `bike_bookings` ADD COLUMN `actualReturnDate` DATETIME(3) NULL,
    ADD COLUMN `advanceAmount` DOUBLE NULL,
    ADD COLUMN `advancePaymentDate` DATETIME(3) NULL,
    ADD COLUMN `advancePaymentProof` VARCHAR(191) NULL,
    ADD COLUMN `advancePaymentRef` VARCHAR(191) NULL,
    ADD COLUMN `advancePaymentVerified` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `advanceVerifiedAt` DATETIME(3) NULL,
    ADD COLUMN `advanceVerifiedBy` VARCHAR(191) NULL,
    ADD COLUMN `damageCharges` DOUBLE NULL,
    ADD COLUMN `finalPaymentAmount` DOUBLE NULL,
    ADD COLUMN `finalPaymentAt` DATETIME(3) NULL,
    ADD COLUMN `finalPaymentMethod` VARCHAR(191) NULL,
    ADD COLUMN `finalPaymentRef` VARCHAR(191) NULL,
    ADD COLUMN `finalPaymentVerified` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `lateFeeAmount` DOUBLE NULL,
    ADD COLUMN `refundAmount` DOUBLE NULL,
    ADD COLUMN `tripEndOtp` VARCHAR(191) NULL,
    ADD COLUMN `tripEndVerifiedAt` DATETIME(3) NULL,
    ADD COLUMN `tripOtpVerified` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `tripOtpVerifiedAt` DATETIME(3) NULL,
    ADD COLUMN `tripStartOtp` VARCHAR(191) NULL,
    ADD COLUMN `tripStartOtpExpiry` DATETIME(3) NULL,
    ADD COLUMN `tripStartOtpSentAt` DATETIME(3) NULL,
    MODIFY `status` ENUM('PENDING_PAYMENT', 'PAYMENT_SUBMITTED', 'PAYMENT_VERIFIED', 'PENDING_VENDOR', 'BROADCASTED', 'ACCEPTED', 'READY_FOR_PICKUP', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'EXPIRED', 'REFUNDED') NOT NULL DEFAULT 'PENDING_PAYMENT';

-- CreateTable
CREATE TABLE `bank_details` (
    `id` VARCHAR(191) NOT NULL,
    `accountHolderName` VARCHAR(191) NOT NULL,
    `accountNumber` VARCHAR(191) NOT NULL,
    `ifscCode` VARCHAR(191) NOT NULL,
    `bankName` VARCHAR(191) NOT NULL,
    `branchName` VARCHAR(191) NULL,
    `accountType` VARCHAR(191) NOT NULL DEFAULT 'SAVINGS',
    `upiId` VARCHAR(191) NULL,
    `upiQrCode` VARCHAR(191) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `isPrimary` BOOLEAN NOT NULL DEFAULT false,
    `displayOrder` INTEGER NOT NULL DEFAULT 0,
    `serviceId` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `bank_details_isActive_idx`(`isActive`),
    INDEX `bank_details_isPrimary_idx`(`isPrimary`),
    INDEX `bank_details_serviceId_idx`(`serviceId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `helpdesk_tickets` (
    `id` VARCHAR(191) NOT NULL,
    `ticketNo` VARCHAR(191) NOT NULL,
    `customerId` VARCHAR(191) NULL,
    `heading` VARCHAR(191) NOT NULL,
    `problem` TEXT NOT NULL,
    `bookingId` VARCHAR(191) NULL,
    `bookingType` VARCHAR(191) NULL,
    `status` ENUM('OPEN', 'PENDING', 'IN_PROGRESS', 'RESOLVED', 'CLOSED') NOT NULL DEFAULT 'OPEN',
    `priority` VARCHAR(191) NOT NULL DEFAULT 'NORMAL',
    `images` TEXT NULL,
    `resolvedBy` VARCHAR(191) NULL,
    `resolvedAt` DATETIME(3) NULL,
    `resolution` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `helpdesk_tickets_ticketNo_key`(`ticketNo`),
    INDEX `helpdesk_tickets_customerId_idx`(`customerId`),
    INDEX `helpdesk_tickets_status_idx`(`status`),
    INDEX `helpdesk_tickets_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `bank_details` ADD CONSTRAINT `bank_details_serviceId_fkey` FOREIGN KEY (`serviceId`) REFERENCES `services`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `helpdesk_tickets` ADD CONSTRAINT `helpdesk_tickets_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `customers`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
