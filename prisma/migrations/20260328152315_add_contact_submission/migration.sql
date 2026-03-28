/*
  Warnings:

  - You are about to drop the `CaseStudy` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the column `active` on the `NewsletterSubscriber` table. All the data in the column will be lost.
  - You are about to drop the column `subscribedAt` on the `NewsletterSubscriber` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `PricingPlan` table. All the data in the column will be lost.
  - You are about to drop the column `features` on the `PricingPlan` table. All the data in the column will be lost.
  - You are about to drop the column `order` on the `PricingPlan` table. All the data in the column will be lost.
  - You are about to drop the column `popular` on the `PricingPlan` table. All the data in the column will be lost.
  - You are about to alter the column `price` on the `PricingPlan` table. The data in that column could be lost. The data in that column will be cast from `Int` to `Float`.
  - You are about to drop the column `order` on the `Service` table. All the data in the column will be lost.
  - You are about to alter the column `features` on the `Service` table. The data in that column could be lost. The data in that column will be cast from `String` to `Json`.
  - You are about to drop the column `order` on the `Testimonial` table. All the data in the column will be lost.
  - You are about to drop the column `quote` on the `Testimonial` table. All the data in the column will be lost.
  - You are about to drop the column `role` on the `Testimonial` table. All the data in the column will be lost.
  - You are about to drop the column `stars` on the `Testimonial` table. All the data in the column will be lost.
  - Added the required column `sort` to the `PricingPlan` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sort` to the `Service` table without a default value. This is not possible if the table is not empty.
  - Added the required column `message` to the `Testimonial` table without a default value. This is not possible if the table is not empty.

*/
-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "CaseStudy";
PRAGMA foreign_keys=on;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_NewsletterSubscriber" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "email" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_NewsletterSubscriber" ("email", "id") SELECT "email", "id" FROM "NewsletterSubscriber";
DROP TABLE "NewsletterSubscriber";
ALTER TABLE "new_NewsletterSubscriber" RENAME TO "NewsletterSubscriber";
CREATE UNIQUE INDEX "NewsletterSubscriber_email_key" ON "NewsletterSubscriber"("email");
CREATE TABLE "new_PricingPlan" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "price" REAL NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "sort" INTEGER NOT NULL
);
INSERT INTO "new_PricingPlan" ("active", "id", "name", "price") SELECT "active", "id", "name", "price" FROM "PricingPlan";
DROP TABLE "PricingPlan";
ALTER TABLE "new_PricingPlan" RENAME TO "PricingPlan";
CREATE TABLE "new_Service" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "features" JSONB,
    "icon" TEXT,
    "image" TEXT,
    "sort" INTEGER NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true
);
INSERT INTO "new_Service" ("active", "description", "features", "icon", "id", "image", "title") SELECT "active", "description", "features", "icon", "id", "image", "title" FROM "Service";
DROP TABLE "Service";
ALTER TABLE "new_Service" RENAME TO "Service";
CREATE TABLE "new_Testimonial" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true
);
INSERT INTO "new_Testimonial" ("active", "id", "name") SELECT "active", "id", "name" FROM "Testimonial";
DROP TABLE "Testimonial";
ALTER TABLE "new_Testimonial" RENAME TO "Testimonial";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
