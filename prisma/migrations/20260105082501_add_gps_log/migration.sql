/*
  Warnings:

  - You are about to drop the column `recordedAt` on the `GpsLog` table. All the data in the column will be lost.
  - Added the required column `routeId` to the `GpsLog` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "GpsLog" DROP COLUMN "recordedAt",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "routeId" INTEGER NOT NULL,
ADD COLUMN     "speed" DOUBLE PRECISION;

-- AddForeignKey
ALTER TABLE "GpsLog" ADD CONSTRAINT "GpsLog_routeId_fkey" FOREIGN KEY ("routeId") REFERENCES "Route"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
