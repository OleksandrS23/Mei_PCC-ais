BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[Travel] (
    [travel_id] INT NOT NULL IDENTITY(1,1),
    [vehicle_id] INT NOT NULL,
    [start_date] DATETIME2 NOT NULL CONSTRAINT [Travel_start_date_df] DEFAULT CURRENT_TIMESTAMP,
    [end_date] DATETIME2,
    [total_time] DECIMAL(32,16),
    [total_distance] DECIMAL(32,16),
    [travelfeedback] NVARCHAR(1000),
    [issharing] BIT CONSTRAINT [Travel_issharing_df] DEFAULT 0,
    [geo_start_id] INT NOT NULL,
    [geo_end_id] INT,
    [user_id] INT NOT NULL,
    [status_id] INT NOT NULL CONSTRAINT [Travel_status_id_df] DEFAULT 1,
    [created_at] DATETIME2 NOT NULL CONSTRAINT [Travel_created_at_df] DEFAULT CURRENT_TIMESTAMP,
    [updated_at] DATETIME2 NOT NULL CONSTRAINT [Travel_updated_at_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [Travel_pkey] PRIMARY KEY ([travel_id])
);

-- CreateTable
CREATE TABLE [dbo].[Status] (
    [status_id] INT NOT NULL IDENTITY(1,1),
    [description] NVARCHAR(1000) NOT NULL,
    [created_at] DATETIME2 NOT NULL CONSTRAINT [Status_created_at_df] DEFAULT CURRENT_TIMESTAMP,
    [updated_at] DATETIME2 NOT NULL CONSTRAINT [Status_updated_at_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [Status_pkey] PRIMARY KEY ([status_id])
);

-- CreateTable
CREATE TABLE [dbo].[Vehicle] (
    [vehicle_id] INT NOT NULL IDENTITY(1,1),
    [identity_id] INT NOT NULL,
    [deleted] BIT CONSTRAINT [Vehicle_deleted_df] DEFAULT 0,
    [created_at] DATETIME2 NOT NULL CONSTRAINT [Vehicle_created_at_df] DEFAULT CURRENT_TIMESTAMP,
    [updated_at] DATETIME2 NOT NULL CONSTRAINT [Vehicle_updated_at_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [Vehicle_pkey] PRIMARY KEY ([vehicle_id])
);

-- CreateTable
CREATE TABLE [dbo].[User] (
    [user_id] INT NOT NULL IDENTITY(1,1),
    [identity_id] INT NOT NULL,
    [deleted] BIT CONSTRAINT [User_deleted_df] DEFAULT 0,
    [created_at] DATETIME2 NOT NULL CONSTRAINT [User_created_at_df] DEFAULT CURRENT_TIMESTAMP,
    [updated_at] DATETIME2 NOT NULL CONSTRAINT [User_updated_at_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [User_pkey] PRIMARY KEY ([user_id])
);

-- CreateTable
CREATE TABLE [dbo].[Geo] (
    [geo_id] INT NOT NULL IDENTITY(1,1),
    [longitude] DECIMAL(32,16) NOT NULL,
    [latitude] DECIMAL(32,16) NOT NULL,
    [travel_id] INT,
    [created_at] DATETIME2 NOT NULL CONSTRAINT [Geo_created_at_df] DEFAULT CURRENT_TIMESTAMP,
    [updated_at] DATETIME2 NOT NULL CONSTRAINT [Geo_updated_at_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [Geo_pkey] PRIMARY KEY ([geo_id])
);

-- AddForeignKey
ALTER TABLE [dbo].[Travel] ADD CONSTRAINT [Travel_status_id_fkey] FOREIGN KEY ([status_id]) REFERENCES [dbo].[Status]([status_id]) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[Travel] ADD CONSTRAINT [Travel_vehicle_id_fkey] FOREIGN KEY ([vehicle_id]) REFERENCES [dbo].[Vehicle]([vehicle_id]) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[Travel] ADD CONSTRAINT [Travel_user_id_fkey] FOREIGN KEY ([user_id]) REFERENCES [dbo].[User]([user_id]) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[Geo] ADD CONSTRAINT [Geo_travel_id_fkey] FOREIGN KEY ([travel_id]) REFERENCES [dbo].[Travel]([travel_id]) ON DELETE SET NULL ON UPDATE CASCADE;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
