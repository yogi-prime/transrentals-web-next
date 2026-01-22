-- CreateTable
CREATE TABLE `form_submissions` (
    `id` VARCHAR(191) NOT NULL,
    `formType` ENUM('BOOKING', 'CONTACT', 'CUSTOM_BOOKING', 'NEWSLETTER', 'CALLBACK', 'VENDOR', 'OTHER') NOT NULL,
    `formName` VARCHAR(191) NOT NULL,
    `pagePath` VARCHAR(191) NOT NULL,
    `pageTitle` VARCHAR(191) NULL,
    `sessionId` VARCHAR(191) NULL,
    `serviceType` VARCHAR(191) NULL,
    `pickupLocation` VARCHAR(191) NULL,
    `dropLocation` VARCHAR(191) NULL,
    `status` ENUM('SUBMITTED', 'FAILED', 'PENDING', 'CONVERTED') NOT NULL DEFAULT 'SUBMITTED',
    `errorMessage` TEXT NULL,
    `device` VARCHAR(191) NULL,
    `browser` VARCHAR(191) NULL,
    `os` VARCHAR(191) NULL,
    `referrer` VARCHAR(191) NULL,
    `utmSource` VARCHAR(191) NULL,
    `utmMedium` VARCHAR(191) NULL,
    `utmCampaign` VARCHAR(191) NULL,
    `timeToFill` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `form_submissions_formType_idx`(`formType`),
    INDEX `form_submissions_pagePath_idx`(`pagePath`),
    INDEX `form_submissions_createdAt_idx`(`createdAt`),
    INDEX `form_submissions_sessionId_idx`(`sessionId`),
    INDEX `form_submissions_status_idx`(`status`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `chat_interactions` (
    `id` VARCHAR(191) NOT NULL,
    `sessionId` VARCHAR(191) NOT NULL,
    `interactionType` ENUM('CHAT_OPENED', 'CHAT_CLOSED', 'MESSAGE_SENT', 'OPTION_SELECTED', 'BOOKING_STARTED', 'BOOKING_COMPLETED', 'KB_QUERY', 'HELP_REQUESTED') NOT NULL,
    `userMessage` TEXT NULL,
    `botResponse` TEXT NULL,
    `pagePath` VARCHAR(191) NOT NULL,
    `pageTitle` VARCHAR(191) NULL,
    `serviceType` VARCHAR(191) NULL,
    `serviceName` VARCHAR(191) NULL,
    `bookingStep` VARCHAR(191) NULL,
    `kbArticleId` VARCHAR(191) NULL,
    `kbSearchQuery` VARCHAR(191) NULL,
    `kbMatchScore` DOUBLE NULL,
    `outcome` ENUM('IN_PROGRESS', 'BOOKING_SUBMITTED', 'CONTACT_INFO_SHARED', 'ABANDONED', 'RESOLVED', 'ESCALATED') NOT NULL DEFAULT 'IN_PROGRESS',
    `device` VARCHAR(191) NULL,
    `browser` VARCHAR(191) NULL,
    `responseTime` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `chat_interactions_sessionId_idx`(`sessionId`),
    INDEX `chat_interactions_interactionType_idx`(`interactionType`),
    INDEX `chat_interactions_pagePath_idx`(`pagePath`),
    INDEX `chat_interactions_createdAt_idx`(`createdAt`),
    INDEX `chat_interactions_outcome_idx`(`outcome`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `click_events` (
    `id` VARCHAR(191) NOT NULL,
    `eventType` ENUM('BUTTON_CLICK', 'LINK_CLICK', 'CTA_CLICK', 'NAV_CLICK', 'FORM_SUBMIT', 'CHAT_OPEN', 'PHONE_CLICK', 'EMAIL_CLICK', 'SOCIAL_CLICK', 'DOWNLOAD_CLICK', 'VIDEO_PLAY', 'IMAGE_CLICK', 'SCROLL_DEPTH', 'OTHER') NOT NULL,
    `elementId` VARCHAR(191) NULL,
    `elementClass` VARCHAR(191) NULL,
    `elementText` VARCHAR(191) NULL,
    `pagePath` VARCHAR(191) NOT NULL,
    `pageTitle` VARCHAR(191) NULL,
    `sectionId` VARCHAR(191) NULL,
    `targetUrl` VARCHAR(191) NULL,
    `isExternal` BOOLEAN NOT NULL DEFAULT false,
    `sessionId` VARCHAR(191) NULL,
    `positionX` INTEGER NULL,
    `positionY` INTEGER NULL,
    `scrollDepth` INTEGER NULL,
    `device` VARCHAR(191) NULL,
    `browser` VARCHAR(191) NULL,
    `utmSource` VARCHAR(191) NULL,
    `utmMedium` VARCHAR(191) NULL,
    `utmCampaign` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `click_events_eventType_idx`(`eventType`),
    INDEX `click_events_pagePath_idx`(`pagePath`),
    INDEX `click_events_createdAt_idx`(`createdAt`),
    INDEX `click_events_sessionId_idx`(`sessionId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `web_vitals` (
    `id` VARCHAR(191) NOT NULL,
    `pagePath` VARCHAR(191) NOT NULL,
    `pageTitle` VARCHAR(191) NULL,
    `lcp` DOUBLE NULL,
    `fid` DOUBLE NULL,
    `cls` DOUBLE NULL,
    `fcp` DOUBLE NULL,
    `ttfb` DOUBLE NULL,
    `inp` DOUBLE NULL,
    `domLoad` DOUBLE NULL,
    `windowLoad` DOUBLE NULL,
    `resourceCount` INTEGER NULL,
    `resourceSize` INTEGER NULL,
    `connectionType` VARCHAR(191) NULL,
    `effectiveType` VARCHAR(191) NULL,
    `downlink` DOUBLE NULL,
    `rtt` INTEGER NULL,
    `device` VARCHAR(191) NULL,
    `browser` VARCHAR(191) NULL,
    `browserVersion` VARCHAR(191) NULL,
    `os` VARCHAR(191) NULL,
    `screenWidth` INTEGER NULL,
    `screenHeight` INTEGER NULL,
    `sessionId` VARCHAR(191) NULL,
    `lcpRating` ENUM('GOOD', 'NEEDS_IMPROVEMENT', 'POOR') NULL,
    `fidRating` ENUM('GOOD', 'NEEDS_IMPROVEMENT', 'POOR') NULL,
    `clsRating` ENUM('GOOD', 'NEEDS_IMPROVEMENT', 'POOR') NULL,
    `fcpRating` ENUM('GOOD', 'NEEDS_IMPROVEMENT', 'POOR') NULL,
    `inpRating` ENUM('GOOD', 'NEEDS_IMPROVEMENT', 'POOR') NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `web_vitals_pagePath_idx`(`pagePath`),
    INDEX `web_vitals_createdAt_idx`(`createdAt`),
    INDEX `web_vitals_lcpRating_idx`(`lcpRating`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `page_performance` (
    `id` VARCHAR(191) NOT NULL,
    `pagePath` VARCHAR(191) NOT NULL,
    `pageTitle` VARCHAR(191) NULL,
    `totalViews` INTEGER NOT NULL DEFAULT 0,
    `avgLcp` DOUBLE NULL,
    `avgFid` DOUBLE NULL,
    `avgCls` DOUBLE NULL,
    `avgFcp` DOUBLE NULL,
    `avgTtfb` DOUBLE NULL,
    `avgInp` DOUBLE NULL,
    `lcpGood` INTEGER NOT NULL DEFAULT 0,
    `lcpNeedsWork` INTEGER NOT NULL DEFAULT 0,
    `lcpPoor` INTEGER NOT NULL DEFAULT 0,
    `fidGood` INTEGER NOT NULL DEFAULT 0,
    `fidNeedsWork` INTEGER NOT NULL DEFAULT 0,
    `fidPoor` INTEGER NOT NULL DEFAULT 0,
    `clsGood` INTEGER NOT NULL DEFAULT 0,
    `clsNeedsWork` INTEGER NOT NULL DEFAULT 0,
    `clsPoor` INTEGER NOT NULL DEFAULT 0,
    `overallStatus` ENUM('HEALTHY', 'NEEDS_IMPROVEMENT', 'POOR', 'UNKNOWN') NOT NULL DEFAULT 'UNKNOWN',
    `issues` JSON NULL,
    `bounceRate` DOUBLE NULL,
    `avgTimeOnPage` INTEGER NULL,
    `exitRate` DOUBLE NULL,
    `lastMeasured` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `page_performance_pagePath_key`(`pagePath`),
    INDEX `page_performance_overallStatus_idx`(`overallStatus`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `analytics_summary` (
    `id` VARCHAR(191) NOT NULL,
    `date` DATE NOT NULL,
    `totalPageViews` INTEGER NOT NULL DEFAULT 0,
    `uniqueVisitors` INTEGER NOT NULL DEFAULT 0,
    `newVisitors` INTEGER NOT NULL DEFAULT 0,
    `returningVisitors` INTEGER NOT NULL DEFAULT 0,
    `avgSessionDuration` INTEGER NOT NULL DEFAULT 0,
    `avgPagesPerSession` DOUBLE NOT NULL DEFAULT 0,
    `bounceRate` DOUBLE NOT NULL DEFAULT 0,
    `totalFormViews` INTEGER NOT NULL DEFAULT 0,
    `totalFormStarts` INTEGER NOT NULL DEFAULT 0,
    `totalFormSubmissions` INTEGER NOT NULL DEFAULT 0,
    `formConversionRate` DOUBLE NOT NULL DEFAULT 0,
    `totalChatSessions` INTEGER NOT NULL DEFAULT 0,
    `totalChatMessages` INTEGER NOT NULL DEFAULT 0,
    `chatBookings` INTEGER NOT NULL DEFAULT 0,
    `chatConversionRate` DOUBLE NOT NULL DEFAULT 0,
    `totalClicks` INTEGER NOT NULL DEFAULT 0,
    `ctaClicks` INTEGER NOT NULL DEFAULT 0,
    `phoneClicks` INTEGER NOT NULL DEFAULT 0,
    `avgLcp` DOUBLE NULL,
    `avgFid` DOUBLE NULL,
    `avgCls` DOUBLE NULL,
    `pagesWithIssues` INTEGER NOT NULL DEFAULT 0,
    `topPages` JSON NULL,
    `topReferrers` JSON NULL,
    `topFormPages` JSON NULL,
    `topChatPages` JSON NULL,
    `mobileVisitors` INTEGER NOT NULL DEFAULT 0,
    `desktopVisitors` INTEGER NOT NULL DEFAULT 0,
    `tabletVisitors` INTEGER NOT NULL DEFAULT 0,
    `directTraffic` INTEGER NOT NULL DEFAULT 0,
    `organicTraffic` INTEGER NOT NULL DEFAULT 0,
    `referralTraffic` INTEGER NOT NULL DEFAULT 0,
    `socialTraffic` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `analytics_summary_date_key`(`date`),
    INDEX `analytics_summary_date_idx`(`date`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `active_sessions` (
    `id` VARCHAR(191) NOT NULL,
    `sessionId` VARCHAR(191) NOT NULL,
    `currentPage` VARCHAR(191) NOT NULL,
    `pageTitle` VARCHAR(191) NULL,
    `startTime` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `lastActivity` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `pageCount` INTEGER NOT NULL DEFAULT 1,
    `device` VARCHAR(191) NULL,
    `browser` VARCHAR(191) NULL,
    `os` VARCHAR(191) NULL,
    `country` VARCHAR(191) NULL,
    `city` VARCHAR(191) NULL,
    `referrer` VARCHAR(191) NULL,
    `utmSource` VARCHAR(191) NULL,
    `utmMedium` VARCHAR(191) NULL,
    `hasInteracted` BOOLEAN NOT NULL DEFAULT false,
    `hasChatted` BOOLEAN NOT NULL DEFAULT false,
    `hasSubmittedForm` BOOLEAN NOT NULL DEFAULT false,

    UNIQUE INDEX `active_sessions_sessionId_key`(`sessionId`),
    INDEX `active_sessions_lastActivity_idx`(`lastActivity`),
    INDEX `active_sessions_sessionId_idx`(`sessionId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `keyword_rankings` (
    `id` VARCHAR(191) NOT NULL,
    `keyword` VARCHAR(191) NOT NULL,
    `pagePath` VARCHAR(191) NOT NULL,
    `position` INTEGER NULL,
    `previousPosition` INTEGER NULL,
    `bestPosition` INTEGER NULL,
    `searchEngine` VARCHAR(191) NOT NULL DEFAULT 'google',
    `searchVolume` INTEGER NULL,
    `difficulty` INTEGER NULL,
    `cpc` DOUBLE NULL,
    `hasFeaturedSnippet` BOOLEAN NOT NULL DEFAULT false,
    `hasLocalPack` BOOLEAN NOT NULL DEFAULT false,
    `hasImagePack` BOOLEAN NOT NULL DEFAULT false,
    `hasVideoPack` BOOLEAN NOT NULL DEFAULT false,
    `hasPeopleAlsoAsk` BOOLEAN NOT NULL DEFAULT false,
    `isTracking` BOOLEAN NOT NULL DEFAULT true,
    `lastChecked` DATETIME(3) NULL,
    `checkFrequency` VARCHAR(191) NOT NULL DEFAULT 'daily',
    `rankHistory` JSON NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `keyword_rankings_keyword_idx`(`keyword`),
    INDEX `keyword_rankings_pagePath_idx`(`pagePath`),
    INDEX `keyword_rankings_position_idx`(`position`),
    UNIQUE INDEX `keyword_rankings_keyword_pagePath_searchEngine_key`(`keyword`, `pagePath`, `searchEngine`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `search_queries` (
    `id` VARCHAR(191) NOT NULL,
    `query` VARCHAR(191) NOT NULL,
    `pagePath` VARCHAR(191) NOT NULL,
    `impressions` INTEGER NOT NULL DEFAULT 0,
    `clicks` INTEGER NOT NULL DEFAULT 0,
    `ctr` DOUBLE NULL,
    `avgPosition` DOUBLE NULL,
    `date` DATE NOT NULL,
    `device` VARCHAR(191) NULL,
    `country` VARCHAR(191) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `search_queries_query_idx`(`query`),
    INDEX `search_queries_pagePath_idx`(`pagePath`),
    INDEX `search_queries_date_idx`(`date`),
    INDEX `search_queries_clicks_idx`(`clicks`),
    UNIQUE INDEX `search_queries_query_pagePath_date_device_key`(`query`, `pagePath`, `date`, `device`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `seo_audits` (
    `id` VARCHAR(191) NOT NULL,
    `pagePath` VARCHAR(191) NOT NULL,
    `pageTitle` VARCHAR(191) NULL,
    `lastAuditDate` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `overallScore` INTEGER NOT NULL DEFAULT 0,
    `technicalScore` INTEGER NOT NULL DEFAULT 0,
    `contentScore` INTEGER NOT NULL DEFAULT 0,
    `onPageScore` INTEGER NOT NULL DEFAULT 0,
    `hasTitle` BOOLEAN NOT NULL DEFAULT false,
    `titleLength` INTEGER NULL,
    `titleIssue` VARCHAR(191) NULL,
    `hasMetaDesc` BOOLEAN NOT NULL DEFAULT false,
    `metaDescLength` INTEGER NULL,
    `metaDescIssue` VARCHAR(191) NULL,
    `hasCanonical` BOOLEAN NOT NULL DEFAULT false,
    `canonicalUrl` VARCHAR(191) NULL,
    `hasH1` BOOLEAN NOT NULL DEFAULT false,
    `h1Count` INTEGER NOT NULL DEFAULT 0,
    `h1Text` VARCHAR(191) NULL,
    `h2Count` INTEGER NOT NULL DEFAULT 0,
    `h3Count` INTEGER NOT NULL DEFAULT 0,
    `wordCount` INTEGER NOT NULL DEFAULT 0,
    `readingTime` INTEGER NULL,
    `hasImages` BOOLEAN NOT NULL DEFAULT false,
    `imageCount` INTEGER NOT NULL DEFAULT 0,
    `imagesWithAlt` INTEGER NOT NULL DEFAULT 0,
    `imagesMissingAlt` INTEGER NOT NULL DEFAULT 0,
    `internalLinks` INTEGER NOT NULL DEFAULT 0,
    `externalLinks` INTEGER NOT NULL DEFAULT 0,
    `brokenLinks` INTEGER NOT NULL DEFAULT 0,
    `isIndexable` BOOLEAN NOT NULL DEFAULT true,
    `hasRobotsMeta` VARCHAR(191) NULL,
    `hasStructuredData` BOOLEAN NOT NULL DEFAULT false,
    `structuredDataTypes` JSON NULL,
    `hasOpenGraph` BOOLEAN NOT NULL DEFAULT false,
    `hasTwitterCard` BOOLEAN NOT NULL DEFAULT false,
    `isMobileFriendly` BOOLEAN NOT NULL DEFAULT true,
    `viewportMeta` BOOLEAN NOT NULL DEFAULT false,
    `pageSize` INTEGER NULL,
    `loadTime` DOUBLE NULL,
    `issues` JSON NULL,
    `warnings` JSON NULL,
    `passed` JSON NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `seo_audits_pagePath_key`(`pagePath`),
    INDEX `seo_audits_overallScore_idx`(`overallScore`),
    INDEX `seo_audits_lastAuditDate_idx`(`lastAuditDate`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `page_analytics` (
    `id` VARCHAR(191) NOT NULL,
    `pagePath` VARCHAR(191) NOT NULL,
    `date` DATE NOT NULL,
    `pageViews` INTEGER NOT NULL DEFAULT 0,
    `uniqueVisitors` INTEGER NOT NULL DEFAULT 0,
    `entrances` INTEGER NOT NULL DEFAULT 0,
    `exits` INTEGER NOT NULL DEFAULT 0,
    `bounces` INTEGER NOT NULL DEFAULT 0,
    `avgTimeOnPage` DOUBLE NULL,
    `scrollDepth25` INTEGER NOT NULL DEFAULT 0,
    `scrollDepth50` INTEGER NOT NULL DEFAULT 0,
    `scrollDepth75` INTEGER NOT NULL DEFAULT 0,
    `scrollDepth100` INTEGER NOT NULL DEFAULT 0,
    `formStarts` INTEGER NOT NULL DEFAULT 0,
    `formSubmissions` INTEGER NOT NULL DEFAULT 0,
    `chatOpened` INTEGER NOT NULL DEFAULT 0,
    `chatBookings` INTEGER NOT NULL DEFAULT 0,
    `ctaClicks` INTEGER NOT NULL DEFAULT 0,
    `phoneClicks` INTEGER NOT NULL DEFAULT 0,
    `directTraffic` INTEGER NOT NULL DEFAULT 0,
    `organicTraffic` INTEGER NOT NULL DEFAULT 0,
    `referralTraffic` INTEGER NOT NULL DEFAULT 0,
    `socialTraffic` INTEGER NOT NULL DEFAULT 0,
    `mobileViews` INTEGER NOT NULL DEFAULT 0,
    `desktopViews` INTEGER NOT NULL DEFAULT 0,
    `tabletViews` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `page_analytics_pagePath_idx`(`pagePath`),
    INDEX `page_analytics_date_idx`(`date`),
    INDEX `page_analytics_pageViews_idx`(`pageViews`),
    UNIQUE INDEX `page_analytics_pagePath_date_key`(`pagePath`, `date`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `competitor_tracking` (
    `id` VARCHAR(191) NOT NULL,
    `competitorDomain` VARCHAR(191) NOT NULL,
    `competitorName` VARCHAR(191) NULL,
    `keyword` VARCHAR(191) NOT NULL,
    `position` INTEGER NULL,
    `previousPosition` INTEGER NULL,
    `ourPosition` INTEGER NULL,
    `ourPage` VARCHAR(191) NULL,
    `positionGap` INTEGER NULL,
    `lastChecked` DATETIME(3) NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `competitor_tracking_keyword_idx`(`keyword`),
    INDEX `competitor_tracking_competitorDomain_idx`(`competitorDomain`),
    UNIQUE INDEX `competitor_tracking_competitorDomain_keyword_key`(`competitorDomain`, `keyword`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `backlinks` (
    `id` VARCHAR(191) NOT NULL,
    `sourceUrl` VARCHAR(191) NOT NULL,
    `sourceDomain` VARCHAR(191) NOT NULL,
    `targetUrl` VARCHAR(191) NOT NULL,
    `anchorText` VARCHAR(191) NULL,
    `isDoFollow` BOOLEAN NOT NULL DEFAULT true,
    `isNoFollow` BOOLEAN NOT NULL DEFAULT false,
    `domainAuthority` INTEGER NULL,
    `pageAuthority` INTEGER NULL,
    `spamScore` INTEGER NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `lastChecked` DATETIME(3) NULL,
    `firstSeen` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `backlinks_sourceDomain_idx`(`sourceDomain`),
    INDEX `backlinks_targetUrl_idx`(`targetUrl`),
    INDEX `backlinks_domainAuthority_idx`(`domainAuthority`),
    UNIQUE INDEX `backlinks_sourceUrl_targetUrl_key`(`sourceUrl`, `targetUrl`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fleet_categories` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `description` TEXT NULL,
    `icon` VARCHAR(191) NULL,
    `displayOrder` INTEGER NOT NULL DEFAULT 0,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `specFields` JSON NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `fleet_categories_name_key`(`name`),
    UNIQUE INDEX `fleet_categories_slug_key`(`slug`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fleet_types` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `categoryId` VARCHAR(191) NOT NULL,
    `description` VARCHAR(191) NULL,
    `displayOrder` INTEGER NOT NULL DEFAULT 0,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `fleet_types_categoryId_idx`(`categoryId`),
    UNIQUE INDEX `fleet_types_slug_categoryId_key`(`slug`, `categoryId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fleet` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `brand` VARCHAR(191) NOT NULL,
    `categoryId` VARCHAR(191) NOT NULL,
    `typeId` VARCHAR(191) NULL,
    `vehicleType` VARCHAR(191) NOT NULL,
    `basePrice` DOUBLE NOT NULL,
    `description` TEXT NULL,
    `shortDesc` VARCHAR(191) NULL,
    `specs` JSON NULL,
    `features` JSON NULL,
    `primaryImage` VARCHAR(191) NULL,
    `images` JSON NULL,
    `availabilityType` ENUM('ALL_INDIA', 'SPECIFIC_LOCATIONS') NOT NULL DEFAULT 'ALL_INDIA',
    `seoKeywords` JSON NULL,
    `metaTitle` VARCHAR(191) NULL,
    `metaDescription` TEXT NULL,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `isFeatured` BOOLEAN NOT NULL DEFAULT false,
    `priority` INTEGER NOT NULL DEFAULT 5,
    `viewCount` INTEGER NOT NULL DEFAULT 0,
    `bookingCount` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `fleet_slug_key`(`slug`),
    INDEX `fleet_slug_idx`(`slug`),
    INDEX `fleet_categoryId_idx`(`categoryId`),
    INDEX `fleet_typeId_idx`(`typeId`),
    INDEX `fleet_isActive_idx`(`isActive`),
    INDEX `fleet_isFeatured_idx`(`isFeatured`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fleet_locations` (
    `id` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,
    `state` VARCHAR(191) NOT NULL,
    `stateCode` VARCHAR(191) NULL,
    `tier` INTEGER NOT NULL DEFAULT 2,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `displayOrder` INTEGER NOT NULL DEFAULT 0,
    `latitude` DOUBLE NULL,
    `longitude` DOUBLE NULL,
    `timezone` VARCHAR(191) NULL DEFAULT 'Asia/Kolkata',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `fleet_locations_slug_key`(`slug`),
    INDEX `fleet_locations_slug_idx`(`slug`),
    INDEX `fleet_locations_state_idx`(`state`),
    INDEX `fleet_locations_tier_idx`(`tier`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fleet_location_rates` (
    `id` VARCHAR(191) NOT NULL,
    `fleetId` VARCHAR(191) NOT NULL,
    `locationId` VARCHAR(191) NOT NULL,
    `dailyRate` DOUBLE NOT NULL,
    `weeklyRate` DOUBLE NULL,
    `monthlyRate` DOUBLE NULL,
    `kmLimit` INTEGER NOT NULL DEFAULT 100,
    `extraKmRate` DOUBLE NOT NULL DEFAULT 5,
    `securityDeposit` DOUBLE NOT NULL DEFAULT 2000,
    `isActive` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `fleet_location_rates_fleetId_idx`(`fleetId`),
    INDEX `fleet_location_rates_locationId_idx`(`locationId`),
    UNIQUE INDEX `fleet_location_rates_fleetId_locationId_key`(`fleetId`, `locationId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fleet_availability` (
    `id` VARCHAR(191) NOT NULL,
    `fleetId` VARCHAR(191) NOT NULL,
    `locationId` VARCHAR(191) NOT NULL,
    `isAvailable` BOOLEAN NOT NULL DEFAULT true,
    `quantity` INTEGER NOT NULL DEFAULT 1,
    `notes` TEXT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `fleet_availability_fleetId_idx`(`fleetId`),
    INDEX `fleet_availability_locationId_idx`(`locationId`),
    UNIQUE INDEX `fleet_availability_fleetId_locationId_key`(`fleetId`, `locationId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `crawl_data` (
    `id` VARCHAR(191) NOT NULL,
    `crawlDate` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `totalPages` INTEGER NOT NULL DEFAULT 0,
    `indexedPages` INTEGER NOT NULL DEFAULT 0,
    `nonIndexedPages` INTEGER NOT NULL DEFAULT 0,
    `errorPages` INTEGER NOT NULL DEFAULT 0,
    `htmlPages` INTEGER NOT NULL DEFAULT 0,
    `pdfPages` INTEGER NOT NULL DEFAULT 0,
    `imagePages` INTEGER NOT NULL DEFAULT 0,
    `status200` INTEGER NOT NULL DEFAULT 0,
    `status301` INTEGER NOT NULL DEFAULT 0,
    `status302` INTEGER NOT NULL DEFAULT 0,
    `status404` INTEGER NOT NULL DEFAULT 0,
    `status500` INTEGER NOT NULL DEFAULT 0,
    `duplicateTitles` INTEGER NOT NULL DEFAULT 0,
    `duplicateDescriptions` INTEGER NOT NULL DEFAULT 0,
    `missingTitles` INTEGER NOT NULL DEFAULT 0,
    `missingDescriptions` INTEGER NOT NULL DEFAULT 0,
    `missingH1` INTEGER NOT NULL DEFAULT 0,
    `brokenLinks` INTEGER NOT NULL DEFAULT 0,
    `slowPages` INTEGER NOT NULL DEFAULT 0,
    `issues` JSON NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `crawl_data_crawlDate_idx`(`crawlDate`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `fleet_types` ADD CONSTRAINT `fleet_types_categoryId_fkey` FOREIGN KEY (`categoryId`) REFERENCES `fleet_categories`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fleet` ADD CONSTRAINT `fleet_categoryId_fkey` FOREIGN KEY (`categoryId`) REFERENCES `fleet_categories`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fleet` ADD CONSTRAINT `fleet_typeId_fkey` FOREIGN KEY (`typeId`) REFERENCES `fleet_types`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fleet_location_rates` ADD CONSTRAINT `fleet_location_rates_fleetId_fkey` FOREIGN KEY (`fleetId`) REFERENCES `fleet`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fleet_location_rates` ADD CONSTRAINT `fleet_location_rates_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `fleet_locations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fleet_availability` ADD CONSTRAINT `fleet_availability_fleetId_fkey` FOREIGN KEY (`fleetId`) REFERENCES `fleet`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fleet_availability` ADD CONSTRAINT `fleet_availability_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `fleet_locations`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
