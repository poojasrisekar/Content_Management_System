-- AlterTable
ALTER TABLE `course` ADD COLUMN `status` ENUM('active', 'inactive') NOT NULL DEFAULT 'active';
