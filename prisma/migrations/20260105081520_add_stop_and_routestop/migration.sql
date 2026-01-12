/*
  Warnings:

  - A unique constraint covering the columns `[routeId,stopOrder]` on the table `RouteStop` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "RouteStop" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "Stop" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateIndex
CREATE UNIQUE INDEX "RouteStop_routeId_stopOrder_key" ON "RouteStop"("routeId", "stopOrder");
