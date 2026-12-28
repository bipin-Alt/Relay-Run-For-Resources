/*
  Warnings:

  - You are about to drop the column `UpdatedAt` on the `User` table. All the data in the column will be lost.
  - Added the required column `updatedAt` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ReservationStatus" AS ENUM ('PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED', 'EXPIRED');

-- CreateEnum
CREATE TYPE "ToolUnitStatus" AS ENUM ('ACTIVE', 'MAINTENANCE', 'RETIRED');

-- CreateEnum
CREATE TYPE "ServiceSlotStatus" AS ENUM ('OPEN', 'CLOSED', 'CANCELLED');

-- AlterTable
ALTER TABLE "User"
RENAME COLUMN "UpdatedAt" TO "updatedAt";

-- CreateTable
CREATE TABLE "Reservation" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "status" "ReservationStatus" NOT NULL DEFAULT 'PENDING',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Reservation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ToolResource" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "ToolResource_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ToolUnit" (
    "id" TEXT NOT NULL,
    "toolResourceId" TEXT NOT NULL,
    "assetCode" TEXT NOT NULL,
    "serialNumber" TEXT,
    "status" "ToolUnitStatus" NOT NULL DEFAULT 'ACTIVE',

    CONSTRAINT "ToolUnit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ToolReservation" (
    "reservationId" TEXT NOT NULL,
    "toolUnitId" TEXT NOT NULL,
    "startsAt" TIMESTAMP(3) NOT NULL,
    "endsAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ToolReservation_pkey" PRIMARY KEY ("reservationId")
);

-- CreateTable
CREATE TABLE "ServiceResource" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "ServiceResource_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServiceSlot" (
    "id" TEXT NOT NULL,
    "serviceResourceId" TEXT NOT NULL,
    "startsAt" TIMESTAMP(3) NOT NULL,
    "endsAt" TIMESTAMP(3) NOT NULL,
    "status" "ServiceSlotStatus" NOT NULL DEFAULT 'OPEN',

    CONSTRAINT "ServiceSlot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServiceReservation" (
    "reservationId" TEXT NOT NULL,
    "serviceSlotId" TEXT NOT NULL,

    CONSTRAINT "ServiceReservation_pkey" PRIMARY KEY ("reservationId")
);

-- CreateIndex
CREATE INDEX "Reservation_userId_idx" ON "Reservation"("userId");

-- CreateIndex
CREATE INDEX "Reservation_status_idx" ON "Reservation"("status");

-- CreateIndex
CREATE UNIQUE INDEX "ToolResource_name_key" ON "ToolResource"("name");

-- CreateIndex
CREATE UNIQUE INDEX "ToolUnit_assetCode_key" ON "ToolUnit"("assetCode");

-- CreateIndex
CREATE INDEX "ToolUnit_toolResourceId_idx" ON "ToolUnit"("toolResourceId");

-- CreateIndex
CREATE INDEX "ToolUnit_status_idx" ON "ToolUnit"("status");

-- CreateIndex
CREATE INDEX "ToolReservation_toolUnitId_startsAt_endsAt_idx" ON "ToolReservation"("toolUnitId", "startsAt", "endsAt");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceResource_name_key" ON "ServiceResource"("name");

-- CreateIndex
CREATE INDEX "ServiceSlot_serviceResourceId_startsAt_idx" ON "ServiceSlot"("serviceResourceId", "startsAt");

-- CreateIndex
CREATE INDEX "ServiceSlot_status_idx" ON "ServiceSlot"("status");

-- CreateIndex
CREATE INDEX "ServiceReservation_serviceSlotId_idx" ON "ServiceReservation"("serviceSlotId");

-- AddForeignKey
ALTER TABLE "Reservation" ADD CONSTRAINT "Reservation_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ToolUnit" ADD CONSTRAINT "ToolUnit_toolResourceId_fkey" FOREIGN KEY ("toolResourceId") REFERENCES "ToolResource"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ToolReservation" ADD CONSTRAINT "ToolReservation_reservationId_fkey" FOREIGN KEY ("reservationId") REFERENCES "Reservation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ToolReservation" ADD CONSTRAINT "ToolReservation_toolUnitId_fkey" FOREIGN KEY ("toolUnitId") REFERENCES "ToolUnit"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ServiceSlot" ADD CONSTRAINT "ServiceSlot_serviceResourceId_fkey" FOREIGN KEY ("serviceResourceId") REFERENCES "ServiceResource"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ServiceReservation" ADD CONSTRAINT "ServiceReservation_reservationId_fkey" FOREIGN KEY ("reservationId") REFERENCES "Reservation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ServiceReservation" ADD CONSTRAINT "ServiceReservation_serviceSlotId_fkey" FOREIGN KEY ("serviceSlotId") REFERENCES "ServiceSlot"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
