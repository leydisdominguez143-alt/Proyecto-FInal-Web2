const { poolPromise } = require('../config/db');

const obtenerProductos = async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query('SELECT * FROM productos');
        res.json(result.recordset);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const obtenerProductoPorId = async (req, res) => {
    const { id } = req.params;
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('id', id)
            .query('SELECT * FROM productos WHERE id = @id');

        if (result.recordset.length === 0) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' });
        }
        res.json(result.recordset[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const crearProducto = async (req, res) => {
    const { nombre, categoria, precio, stock, descripcion } = req.body;
    const imagenUrl = req.file
        ? `http://localhost:5000/uploads/productos/${req.file.filename}`
        : null;

    try {
        const pool = await poolPromise;
        await pool.request()
            .input('nombre', nombre)
            .input('categoria', categoria)
            .input('precio', precio)
            .input('stock', stock)
            .input('imagen_url', imagenUrl)
            .input('descripcion', descripcion || null)
            .query('INSERT INTO productos (nombre, categoria, precio, stock, imagen_url, descripcion) VALUES (@nombre, @categoria, @precio, @stock, @imagen_url, @descripcion)');
        res.status(201).json({ mensaje: "Producto tecnológico creado con éxito" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const actualizarProducto = async (req, res) => {
    const { id } = req.params;
    const { nombre, categoria, precio, stock, descripcion } = req.body;

    try {
        const pool = await poolPromise;

        if (req.file) {
            const imagenUrl = `http://localhost:5000/uploads/productos/${req.file.filename}`;
            await pool.request()
                .input('id', id)
                .input('nombre', nombre)
                .input('categoria', categoria)
                .input('precio', precio)
                .input('stock', stock)
                .input('imagen_url', imagenUrl)
                .input('descripcion', descripcion || null)
                .query('UPDATE productos SET nombre=@nombre, categoria=@categoria, precio=@precio, stock=@stock, imagen_url=@imagen_url, descripcion=@descripcion WHERE id=@id');
        } else {
            await pool.request()
                .input('id', id)
                .input('nombre', nombre)
                .input('categoria', categoria)
                .input('precio', precio)
                .input('stock', stock)
                .input('descripcion', descripcion || null)
                .query('UPDATE productos SET nombre=@nombre, categoria=@categoria, precio=@precio, stock=@stock, descripcion=@descripcion WHERE id=@id');
        }

        res.json({ mensaje: "Producto actualizado" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const eliminarProducto = async (req, res) => {
    const { id } = req.params;
    try {
        const pool = await poolPromise;
        await pool.request()
            .input('id', id)
            .query('DELETE FROM productos WHERE id = @id');
        res.json({ mensaje: "Producto eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { obtenerProductos, crearProducto, actualizarProducto, eliminarProducto, obtenerProductoPorId };