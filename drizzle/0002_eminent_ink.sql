ALTER TABLE `hero_slides` MODIFY COLUMN `targetSegments` json;--> statement-breakpoint
ALTER TABLE `product_variants` MODIFY COLUMN `images` json;--> statement-breakpoint
ALTER TABLE `products` MODIFY COLUMN `images` json;--> statement-breakpoint
ALTER TABLE `products` MODIFY COLUMN `tags` json;--> statement-breakpoint
ALTER TABLE `products` MODIFY COLUMN `collections` json;--> statement-breakpoint
ALTER TABLE `promotions` MODIFY COLUMN `segments` json;--> statement-breakpoint
ALTER TABLE `promotions` MODIFY COLUMN `applicableProducts` json;--> statement-breakpoint
ALTER TABLE `promotions` MODIFY COLUMN `applicableCategories` json;