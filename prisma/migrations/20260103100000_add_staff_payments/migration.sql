-- CreateTable: Staff Payments for tracking salary payments
CREATE TABLE `staff_payments` (
    `id` VARCHAR(191) NOT NULL,
    `staffId` VARCHAR(191) NOT NULL,
    `vendorId` VARCHAR(191) NOT NULL,
    `month` INTEGER NOT NULL,
    `year` INTEGER NOT NULL,
    `workingDays` INTEGER NOT NULL,
    `presentDays` INTEGER NOT NULL,
    `absentDays` INTEGER NOT NULL,
    `leaveDays` INTEGER NOT NULL,
    `halfDays` INTEGER NOT NULL,
    `effectiveDays` DOUBLE NOT NULL,
    `baseSalary` DOUBLE NOT NULL,
    `grossSalary` DOUBLE NOT NULL,
    `deductions` DOUBLE NOT NULL,
    `netSalary` DOUBLE NOT NULL,
    `paymentStatus` VARCHAR(191) NOT NULL DEFAULT 'PENDING',
    `paymentMethod` VARCHAR(191) NULL,
    `paymentDate` DATETIME(3) NULL,
    `transactionId` VARCHAR(191) NULL,
    `remarks` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,
    `paidBy` VARCHAR(191) NULL,

    INDEX `staff_payments_vendorId_idx`(`vendorId`),
    INDEX `staff_payments_staffId_idx`(`staffId`),
    INDEX `staff_payments_month_year_idx`(`month`, `year`),
    INDEX `staff_payments_paymentStatus_idx`(`paymentStatus`),
    UNIQUE INDEX `staff_payments_staffId_month_year_key`(`staffId`, `month`, `year`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `staff_payments` ADD CONSTRAINT `staff_payments_staffId_fkey` FOREIGN KEY (`staffId`) REFERENCES `vendor_staff`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `staff_payments` ADD CONSTRAINT `staff_payments_vendorId_fkey` FOREIGN KEY (`vendorId`) REFERENCES `vendors`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
