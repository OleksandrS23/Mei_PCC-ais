USE master;
GO
DROP DATABASE IF EXISTS AUTH;
GO
CREATE DATABASE AUTH;
GO
USE AUTH;
GO
CREATE TABLE [Authentication] (auth_id bigint IDENTITY NOT NULL, email varchar(255) not null, password TEXT  NOT NULL,create_at datetime DEFAULT current_timestamp NOT NULL, updated_at datetime DEFAULT current_timestamp NOT NULL, PRIMARY KEY (Access_ID)) 
CREATE TABLE AccessLog (Access_ID bigint IDENTITY NOT NULL, Token varchar(255) NOT NULL, Expire datetime NOT NULL, Invalid bit DEFAULT 0 NOT NULL, auth_id bigint NOT NULL, PRIMARY KEY (Access_ID));

ALTER TABLE AccessLog ADD CONSTRAINT FKAccessLog643567 FOREIGN KEY (auth_id) REFERENCES [Authentication] (User_ID);