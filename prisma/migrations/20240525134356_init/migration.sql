/*
  Warnings:

  - You are about to drop the column `allowed` on the `Users` table. All the data in the column will be lost.
  - Added the required column `is_blocked` to the `Users` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Users" DROP COLUMN "allowed",
ADD COLUMN     "is_blocked" BOOLEAN NOT NULL;
