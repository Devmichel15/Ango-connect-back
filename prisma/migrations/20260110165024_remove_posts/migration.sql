/*
  Warnings:

  - You are about to drop the `GovernmentPost` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "GovernmentPost" DROP CONSTRAINT "GovernmentPost_governmentId_fkey";

-- DropTable
DROP TABLE "GovernmentPost";
