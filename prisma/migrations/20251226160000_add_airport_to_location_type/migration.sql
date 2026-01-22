-- Add AIRPORT to LocationType enum
ALTER TABLE `locations` MODIFY COLUMN `type` ENUM('COUNTRY', 'STATE', 'CITY', 'AREA', 'AIRPORT') NOT NULL;
