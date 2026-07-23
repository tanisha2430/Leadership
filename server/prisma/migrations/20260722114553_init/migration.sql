-- CreateEnum
CREATE TYPE "EvaluationStatus" AS ENUM ('up_to_date', 'due', 'overdue');

-- CreateEnum
CREATE TYPE "MilestoneStatus" AS ENUM ('completed', 'in_progress', 'upcoming');

-- CreateEnum
CREATE TYPE "RecommendationKey" AS ENUM ('outstanding', 'very_good', 'good', 'needs_improvement');

-- CreateTable
CREATE TABLE "Datling" (
    "id" TEXT NOT NULL,
    "employeeId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "photoUrl" TEXT,
    "batch" TEXT NOT NULL,
    "mentor" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "joinedOn" TIMESTAMP(3) NOT NULL,
    "bonusXp" INTEGER NOT NULL DEFAULT 0,
    "xp" INTEGER NOT NULL DEFAULT 0,
    "progressPercent" INTEGER NOT NULL DEFAULT 0,
    "evaluationStatus" "EvaluationStatus" NOT NULL DEFAULT 'due',
    "skillMatrix" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Datling_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Milestone" (
    "id" TEXT NOT NULL,
    "datlingId" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "status" "MilestoneStatus" NOT NULL DEFAULT 'upcoming',
    "completionDate" TIMESTAMP(3),
    "trainer" TEXT,
    "notes" TEXT,

    CONSTRAINT "Milestone_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Evaluation" (
    "id" TEXT NOT NULL,
    "datlingId" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "evaluationRound" TEXT NOT NULL,
    "evaluatorName" TEXT NOT NULL,
    "evaluatorDesignation" TEXT NOT NULL,
    "department" TEXT NOT NULL,
    "session" TEXT NOT NULL,
    "scores" JSONB NOT NULL,
    "totalScore" DOUBLE PRECISION NOT NULL,
    "strengths" TEXT NOT NULL,
    "improvementAreas" TEXT NOT NULL,
    "recommendation" "RecommendationKey" NOT NULL,

    CONSTRAINT "Evaluation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Badge" (
    "id" TEXT NOT NULL,
    "datlingId" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "awardedOn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "awardedBy" TEXT NOT NULL,

    CONSTRAINT "Badge_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ScheduleSession" (
    "id" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "time" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "batch" TEXT NOT NULL,
    "trainer" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "location" TEXT NOT NULL,

    CONSTRAINT "ScheduleSession_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ActivityItem" (
    "id" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "datlingId" TEXT,

    CONSTRAINT "ActivityItem_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Datling_employeeId_key" ON "Datling"("employeeId");

-- CreateIndex
CREATE UNIQUE INDEX "Milestone_datlingId_key_key" ON "Milestone"("datlingId", "key");

-- CreateIndex
CREATE INDEX "Evaluation_datlingId_idx" ON "Evaluation"("datlingId");

-- CreateIndex
CREATE INDEX "Badge_datlingId_idx" ON "Badge"("datlingId");

-- AddForeignKey
ALTER TABLE "Milestone" ADD CONSTRAINT "Milestone_datlingId_fkey" FOREIGN KEY ("datlingId") REFERENCES "Datling"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Evaluation" ADD CONSTRAINT "Evaluation_datlingId_fkey" FOREIGN KEY ("datlingId") REFERENCES "Datling"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Badge" ADD CONSTRAINT "Badge_datlingId_fkey" FOREIGN KEY ("datlingId") REFERENCES "Datling"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ActivityItem" ADD CONSTRAINT "ActivityItem_datlingId_fkey" FOREIGN KEY ("datlingId") REFERENCES "Datling"("id") ON DELETE SET NULL ON UPDATE CASCADE;
