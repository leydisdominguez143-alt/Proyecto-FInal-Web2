import React from 'react';

const Tabla = ({ columnas, datos, propiedadId }) => {
    if (!datos || datos.length === 0) {
        return <p style={{ marginTop: '15px', color: '#6b7280' }}>No se encontraron registros en esta sección.</p>;
    }

    return (
        <table className="table">
            <thead>
                <tr>
                    {columnas.map((col, index) => (
                        <th key={index}>{col.encabezado}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {datos.map((fila, filaIndex) => (
                    <tr key={fila[propiedadId] || fila.id || filaIndex}>
                        {columnas.map((col, colIndex) => {
                            const valor = fila[col.campo] || fila[col.campo.toLowerCase()] || fila[col.campo.charAt(0).toUpperCase() + col.campo.slice(1)];
                            
                            return (
                                <td key={colIndex}>
                                    {col.render ? col.render(valor, fila) : (valor ?? 'N/A')}
                                </td>
                            );
                        })}
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default Tabla;