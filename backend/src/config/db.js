const sql = require('mssql');
const dotenv = require('dotenv');
dotenv.config();

const config = {
    user: process.env.DB_USER || 'sa',
    password: process.env.DB_PASSWORD || 'Admin123', // Forzado aquí por si el .env tarda en leerse
    server: process.env.DB_SERVER || 'localhost',
    database: process.env.DB_NAME || 'gestion_inventario',
    options: {
        encrypt: false, 
        trustServerCertificate: true 
    },
    port: 1433 
};

const poolPromise = new sql.ConnectionPool(config)
    .connect()
    .then(pool => {
        console.log('🔌 Conectado exitosamente a SQL Server (SSMS)');
        return pool;
    })
    .catch(err => {
        console.log('❌ Error de conexión a la Base de Datos: ', err);
    });

module.exports = { sql, poolPromise };