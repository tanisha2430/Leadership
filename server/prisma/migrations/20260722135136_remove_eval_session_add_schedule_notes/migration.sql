/*
  Warnings:

  - You are about to drop the column `session` on the `Evaluation` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Evaluation" DROP COLUMN "session";

-- AlterTable
ALTER TABLE "ScheduleSession" ADD COLUMN     "notes" TEXT;
