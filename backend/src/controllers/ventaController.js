const { poolPromise } = require('../config/db');

const registrarVenta = async (req, res) => {
    const { cliente_id, items, origen } = req.body;
    // items: [{ producto_id, cantidad, precio_unitario }]

    if (!items || items.length === 0) {
        return res.status(400).json({ mensaje: 'La venta debe incluir al menos un producto' });
    }

    try {
        const pool = await poolPromise;
        const transaction = pool.transaction();
        await transaction.begin();

        try {
            const total = items.reduce((acc, i) => acc + (i.precio_unitario * i.cantidad), 0);

            const ventaResult = await transaction.request()
                .input('cliente_id', cliente_id || null)
                .input('total', total)
                .input('origen', origen || 'mostrador')
                .query(`
                    INSERT INTO ventas (cliente_id, total, origen)
                    OUTPUT INSERTED.id
                    VALUES (@cliente_id, @total, @origen)
                `);
            const ventaId = ventaResult.recordset[0].id;

            for (const item of items) {
                await transaction.request()
                    .input('venta_id', ventaId)
                    .input('producto_id', item.producto_id)
                    .input('cantidad', item.cantidad)
                    .input('precio_unitario', item.precio_unitario)
                    .query(`
                        INSERT INTO detalle_ventas (venta_id, producto_id, cantidad, precio_unitario)
                        VALUES (@venta_id, @producto_id, @cantidad, @precio_unitario)
                    `);

                await transaction.request()
                    .input('producto_id', item.producto_id)
                    .input('cantidad', item.cantidad)
                    .query(`
                        UPDATE productos
                        SET stock = stock - @cantidad
                        WHERE id = @producto_id
                    `);
            }

            await transaction.commit();
            res.status(201).json({ mensaje: 'Venta procesada correctamente', ventaId, total });

        } catch (errorInterno) {
            await transaction.rollback();
            throw errorInterno;
        }

    } catch (error) {
        console.error('Error al registrar venta:', error);
        res.status(500).json({ error: error.message });
    }
};

const obtenerDashboard = async (req, res) => {
    try {
        const pool = await poolPromise;

        const ventasResult = await pool.request().query(`
            SELECT ISNULL(SUM(total), 0) AS totalVentas FROM ventas
        `);

        const productosResult = await pool.request().query(`
            SELECT COUNT(*) AS totalProductos FROM productos
        `);

        res.json({
            totalVentas: ventasResult.recordset[0].totalVentas,
            totalProductos: productosResult.recordset[0].totalProductos
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const obtenerVentas = async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query(`
            SELECT 
                v.id AS VentaID,
                v.cliente_id AS ClienteID,
                v.fecha AS Fecha,
                v.total AS Total
            FROM ventas v
            ORDER BY v.fecha DESC
        `);
        res.json(result.recordset);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { registrarVenta, obtenerDashboard, obtenerVentas };