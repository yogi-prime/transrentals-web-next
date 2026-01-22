-- CreateTable: BikeQuoteRequest
CREATE TABLE `bike_quote_requests` (
    `id` VARCHAR(191) NOT NULL,
    `request_number` VARCHAR(191) NOT NULL,
    `customer_id` VARCHAR(191) NULL,
    `customer_name` VARCHAR(191) NOT NULL,
    `customer_email` VARCHAR(191) NOT NULL,
    `customer_phone` VARCHAR(191) NOT NULL,
    `vehicle_model_id` VARCHAR(191) NULL,
    `vehicle_model_name` VARCHAR(191) NULL,
    `vehicle_brand` VARCHAR(191) NULL,
    `vehicle_category` VARCHAR(191) NULL,
    `vehicle_category_name` VARCHAR(191) NULL,
    `location_id` VARCHAR(191) NOT NULL,
    `location_name` VARCHAR(191) NOT NULL,
    `pickup_date` DATETIME(3) NOT NULL,
    `pickup_time` VARCHAR(191) NULL,
    `drop_date` DATETIME(3) NOT NULL,
    `drop_time` VARCHAR(191) NULL,
    `total_days` INTEGER NOT NULL DEFAULT 1,
    `helmets_required` INTEGER NULL DEFAULT 1,
    `customer_notes` TEXT NULL,
    `license_number` VARCHAR(191) NULL,
    `budget_min` DOUBLE NULL,
    `budget_max` DOUBLE NULL,
    `status` ENUM('PENDING', 'QUOTES_RECEIVED', 'QUOTE_ACCEPTED', 'BOOKING_CONFIRMED', 'CANCELLED', 'EXPIRED') NOT NULL DEFAULT 'PENDING',
    `total_quotes_received` INTEGER NOT NULL DEFAULT 0,
    `accepted_quote_id` VARCHAR(191) NULL,
    `quotes_open_till` DATETIME(3) NULL,
    `expires_at` DATETIME(3) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `bike_quote_requests_request_number_key`(`request_number`),
    UNIQUE INDEX `bike_quote_requests_accepted_quote_id_key`(`accepted_quote_id`),
    INDEX `bike_quote_requests_customer_id_idx`(`customer_id`),
    INDEX `bike_quote_requests_location_id_idx`(`location_id`),
    INDEX `bike_quote_requests_status_idx`(`status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable: BikeQuote
CREATE TABLE `bike_quotes` (
    `id` VARCHAR(191) NOT NULL,
    `quote_number` VARCHAR(191) NOT NULL,
    `request_id` VARCHAR(191) NOT NULL,
    `vendor_id` VARCHAR(191) NOT NULL,
    `vendor_fleet_id` VARCHAR(191) NULL,
    `vehicle_model_id` VARCHAR(191) NULL,
    `vehicle_name` VARCHAR(191) NOT NULL,
    `vehicle_brand` VARCHAR(191) NULL,
    `vehicle_category` VARCHAR(191) NULL,
    `registration_number` VARCHAR(191) NULL,
    `vehicle_year` INTEGER NULL,
    `vehicle_images` JSON NULL,
    `vehicle_features` JSON NULL,
    `daily_rate` DOUBLE NOT NULL,
    `total_amount` DOUBLE NOT NULL,
    `gst_amount` DOUBLE NULL DEFAULT 0,
    `security_deposit` DOUBLE NOT NULL DEFAULT 0,
    `grand_total` DOUBLE NOT NULL,
    `advance_percent` INTEGER NOT NULL DEFAULT 30,
    `advance_amount` DOUBLE NOT NULL,
    `helmets_included` INTEGER NULL DEFAULT 1,
    `km_limit_per_day` INTEGER NULL,
    `extra_km_charge` DOUBLE NULL,
    `inclusions` JSON NULL,
    `exclusions` JSON NULL,
    `terms_conditions` JSON NULL,
    `vendor_message` TEXT NULL,
    `valid_till` DATETIME(3) NOT NULL,
    `validity_days` INTEGER NOT NULL DEFAULT 3,
    `status` ENUM('DRAFT', 'SENT', 'VIEWED', 'ACCEPTED', 'REJECTED', 'EXPIRED', 'WITHDRAWN') NOT NULL DEFAULT 'SENT',
    `view_count` INTEGER NOT NULL DEFAULT 0,
    `sent_at` DATETIME(3) NULL,
    `viewed_at` DATETIME(3) NULL,
    `responded_at` DATETIME(3) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `bike_quotes_quote_number_key`(`quote_number`),
    INDEX `bike_quotes_request_id_idx`(`request_id`),
    INDEX `bike_quotes_vendor_id_idx`(`vendor_id`),
    INDEX `bike_quotes_status_idx`(`status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable: SelfDriveQuoteRequest
CREATE TABLE `self_drive_quote_requests` (
    `id` VARCHAR(191) NOT NULL,
    `request_number` VARCHAR(191) NOT NULL,
    `customer_id` VARCHAR(191) NULL,
    `customer_name` VARCHAR(191) NOT NULL,
    `customer_email` VARCHAR(191) NOT NULL,
    `customer_phone` VARCHAR(191) NOT NULL,
    `vehicle_model_id` VARCHAR(191) NULL,
    `vehicle_model_name` VARCHAR(191) NULL,
    `vehicle_brand` VARCHAR(191) NULL,
    `vehicle_category` VARCHAR(191) NULL,
    `vehicle_category_name` VARCHAR(191) NULL,
    `vehicle_type` VARCHAR(191) NULL,
    `transmission` VARCHAR(191) NULL,
    `fuel_type` VARCHAR(191) NULL,
    `min_seats` INTEGER NULL,
    `location_id` VARCHAR(191) NOT NULL,
    `location_name` VARCHAR(191) NOT NULL,
    `pickup_address` TEXT NULL,
    `drop_address` TEXT NULL,
    `pickup_date` DATETIME(3) NOT NULL,
    `pickup_time` VARCHAR(191) NULL,
    `drop_date` DATETIME(3) NOT NULL,
    `drop_time` VARCHAR(191) NULL,
    `total_days` INTEGER NOT NULL DEFAULT 1,
    `is_delivery_requested` BOOLEAN NOT NULL DEFAULT false,
    `customer_notes` TEXT NULL,
    `license_number` VARCHAR(191) NULL,
    `budget_min` DOUBLE NULL,
    `budget_max` DOUBLE NULL,
    `status` ENUM('PENDING', 'QUOTES_RECEIVED', 'QUOTE_ACCEPTED', 'BOOKING_CONFIRMED', 'CANCELLED', 'EXPIRED') NOT NULL DEFAULT 'PENDING',
    `total_quotes_received` INTEGER NOT NULL DEFAULT 0,
    `accepted_quote_id` VARCHAR(191) NULL,
    `quotes_open_till` DATETIME(3) NULL,
    `expires_at` DATETIME(3) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `self_drive_quote_requests_request_number_key`(`request_number`),
    UNIQUE INDEX `self_drive_quote_requests_accepted_quote_id_key`(`accepted_quote_id`),
    INDEX `self_drive_quote_requests_customer_id_idx`(`customer_id`),
    INDEX `self_drive_quote_requests_location_id_idx`(`location_id`),
    INDEX `self_drive_quote_requests_status_idx`(`status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable: SelfDriveQuote
CREATE TABLE `self_drive_quotes` (
    `id` VARCHAR(191) NOT NULL,
    `quote_number` VARCHAR(191) NOT NULL,
    `request_id` VARCHAR(191) NOT NULL,
    `vendor_id` VARCHAR(191) NOT NULL,
    `vendor_fleet_id` VARCHAR(191) NULL,
    `vehicle_model_id` VARCHAR(191) NULL,
    `vehicle_name` VARCHAR(191) NOT NULL,
    `vehicle_brand` VARCHAR(191) NULL,
    `vehicle_category` VARCHAR(191) NULL,
    `vehicle_type` VARCHAR(191) NULL,
    `transmission` VARCHAR(191) NULL,
    `fuel_type` VARCHAR(191) NULL,
    `seats` INTEGER NULL,
    `registration_number` VARCHAR(191) NULL,
    `vehicle_year` INTEGER NULL,
    `vehicle_images` JSON NULL,
    `vehicle_features` JSON NULL,
    `daily_rate` DOUBLE NOT NULL,
    `base_amount` DOUBLE NOT NULL,
    `gst_amount` DOUBLE NULL DEFAULT 0,
    `platform_fee` DOUBLE NULL DEFAULT 99,
    `security_deposit` DOUBLE NOT NULL DEFAULT 0,
    `grand_total` DOUBLE NOT NULL,
    `km_limit_per_day` INTEGER NULL DEFAULT 200,
    `extra_km_rate` DOUBLE NULL DEFAULT 10,
    `delivery_charges` DOUBLE NULL DEFAULT 0,
    `pickup_charges` DOUBLE NULL DEFAULT 0,
    `advance_percent` INTEGER NOT NULL DEFAULT 30,
    `advance_amount` DOUBLE NOT NULL,
    `inclusions` JSON NULL,
    `exclusions` JSON NULL,
    `terms_conditions` JSON NULL,
    `vendor_message` TEXT NULL,
    `valid_till` DATETIME(3) NOT NULL,
    `validity_days` INTEGER NOT NULL DEFAULT 3,
    `status` ENUM('DRAFT', 'SENT', 'VIEWED', 'ACCEPTED', 'REJECTED', 'EXPIRED', 'WITHDRAWN') NOT NULL DEFAULT 'SENT',
    `view_count` INTEGER NOT NULL DEFAULT 0,
    `sent_at` DATETIME(3) NULL,
    `viewed_at` DATETIME(3) NULL,
    `responded_at` DATETIME(3) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `self_drive_quotes_quote_number_key`(`quote_number`),
    INDEX `self_drive_quotes_request_id_idx`(`request_id`),
    INDEX `self_drive_quotes_vendor_id_idx`(`vendor_id`),
    INDEX `self_drive_quotes_status_idx`(`status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Add quote reference columns to BikeBooking
ALTER TABLE `bike_bookings` ADD COLUMN `quote_request_id` VARCHAR(191) NULL;
ALTER TABLE `bike_bookings` ADD COLUMN `accepted_quote_id` VARCHAR(191) NULL;

-- Add quote reference columns to CarBooking (for self-drive)
ALTER TABLE `car_bookings` ADD COLUMN `quote_request_id` VARCHAR(191) NULL;
ALTER TABLE `car_bookings` ADD COLUMN `accepted_quote_id` VARCHAR(191) NULL;

-- Add unique constraints for quote references
ALTER TABLE `bike_bookings` ADD UNIQUE INDEX `bike_bookings_quote_request_id_key`(`quote_request_id`);
ALTER TABLE `bike_bookings` ADD UNIQUE INDEX `bike_bookings_accepted_quote_id_key`(`accepted_quote_id`);
ALTER TABLE `car_bookings` ADD UNIQUE INDEX `car_bookings_quote_request_id_key`(`quote_request_id`);
ALTER TABLE `car_bookings` ADD UNIQUE INDEX `car_bookings_accepted_quote_id_key`(`accepted_quote_id`);

-- Add foreign keys for BikeQuoteRequest
ALTER TABLE `bike_quote_requests` ADD CONSTRAINT `bike_quote_requests_customer_id_fkey` FOREIGN KEY (`customer_id`) REFERENCES `customers`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE `bike_quote_requests` ADD CONSTRAINT `bike_quote_requests_location_id_fkey` FOREIGN KEY (`location_id`) REFERENCES `locations`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE `bike_quote_requests` ADD CONSTRAINT `bike_quote_requests_vehicle_model_id_fkey` FOREIGN KEY (`vehicle_model_id`) REFERENCES `vehicle_models`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- Add foreign keys for BikeQuote
ALTER TABLE `bike_quotes` ADD CONSTRAINT `bike_quotes_request_id_fkey` FOREIGN KEY (`request_id`) REFERENCES `bike_quote_requests`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE `bike_quotes` ADD CONSTRAINT `bike_quotes_vendor_id_fkey` FOREIGN KEY (`vendor_id`) REFERENCES `vendors`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE `bike_quotes` ADD CONSTRAINT `bike_quotes_vendor_fleet_id_fkey` FOREIGN KEY (`vendor_fleet_id`) REFERENCES `vendor_fleets`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE `bike_quotes` ADD CONSTRAINT `bike_quotes_vehicle_model_id_fkey` FOREIGN KEY (`vehicle_model_id`) REFERENCES `vehicle_models`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- Add foreign keys for SelfDriveQuoteRequest
ALTER TABLE `self_drive_quote_requests` ADD CONSTRAINT `self_drive_quote_requests_customer_id_fkey` FOREIGN KEY (`customer_id`) REFERENCES `customers`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE `self_drive_quote_requests` ADD CONSTRAINT `self_drive_quote_requests_location_id_fkey` FOREIGN KEY (`location_id`) REFERENCES `locations`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE `self_drive_quote_requests` ADD CONSTRAINT `self_drive_quote_requests_vehicle_model_id_fkey` FOREIGN KEY (`vehicle_model_id`) REFERENCES `vehicle_models`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- Add foreign keys for SelfDriveQuote
ALTER TABLE `self_drive_quotes` ADD CONSTRAINT `self_drive_quotes_request_id_fkey` FOREIGN KEY (`request_id`) REFERENCES `self_drive_quote_requests`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE `self_drive_quotes` ADD CONSTRAINT `self_drive_quotes_vendor_id_fkey` FOREIGN KEY (`vendor_id`) REFERENCES `vendors`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE `self_drive_quotes` ADD CONSTRAINT `self_drive_quotes_vendor_fleet_id_fkey` FOREIGN KEY (`vendor_fleet_id`) REFERENCES `vendor_fleets`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE `self_drive_quotes` ADD CONSTRAINT `self_drive_quotes_vehicle_model_id_fkey` FOREIGN KEY (`vehicle_model_id`) REFERENCES `vehicle_models`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- Add foreign keys for accepted quotes in requests
ALTER TABLE `bike_quote_requests` ADD CONSTRAINT `bike_quote_requests_accepted_quote_id_fkey` FOREIGN KEY (`accepted_quote_id`) REFERENCES `bike_quotes`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE `self_drive_quote_requests` ADD CONSTRAINT `self_drive_quote_requests_accepted_quote_id_fkey` FOREIGN KEY (`accepted_quote_id`) REFERENCES `self_drive_quotes`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- Add foreign keys for booking quote references
ALTER TABLE `bike_bookings` ADD CONSTRAINT `bike_bookings_quote_request_id_fkey` FOREIGN KEY (`quote_request_id`) REFERENCES `bike_quote_requests`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE `bike_bookings` ADD CONSTRAINT `bike_bookings_accepted_quote_id_fkey` FOREIGN KEY (`accepted_quote_id`) REFERENCES `bike_quotes`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE `car_bookings` ADD CONSTRAINT `car_bookings_quote_request_id_fkey` FOREIGN KEY (`quote_request_id`) REFERENCES `self_drive_quote_requests`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE `car_bookings` ADD CONSTRAINT `car_bookings_accepted_quote_id_fkey` FOREIGN KEY (`accepted_quote_id`) REFERENCES `self_drive_quotes`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
