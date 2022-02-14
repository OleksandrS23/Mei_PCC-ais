BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[Vehicle] (
    [vehicle_id] INT NOT NULL IDENTITY(1,1),
    [description] NVARCHAR(1000) NOT NULL,
    [totaldistance] FLOAT(53) NOT NULL,
    [deleted] BIT NOT NULL CONSTRAINT [Vehicle_deleted_df] DEFAULT 0,
    [status_id] INT NOT NULL,
    [vehicletype_id] INT NOT NULL,
    [location_id] INT,
    [area_id] INT NOT NULL,
    [create_at] DATETIME2 NOT NULL CONSTRAINT [Vehicle_create_at_df] DEFAULT CURRENT_TIMESTAMP,
    [updated_at] DATETIME2 NOT NULL CONSTRAINT [Vehicle_updated_at_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [Vehicle_pkey] PRIMARY KEY ([vehicle_id])
);

-- CreateTable
CREATE TABLE [dbo].[VehicleType] (
    [vehicletype_id] INT NOT NULL IDENTITY(1,1),
    [vehicletype] NVARCHAR(1000) NOT NULL,
    [costmin] FLOAT(53) NOT NULL,
    [create_at] DATETIME2 NOT NULL CONSTRAINT [VehicleType_create_at_df] DEFAULT CURRENT_TIMESTAMP,
    [updated_at] DATETIME2 NOT NULL CONSTRAINT [VehicleType_updated_at_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [VehicleType_pkey] PRIMARY KEY ([vehicletype_id])
);

-- CreateTable
CREATE TABLE [dbo].[Status] (
    [status_id] INT NOT NULL IDENTITY(1,1),
    [description] NVARCHAR(1000) NOT NULL,
    [create_at] DATETIME2 NOT NULL CONSTRAINT [Status_create_at_df] DEFAULT CURRENT_TIMESTAMP,
    [updated_at] DATETIME2 NOT NULL CONSTRAINT [Status_updated_at_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [Status_pkey] PRIMARY KEY ([status_id])
);

-- CreateTable
CREATE TABLE [dbo].[Area] (
    [area_id] INT NOT NULL IDENTITY(1,1),
    [description] NVARCHAR(1000) NOT NULL,
    [create_at] DATETIME2 NOT NULL CONSTRAINT [Area_create_at_df] DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT [Area_pkey] PRIMARY KEY ([area_id])
);

-- AddForeignKey
ALTER TABLE [dbo].[Vehicle] ADD CONSTRAINT [Vehicle_vehicletype_id_fkey] FOREIGN KEY ([vehicletype_id]) REFERENCES [dbo].[VehicleType]([vehicletype_id]) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[Vehicle] ADD CONSTRAINT [Vehicle_area_id_fkey] FOREIGN KEY ([area_id]) REFERENCES [dbo].[Area]([area_id]) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[Vehicle] ADD CONSTRAINT [Vehicle_status_id_fkey] FOREIGN KEY ([status_id]) REFERENCES [dbo].[Status]([status_id]) ON DELETE NO ACTION ON UPDATE CASCADE;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
