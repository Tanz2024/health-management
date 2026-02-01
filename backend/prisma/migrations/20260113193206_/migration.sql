-- AlterTable
ALTER TABLE "DoctorProfile" ADD COLUMN     "avgWaitMinutes" INTEGER;

-- AlterTable
ALTER TABLE "Review" ADD COLUMN     "communicationRating" INTEGER,
ADD COLUMN     "explanationRating" INTEGER,
ADD COLUMN     "facilityRating" INTEGER,
ADD COLUMN     "professionalismRating" INTEGER,
ADD COLUMN     "waitingTimeRating" INTEGER;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "passwordHash" TEXT;
