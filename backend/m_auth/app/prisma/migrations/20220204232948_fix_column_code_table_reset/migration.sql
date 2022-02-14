/*
  Warnings:

  - You are about to drop the column `Code` on the `ResetPassword` table. All the data in the column will be lost.
  - Added the required column `code` to the `ResetPassword` table without a default value. This is not possible if the table is not empty.

*/
BEGIN TRY

BEGIN TRAN;

-- AlterTable
ALTER TABLE [dbo].[ResetPassword] DROP COLUMN [Code];
ALTER TABLE [dbo].[ResetPassword] ADD [code] NVARCHAR(1000) NOT NULL;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
