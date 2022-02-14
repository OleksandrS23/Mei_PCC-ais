BEGIN TRY

BEGIN TRAN;

-- AlterTable
ALTER TABLE [dbo].[Authentication] ALTER COLUMN [deleted] BIT NULL;

-- CreateTable
CREATE TABLE [dbo].[ResetPassword] (
    [reset_id] INT NOT NULL IDENTITY(1,1),
    [identity_id] INT NOT NULL,
    [Code] NVARCHAR(1000) NOT NULL,
    [reseted] BIT NOT NULL,
    [active] BIT NOT NULL,
    [generateDate] DATETIME2 NOT NULL CONSTRAINT [ResetPassword_generateDate_df] DEFAULT CURRENT_TIMESTAMP,
    [expire] DATETIME2 NOT NULL,
    CONSTRAINT [ResetPassword_pkey] PRIMARY KEY ([reset_id])
);

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
