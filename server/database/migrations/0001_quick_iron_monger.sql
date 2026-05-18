PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_tasks` (
	`id` text PRIMARY KEY NOT NULL,
	`userId` text NOT NULL,
	`sortKey` text NOT NULL,
	`title` text,
	`description` text,
	`date` text NOT NULL,
	`status` text NOT NULL,
	`priority` text DEFAULT 'medium' NOT NULL,
	`createdAt` text NOT NULL,
	`updatedAt` text NOT NULL,
	FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `__new_tasks`("id", "userId", "sortKey", "title", "description", "date", "status", "priority", "createdAt", "updatedAt") SELECT "id", "userId", "sortKey", "title", "description", "date", "status", "priority", "createdAt", "updatedAt" FROM `tasks`;--> statement-breakpoint
DROP TABLE `tasks`;--> statement-breakpoint
ALTER TABLE `__new_tasks` RENAME TO `tasks`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE TABLE `__new_users` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`githubId` integer,
	`googleId` text,
	`hashedPassword` text,
	`isEmailVerified` integer DEFAULT false NOT NULL,
	`createdAt` text NOT NULL,
	`updatedAt` text NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_users`("id", "email", "githubId", "googleId", "hashedPassword", "isEmailVerified", "createdAt", "updatedAt") SELECT "id", "email", "githubId", "googleId", "hashedPassword", "isEmailVerified", "createdAt", "updatedAt" FROM `users`;--> statement-breakpoint
DROP TABLE `users`;--> statement-breakpoint
ALTER TABLE `__new_users` RENAME TO `users`;--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);--> statement-breakpoint
CREATE UNIQUE INDEX `users_githubId_unique` ON `users` (`githubId`);--> statement-breakpoint
CREATE UNIQUE INDEX `users_googleId_unique` ON `users` (`googleId`);