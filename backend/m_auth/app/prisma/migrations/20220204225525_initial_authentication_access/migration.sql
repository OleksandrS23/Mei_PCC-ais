BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[Authentication] (
    [auth_id] INT NOT NULL IDENTITY(1,1),
    [auth_email] NVARCHAR(1000) NOT NULL,
    [auth_password] NVARCHAR(1000) NOT NULL,
    [deleted] BIT NOT NULL,
    [created_at] DATETIME2 NOT NULL CONSTRAINT [Authentication_created_at_df] DEFAULT CURRENT_TIMESTAMP,
    [updated_at] DATETIME2 NOT NULL,
    [identity_id] INT NOT NULL,
    [role] NVARCHAR(1000) NOT NULL CONSTRAINT [Authentication_role_df] DEFAULT 'Cliente',
    CONSTRAINT [Authentication_pkey] PRIMARY KEY ([auth_id])
);

-- CreateTable
CREATE TABLE [dbo].[AccessLog] (
    [access_id] INT NOT NULL IDENTITY(1,1),
    [token] NVARCHAR(1000) NOT NULL,
    [expire] DATETIME2 NOT NULL,
    [invalid] BIT CONSTRAINT [AccessLog_invalid_df] DEFAULT 0,
    [auth_id] INT NOT NULL,
    CONSTRAINT [AccessLog_pkey] PRIMARY KEY ([access_id])
);

-- AddForeignKey
ALTER TABLE [dbo].[AccessLog] ADD CONSTRAINT [AccessLog_auth_id_fkey] FOREIGN KEY ([auth_id]) REFERENCES [dbo].[Authentication]([auth_id]) ON DELETE NO ACTION ON UPDATE CASCADE;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
