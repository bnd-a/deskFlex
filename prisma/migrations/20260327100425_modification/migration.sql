/*
  Warnings:

  - You are about to drop the column `title` on the `bookings` table. All the data in the column will be lost.
  - You are about to drop the column `type` on the `bookings` table. All the data in the column will be lost.
  - You are about to drop the `_BookingToUser` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `spaces` table. If the table is not empty, all the data it contains will be lost.
  - Made the column `date` on table `bookings` required. This step will fail if there are existing NULL values in that column.
  - Made the column `userId` on table `bookings` required. This step will fail if there are existing NULL values in that column.
  - Made the column `spaceId` on table `bookings` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "_BookingToUser" DROP CONSTRAINT "_BookingToUser_A_fkey";

-- DropForeignKey
ALTER TABLE "_BookingToUser" DROP CONSTRAINT "_BookingToUser_B_fkey";

-- DropForeignKey
ALTER TABLE "bookings" DROP CONSTRAINT "bookings_spaceId_fkey";

-- AlterTable
ALTER TABLE "bookings" DROP COLUMN "title",
DROP COLUMN "type",
ALTER COLUMN "date" SET NOT NULL,
ALTER COLUMN "userId" SET NOT NULL,
ALTER COLUMN "spaceId" SET NOT NULL;

-- DropTable
DROP TABLE "_BookingToUser";

-- DropTable
DROP TABLE "spaces";

-- CreateTable
CREATE TABLE "Space" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "Space_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_spaceId_fkey" FOREIGN KEY ("spaceId") REFERENCES "Space"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
