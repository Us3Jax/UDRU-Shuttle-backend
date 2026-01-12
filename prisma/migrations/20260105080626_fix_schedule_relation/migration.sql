/*
  Warnings:

  - You are about to drop the `_RouteToSchedule` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `dayOfWeek` to the `Schedule` table without a default value. This is not possible if the table is not empty.
  - Added the required column `routeId` to the `Schedule` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "_RouteToSchedule" DROP CONSTRAINT "_RouteToSchedule_A_fkey";

-- DropForeignKey
ALTER TABLE "_RouteToSchedule" DROP CONSTRAINT "_RouteToSchedule_B_fkey";

-- AlterTable
ALTER TABLE "Schedule" ADD COLUMN     "dayOfWeek" TEXT NOT NULL,
ADD COLUMN     "routeId" INTEGER NOT NULL;

-- DropTable
DROP TABLE "_RouteToSchedule";

-- AddForeignKey
ALTER TABLE "Schedule" ADD CONSTRAINT "Schedule_routeId_fkey" FOREIGN KEY ("routeId") REFERENCES "Route"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
