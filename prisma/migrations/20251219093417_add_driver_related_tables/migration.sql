/*
  Warnings:

  - A unique constraint covering the columns `[email]` on the table `vendor_staff` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `vendor_staff` ADD COLUMN `password` VARCHAR(191) NULL;

-- CreateIndex
CREATE UNIQUE INDEX `vendor_staff_email_key` ON `vendor_staff`(`email`);

-- CreateIndex
CREATE INDEX `vendor_staff_email_idx` ON `vendor_staff`(`email`);
