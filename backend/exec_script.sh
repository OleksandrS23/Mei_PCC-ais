

script_name=$1
script_path=./data/scripts

docker exec -it db_sqlserver /opt/mssql-tools/bin/sqlcmd -S localhost -U SA -P "$MSSQL_SA_PASSWORD" -i /scripts/$script_name.sql