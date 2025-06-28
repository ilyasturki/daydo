ALTER TABLE "users" ADD COLUMN "githubId" integer;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "googleId" text;--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_githubId_unique" UNIQUE("githubId");--> statement-breakpoint
ALTER TABLE "users" ADD CONSTRAINT "users_googleId_unique" UNIQUE("googleId");