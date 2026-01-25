-- AlterTable
ALTER TABLE "GSTFiling" ADD COLUMN     "assignedAt" TIMESTAMP(3),
ADD COLUMN     "assignedCAId" TEXT,
ADD COLUMN     "caNotes" TEXT,
ADD COLUMN     "internalNotes" TEXT,
ADD COLUMN     "submittedAt" TIMESTAMP(3);

-- CreateIndex
CREATE INDEX "GSTFiling_assignedCAId_idx" ON "GSTFiling"("assignedCAId");
