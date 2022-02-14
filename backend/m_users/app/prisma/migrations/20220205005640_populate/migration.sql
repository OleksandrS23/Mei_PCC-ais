-- This is an empty migration.

INSERT INTO UserType(userRole, create_at, updated_at) VALUES('Admin', getdate(), getdate())
INSERT INTO UserType(userRole, create_at, updated_at) VALUES('Cliente', getdate(), getdate())