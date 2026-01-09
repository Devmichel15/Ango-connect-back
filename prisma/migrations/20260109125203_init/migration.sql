/*
  Warnings:

  - You are about to drop the column `createdAt` on the `Municipality` table. All the data in the column will be lost.
  - You are about to drop the column `province` on the `Municipality` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Municipality" DROP COLUMN "createdAt",
DROP COLUMN "province";
