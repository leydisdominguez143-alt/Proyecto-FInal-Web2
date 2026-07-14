const { poolPromise, sql } = require('../config/db');
const { enviarFactura } = require('../utils/mailer');

const crearPedido = async (req, res) => {
    const { cliente, items } = req.body;

    if (!cliente?.nombre || !items || items.length === 0) {
        return res.status(400).json({ mensaje: 'Datos del pedido incompletos' });
    }

    try {
        const pool = await poolPromise;
        const transaction = pool.transaction();
        await transaction.begin();

        try {
            const clienteResult = await transaction.request()
                .input('nombre', cliente.nombre)
                .input('correo', cliente.correo || null)
                .input('telefono', cliente.telefono || null)
                .input('direccion', cliente.direccion || null)
                .query(`
                    INSERT INTO clientes (nombre, correo, telefono, direccion)
                    OUTPUT INSERTED.id
                    VALUES (@nombre, @correo, @telefono, @direccion)
                `);
            const clienteId = clienteResult.recordset[0].id;

            const total = items.reduce((acc, i) => acc + (i.precio * i.cantidad), 0);

            const ventaResult = await transaction.request()
                .input('cliente_id', clienteId)
                .input('total', total)
                .input('origen', 'tienda')
                .query(`
                    INSERT INTO ventas (cliente_id, total, origen)
                    OUTPUT INSERTED.id
                    VALUES (@cliente_id, @total, @origen)
                `);
            const ventaId = ventaResult.recordset[0].id;

            for (const item of items) {
                await transaction.request()
                    .input('venta_id', ventaId)
                    .input('producto_id', item.id)
                    .input('cantidad', item.cantidad)
                    .input('precio_unitario', item.precio)
                    .query(`
                        INSERT INTO detalle_ventas (venta_id, producto_id, cantidad, precio_unitario)
                        VALUES (@venta_id, @producto_id, @cantidad, @precio_unitario)
                    `);

                await transaction.request()
                    .input('producto_id', item.id)
                    .input('cantidad', item.cantidad)
                    .query(`
                        UPDATE productos
                        SET stock = stock - @cantidad
                        WHERE id = @producto_id
                    `);
            }

            await transaction.commit();

            if (cliente.correo) {
                try {
                    await enviarFactura(cliente.correo, {
                        ventaId,
                        total,
                        nombreCliente: cliente.nombre,
                        items: items.map(i => ({ nombre: i.nombre, cantidad: i.cantidad, precio: i.precio }))
                    });
                } catch (errorEmail) {
                    console.error('Error enviando factura por correo:', errorEmail.message);
                }
            }

            res.status(201).json({ mensaje: 'Pedido confirmado correctamente', ventaId, total });

        } catch (errorInterno) {
            await transaction.rollback();
            throw errorInterno;
        }

    } catch (error) {
        console.error('Error al crear pedido:', error);
        res.status(500).json({ error: error.message });
    }
};

module.exports = { crearPedido };