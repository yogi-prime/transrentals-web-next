-- AlterTable
ALTER TABLE `bus_quotes` ADD COLUMN `advanceAmount` DOUBLE NOT NULL DEFAULT 0,
    ADD COLUMN `advancePercent` INTEGER NOT NULL DEFAULT 30;
