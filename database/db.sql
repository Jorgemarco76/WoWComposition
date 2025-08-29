-- mysql://root:@:/

-- YWKJJEGmBgIQBWlpvTgqtMuREhqQoowU
-- nozomi.proxy.rlwy.net
-- 40207
-- railway
--turbopack

CREATE TABLE `composiciones` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `user_id` text NOT NULL,
  `nombre` text,
  `expansion` text,
  `comp_data` json DEFAULT NULL,
  `create` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `id` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;