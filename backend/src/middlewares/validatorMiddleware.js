// Base por si  se necesita validar esquemas de datos en las rutas
const validarEsquema = (schema) => {
    return (req, res, next) => {
    
        next();
    };
};

module.exports = { validarEsquema };