require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path'); // 👈 nuevo
const { poolPromise } = require('./src/config/db');
const { globalErrorHandler } = require('./src/middlewares/errorHandler');

// Importación de Rutas
const authRoutes = require('./src/routes/authRoutes');
const productoRoutes = require('./src/routes/productoRoutes');
const ventaRoutes = require('./src/routes/ventaRoutes');
const clienteRoutes = require('./src/routes/clienteRoutes');
const reporteRoutes = require('./src/routes/reporteRoutes');
const pedidoRoutes = require('./src/routes/pedidoRoutes');

// 1. INICIALIZACIÓN
const app = express();
const PORT = process.env.PORT || 5000;

// 2. MIDDLEWARES GLOBALES
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // 👈 nuevo

// 3. RUTAS
app.use('/api/auth', authRoutes);
app.use('/api/clientes', clienteRoutes);    
app.use('/api/productos', productoRoutes);
app.use('/api/pedidos', pedidoRoutes);
app.use('/api/reportes', reporteRoutes);    
app.use('/api/ventas', ventaRoutes); 



// 4. MANEJO DE ERRORES Y SERVIDOR
app.use(globalErrorHandler);

app.listen(PORT, async () => {
    console.log(`🚀 Servidor en puerto ${PORT}`);
    // Asegurar conexión a BD
    try {
        await poolPromise;
        console.log('✅ Conectado a SQL Server');
    } catch (err) {
        console.error('❌ Error fatal al conectar a la base de datos:', err);
    }
});