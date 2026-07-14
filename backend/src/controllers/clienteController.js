const { poolPromise } = require('../config/db');

const obtenerClientes = async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query(`
            SELECT id, nombre, correo, telefono, direccion, fecha_registro
            FROM clientes
            ORDER BY nombre ASC
        `);
        res.json(result.recordset);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const crearCliente = async (req, res) => {
    const { nombre, correo, telefono, direccion } = req.body;
    try {
        const pool = await poolPromise;
        await pool.request()
            .input('nombre', nombre)
            .input('correo', correo)
            .input('telefono', telefono)
            .input('direccion', direccion)
            .query(`
                INSERT INTO clientes (nombre, correo, telefono, direccion)
                VALUES (@nombre, @correo, @telefono, @direccion)
            `);
        res.status(201).json({ mensaje: 'Cliente creado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const actualizarCliente = async (req, res) => {
    const { id } = req.params;
    const { nombre, correo, telefono, direccion } = req.body;
    try {
        const pool = await poolPromise;
        await pool.request()
            .input('id', id)
            .input('nombre', nombre)
            .input('correo', correo)
            .input('telefono', telefono)
            .input('direccion', direccion)
            .query(`
                UPDATE clientes
                SET nombre = @nombre, correo = @correo, telefono = @telefono, direccion = @direccion
                WHERE id = @id
            `);
        res.json({ mensaje: 'Cliente actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const eliminarCliente = async (req, res) => {
    const { id } = req.params;
    try {
        const pool = await poolPromise;
        await pool.request()
            .input('id', id)
            .query('DELETE FROM clientes WHERE id = @id');
        res.json({ mensaje: 'Cliente eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { obtenerClientes, crearCliente, actualizarCliente, eliminarCliente };