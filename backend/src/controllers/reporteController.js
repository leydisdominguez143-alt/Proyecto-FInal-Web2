const { poolPromise } = require('../config/db');

const obtenerReportes = async (req, res) => {
    try {
        const pool = await poolPromise;

        // Ingresos totales y cantidad de ventas
        const totales = await pool.request().query(`
            SELECT 
                ISNULL(SUM(total), 0) AS totalIngresos,
                COUNT(*) AS totalPedidos
            FROM ventas
        `);

        // Producto más vendido (por cantidad total vendida)
        const topProducto = await pool.request().query(`
            SELECT TOP 1 p.nombre AS nombre, SUM(dv.cantidad) AS totalVendido
            FROM detalle_ventas dv
            JOIN productos p ON p.id = dv.producto_id
            GROUP BY p.nombre
            ORDER BY totalVendido DESC
        `);

        const productoMasVendido = topProducto.recordset.length > 0
            ? topProducto.recordset[0].nombre
            : 'Ninguno';

        res.json({
            totalIngresos: totales.recordset[0].totalIngresos,
            totalPedidos: totales.recordset[0].totalPedidos,
            productoMasVendido
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { obtenerReportes };