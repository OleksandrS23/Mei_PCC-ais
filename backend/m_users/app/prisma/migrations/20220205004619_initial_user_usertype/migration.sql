BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[User] (
    [user_id] INT NOT NULL IDENTITY(1,1),
    [name] NVARCHAR(1000) NOT NULL,
    [email] NVARCHAR(1000) NOT NULL,
    [deleted] BIT NOT NULL CONSTRAINT [User_deleted_df] DEFAULT 0,
    [create_at] DATETIME2 NOT NULL CONSTRAINT [User_create_at_df] DEFAULT CURRENT_TIMESTAMP,
    [updated_at] DATETIME2 NOT NULL,
    [usertype_id] INT NOT NULL CONSTRAINT [User_usertype_id_df] DEFAULT 2,
    CONSTRAINT [User_pkey] PRIMARY KEY ([user_id])
);

-- CreateTable
CREATE TABLE [dbo].[UserType] (
    [usertype_id] INT NOT NULL IDENTITY(1,1),
    [userRole] NVARCHAR(1000) NOT NULL,
    [create_at] DATETIME2 NOT NULL CONSTRAINT [UserType_create_at_df] DEFAULT CURRENT_TIMESTAMP,
    [updated_at] DATETIME2 NOT NULL,
    CONSTRAINT [UserType_pkey] PRIMARY KEY ([usertype_id])
);

-- AddForeignKey
ALTER TABLE [dbo].[User] ADD CONSTRAINT [User_usertype_id_fkey] FOREIGN KEY ([usertype_id]) REFERENCES [dbo].[UserType]([usertype_id]) ON DELETE NO ACTION ON UPDATE CASCADE;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
