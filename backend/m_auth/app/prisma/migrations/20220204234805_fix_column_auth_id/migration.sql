/*
  Warnings:

  - You are about to drop the column `identity_id` on the `ResetPassword` table. All the data in the column will be lost.
  - Added the required column `auth_id` to the `ResetPassword` table without a default value. This is not possible if the table is not empty.

*/
BEGIN TRY

BEGIN TRAN;

-- AlterTable
ALTER TABLE [dbo].[ResetPassword] DROP COLUMN [identity_id];
ALTER TABLE [dbo].[ResetPassword] ADD [auth_id] INT NOT NULL;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
