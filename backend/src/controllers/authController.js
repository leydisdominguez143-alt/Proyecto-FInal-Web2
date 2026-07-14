const { poolPromise } = require('../config/db');
const jwt = require('jsonwebtoken');

const login = async (req, res) => {
    const { correo, contrasenia } = req.body;
    
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('correo', correo)
            .query('SELECT id, nombre, rol, contrasenia FROM usuarios WHERE correo = @correo');

        if (result.recordset.length === 0) {
            return res.status(404).json({ mensaje: "Usuario no encontrado" });
        }

        const usuario = result.recordset[0];
        
      
        const coinciden = (contrasenia.trim() === usuario.contrasenia.trim());

        console.log(`[LOGIN] Intento: ${correo} | Coincide: ${coinciden}`);

        if (!coinciden) {
            return res.status(401).json({ mensaje: "Contraseña incorrecta" });
        }

        const secret = process.env.JWT_SECRET || 'secreto_temporal_123';
        const token = jwt.sign({ id: usuario.id, rol: usuario.rol }, secret, { expiresIn: '8h' });
        
        return res.json({ 
            token, 
            usuario: { nombre: usuario.nombre, rol: usuario.rol } 
        });

    } catch (error) {
        console.error("Error en login:", error);
        return res.status(500).json({ error: "Error interno del servidor" });
    }
};

module.exports = { login };