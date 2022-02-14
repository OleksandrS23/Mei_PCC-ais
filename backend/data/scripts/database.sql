USE master;
GO
DROP DATABASE IF EXISTS AIS;
GO
CREATE DATABASE AIS;
GO
USE AIS;
GO
CREATE TABLE UserType (UserType_ID bigint IDENTITY NOT NULL, UserRole varchar(255) NOT NULL, create_at datetime DEFAULT current_timestamp NOT NULL, updated_at datetime DEFAULT current_timestamp NOT NULL, PRIMARY KEY (UserType_ID));
CREATE TABLE Vehicle (Vehicle_ID bigint IDENTITY NOT NULL, Description varchar(255) NOT NULL, TotalDistance float(10) NOT NULL, create_at datetime DEFAULT current_timestamp NOT NULL, updated_at datetime DEFAULT current_timestamp NOT NULL, Status_ID bigint NOT NULL, VehicleType_ID bigint NOT NULL, Location_ID bigint NULL, area_Id bigint NOT NULL,Deleted bit DEFAULT 0, PRIMARY KEY (Vehicle_ID));
CREATE TABLE Status (Status_ID bigint IDENTITY NOT NULL, description varchar(100) NOT NULL, isVehicle bit DEFAULT 'false' NULL, isTravel bit DEFAULT 'false' NULL, create_at datetime DEFAULT current_timestamp NOT NULL, updated_at datetime DEFAULT current_timestamp NOT NULL, PRIMARY KEY (Status_ID));
CREATE TABLE VehicleType (VehicleType_ID bigint IDENTITY NOT NULL, VehicleType varchar(255) NOT NULL, CostMin float(10) NOT NULL, create_at datetime DEFAULT current_timestamp NOT NULL, updated_at datetime DEFAULT current_timestamp NOT NULL, PRIMARY KEY (VehicleType_ID));
CREATE TABLE Travel (Travel_ID bigint IDENTITY NOT NULL, Vehicle_ID bigint NOT NULL, Start_date date NOT NULL, End_date date NULL, total_time float(10) NULL, total_distance float(10) NULL, TravelFeedback varchar(255) NULL, isSharing_location bit NOT NULL, create_at datetime DEFAULT current_timestamp NOT NULL, updated_at datetime DEFAULT current_timestamp NOT NULL, User_ID bigint NOT NULL, Start_location bigint NOT NULL, End_location bigint NULL, Status_ID bigint NOT NULL, PRIMARY KEY (Travel_ID));
CREATE TABLE Location (Location_ID bigint IDENTITY NOT NULL, longitude varchar(255) NOT NULL, latitude varchar(255) NOT NULL, create_at datetime DEFAULT current_timestamp NOT NULL, updated_at datetime DEFAULT current_timestamp NOT NULL, PRIMARY KEY (Location_ID));
CREATE TABLE TravelLocations (Travel_ID bigint NOT NULL, Location_ID bigint NOT NULL, create_at datetime DEFAULT current_timestamp NOT NULL, updated_at datetime DEFAULT current_timestamp NOT NULL);
CREATE TABLE PaymentLine (PaymentLines_ID bigint IDENTITY NOT NULL, Description varchar(255) NULL, Value float(10) NOT NULL, create_at datetime DEFAULT current_timestamp NOT NULL, updated_at datetime DEFAULT current_timestamp NOT NULL, PaymentID bigint NOT NULL, Vehicle_ID bigint NOT NULL, User_ID bigint NOT NULL, Travel_ID bigint NOT NULL, PRIMARY KEY (PaymentLines_ID));
CREATE TABLE Payment (PaymentID bigint IDENTITY NOT NULL, User_ID bigint NOT NULL, TotalCost float(10) NOT NULL, payment_date datetime NOT NULL, create_at datetime DEFAULT current_timestamp NOT NULL, updated_at datetime DEFAULT current_timestamp NOT NULL, PaymentMethod_ID bigint NOT NULL, PRIMARY KEY (PaymentID));
CREATE TABLE PaymentMethod (PaymentMethod_ID bigint IDENTITY NOT NULL, card_name varchar(255) NOT NULL, card_number bigint NOT NULL, card_cvc int NOT NULL, card_expirate_date datetime NOT NULL, [default] bit DEFAULT 'false' NOT NULL, create_at datetime DEFAULT current_timestamp NOT NULL, updated_at datetime DEFAULT current_timestamp NOT NULL, user_id bigint NOT NULL, TypePaymentMethodType_ID bigint NOT NULL, PRIMARY KEY (PaymentMethod_ID));
CREATE TABLE PaymentMethodType (PaymentMethodType_ID bigint IDENTITY NOT NULL, description varchar(255) NOT NULL, create_at datetime DEFAULT current_timestamp NOT NULL, updated_at datetime DEFAULT current_timestamp NOT NULL, PRIMARY KEY (PaymentMethodType_ID));
CREATE TABLE Area (area_id bigint IDENTITY NOT NULL, description varchar(100) NOT NULL, create_at datetime DEFAULT current_timestamp NOT NULL, PRIMARY KEY (area_id));
CREATE TABLE [User] (User_ID bigint IDENTITY NOT NULL, Name varchar(255) NOT NULL, Email varchar(255) NOT NULL UNIQUE, Password varchar(255) NOT NULL, create_at datetime DEFAULT current_timestamp NOT NULL, updated_at datetime DEFAULT current_timestamp NOT NULL, UserType_ID bigint NOT NULL, PaymentMethod_ID bigint NULL,Deleted bit DEFAULT 0, PRIMARY KEY (User_ID));
CREATE TABLE ResetPassword (Reset_ID bigint IDENTITY NOT NULL, User_ID bigint NOT NULL, Code varchar(255) NOT NULL UNIQUE DEFAULT SUBSTRING(CONVERT(varchar(255), NEWID()),1,8),Reseted bit DEFAULT 0 NOT NULL, Active bit DEFAULT 1 NOT NULL, GenerateDate datetime DEFAULT current_timestamp NOT NULL, Expire datetime DEFAULT DATEADD(mi, 30,   current_timestamp) NOT NULL, PRIMARY KEY (Reset_ID));
CREATE TABLE AccessLog (Access_ID bigint IDENTITY NOT NULL, Token varchar(255) NOT NULL, Expire datetime NOT NULL, Invalid bit DEFAULT 0 NOT NULL, User_ID bigint NOT NULL, PRIMARY KEY (Access_ID));
CREATE INDEX Payment_PaymentID ON Payment (PaymentID);
CREATE INDEX Payment_User_ID ON Payment (User_ID);
CREATE INDEX Token ON AccessLog (Invalid,Token);
ALTER TABLE AccessLog ADD CONSTRAINT FKAccessLog643567 FOREIGN KEY (User_ID) REFERENCES [User] (User_ID);
ALTER TABLE ResetPassword ADD CONSTRAINT FKReset643567 FOREIGN KEY (User_ID) REFERENCES [User] (User_ID);
ALTER TABLE [User] ADD CONSTRAINT FKUser647700 FOREIGN KEY (UserType_ID) REFERENCES UserType (UserType_ID);
ALTER TABLE Vehicle ADD CONSTRAINT FKVehicle643567 FOREIGN KEY (Status_ID) REFERENCES Status (Status_ID);
ALTER TABLE Vehicle ADD CONSTRAINT FKVehicle529215 FOREIGN KEY (VehicleType_ID) REFERENCES VehicleType (VehicleType_ID);
ALTER TABLE Travel ADD CONSTRAINT FKTravel855082 FOREIGN KEY (User_ID) REFERENCES [User] (User_ID);
ALTER TABLE Travel ADD CONSTRAINT FKTravel526032 FOREIGN KEY (Vehicle_ID) REFERENCES Vehicle (Vehicle_ID);
ALTER TABLE Travel ADD CONSTRAINT FKTravel58200 FOREIGN KEY (Status_ID) REFERENCES Status (Status_ID);
ALTER TABLE Vehicle ADD CONSTRAINT FKVehicle150534 FOREIGN KEY (Location_ID) REFERENCES Location (Location_ID);
ALTER TABLE TravelLocations ADD CONSTRAINT FKTravelLoca462375 FOREIGN KEY (Travel_ID) REFERENCES Travel (Travel_ID);
ALTER TABLE TravelLocations ADD CONSTRAINT FKTravelLoca555446 FOREIGN KEY (Location_ID) REFERENCES Location (Location_ID);
ALTER TABLE Travel ADD CONSTRAINT start_location FOREIGN KEY (Start_location) REFERENCES Location (Location_ID);
ALTER TABLE Travel ADD CONSTRAINT end_location FOREIGN KEY (End_location) REFERENCES Location (Location_ID);
ALTER TABLE PaymentLine ADD CONSTRAINT FKPaymentLin244744 FOREIGN KEY (Travel_ID) REFERENCES Travel (Travel_ID);
ALTER TABLE PaymentLine ADD CONSTRAINT FKPaymentLin371841 FOREIGN KEY (Vehicle_ID) REFERENCES Vehicle (Vehicle_ID);
ALTER TABLE Payment ADD CONSTRAINT FKPayment311052 FOREIGN KEY (User_ID) REFERENCES [User] (User_ID);
ALTER TABLE Payment ADD CONSTRAINT FKPayment183014 FOREIGN KEY (PaymentMethod_ID) REFERENCES PaymentMethod (PaymentMethod_ID);
ALTER TABLE PaymentMethod ADD CONSTRAINT FKPaymentMet287232 FOREIGN KEY (TypePaymentMethodType_ID) REFERENCES PaymentMethodType (PaymentMethodType_ID);
ALTER TABLE PaymentLine ADD CONSTRAINT FKPaymentLin143299 FOREIGN KEY (PaymentID) REFERENCES Payment (PaymentID);
ALTER TABLE Vehicle ADD CONSTRAINT FKVehicle825142 FOREIGN KEY (area_Id) REFERENCES Area (area_id);
ALTER TABLE PaymentMethod ADD CONSTRAINT FKPaymentMet343005 FOREIGN KEY (user_id) REFERENCES [User] (User_ID);
-- populate database
--UserType
INSERT INTO UserType(UserRole) VALUES("Admin");
INSERT INTO UserType(UserRole) VALUES("Cliente");
INSERT INTO Status(description, isVehicle) VALUES("Ativo", "true");
INSERT INTO Status(description, isVehicle) VALUES("Inativo", "true");
INSERT INTO VehicleType(VehicleType, CostMin) VALUES("Trotinete", 0.15);
INSERT INTO VehicleType(VehicleType, CostMin) VALUES("Bicicleta", 0.20);
INSERT INTO Area(description) VALUES("Barcelos");
INSERT INTO Area(description) VALUES("Porto");
INSERT INTO Area(description) VALUES("Lisboa");