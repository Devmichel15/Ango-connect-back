/*
  Warnings:

  - A unique constraint covering the columns `[username]` on the table `Municipality` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `province` to the `Government` table without a default value. This is not possible if the table is not empty.
  - Added the required column `password` to the `Municipality` table without a default value. This is not possible if the table is not empty.
  - Added the required column `username` to the `Municipality` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Government" ADD COLUMN     "province" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Municipality" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "password" TEXT NOT NULL,
ADD COLUMN     "username" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Municipality_username_key" ON "Municipality"("username");
