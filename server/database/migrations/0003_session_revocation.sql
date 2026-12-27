CREATE TABLE `revokedSessions` (
	`id` text PRIMARY KEY NOT NULL,
	`revokedAt` integer NOT NULL
);
--> statement-breakpoint
ALTER TABLE `users` ADD `passwordChangedAt` integer;