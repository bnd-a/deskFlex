/*
  Warnings:

  - You are about to drop the column `name` on the `Space` table. All the data in the column will be lost.
  - Added the required column `type` to the `Space` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Space" DROP COLUMN "name",
ADD COLUMN     "isAvailable" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "type" TEXT NOT NULL;
