-- CreateTable
CREATE TABLE `vendor_staff` (
    `id` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `phone` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NULL,
    `address` TEXT NULL,
    `city` VARCHAR(191) NULL,
    `state` VARCHAR(191) NULL,
    `pincode` VARCHAR(191) NULL,
    `dateOfBirth` DATETIME(3) NULL,
    `joiningDate` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `profilePhoto` VARCHAR(191) NULL,
    `role` ENUM('DRIVER', 'HELPER', 'MECHANIC', 'SUPERVISOR', 'OFFICE_STAFF') NOT NULL DEFAULT 'DRIVER',
    `status` ENUM('ACTIVE', 'ON_LEAVE', 'INACTIVE', 'TERMINATED') NOT NULL DEFAULT 'ACTIVE',
    `aadharNumber` VARCHAR(191) NULL,
    `aadharDocument` VARCHAR(191) NULL,
    `panNumber` VARCHAR(191) NULL,
    `panDocument` VARCHAR(191) NULL,
    `licenseNumber` VARCHAR(191) NULL,
    `licenseType` VARCHAR(191) NULL,
    `licenseExpiry` DATETIME(3) NULL,
    `licenseDocument` VARCHAR(191) NULL,
    `bankName` VARCHAR(191) NULL,
    `accountNumber` VARCHAR(191) NULL,
    `ifscCode` VARCHAR(191) NULL,
    `accountHolderName` VARCHAR(191) NULL,
    `salary` DOUBLE NOT NULL DEFAULT 0,
    `emergencyContact` VARCHAR(191) NULL,
    `emergencyPhone` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `vendor_staff_vendorId_idx`(`vendorId`),
    INDEX `vendor_staff_role_idx`(`role`),
    INDEX `vendor_staff_status_idx`(`status`),
    UNIQUE INDEX `vendor_staff_vendorId_phone_key`(`vendorId`, `phone`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `staff_attendance` (
    `id` VARCHAR(191) NOT NULL,
    `staffId` VARCHAR(191) NOT NULL,
    `date` DATE NOT NULL,
    `status` ENUM('PRESENT', 'ABSENT', 'LEAVE', 'HALF_DAY') NOT NULL DEFAULT 'PRESENT',
    `checkIn` VARCHAR(191) NULL,
    `checkOut` VARCHAR(191) NULL,
    `leaveType` VARCHAR(191) NULL,
    `leaveReason` TEXT NULL,
    `notes` TEXT NULL,
    `markedBy` VARCHAR(191) NULL,
    `markedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `staff_attendance_staffId_idx`(`staffId`),
    INDEX `staff_attendance_date_idx`(`date`),
    INDEX `staff_attendance_status_idx`(`status`),
    UNIQUE INDEX `staff_attendance_staffId_date_key`(`staffId`, `date`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `vendor_staff` ADD CONSTRAINT `vendor_staff_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `staff_attendance` ADD CONSTRAINT `staff_attendance_staffId_fkey` FOREIGN KEY (`staffId`) REFERENCES `vendor_staff`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
