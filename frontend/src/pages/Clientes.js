import React, { useState, useEffect } from 'react';

const Clientes = () => {
    const [clientes, setClientes] = useState([]);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        fetch('http://localhost:5000/api/clientes', {
            headers: { 'Authorization': `Bearer ${token}` }
        })
            .then(res => res.json())
            .then(data => {
                setClientes(Array.isArray(data) ? data : []);
                setCargando(false);
            })
            .catch(err => {
                console.error('Error cargando clientes:', err);
                setCargando(false);
            });
    }, []);

    if (cargando) {
        return (
            <div style={{ background: '#fafafa', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p style={{ color: '#94a3b8' }}>Cargando clientes...</p>
            </div>
        );
    }

    return (
        <div className="sobre-reset" style={{ background: '#fafafa', minHeight: '100vh', padding: '40px 30px' }}>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '26px', fontWeight: '700', color: '#0f172a', margin: 0 }}>
                Clientes
            </h2>
            <p style={{ color: '#64748b', marginTop: '4px', marginBottom: '24px' }}>{clientes.length} clientes registrados</p>

            {clientes.length === 0 ? (
                <div style={{ background: 'white', borderRadius: '12px', padding: '50px', textAlign: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
                    <p style={{ color: '#94a3b8' }}>No se encontraron registros en esta sección.</p>
                </div>
            ) : (
                <div style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: '#0f172a' }}>
                                <th style={{ padding: '14px 20px', textAlign: 'left', color: 'white', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase' }}>ID</th>
                                <th style={{ padding: '14px 20px', textAlign: 'left', color: 'white', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase' }}>Nombre</th>
                                <th style={{ padding: '14px 20px', textAlign: 'left', color: 'white', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase' }}>Correo</th>
                                <th style={{ padding: '14px 20px', textAlign: 'left', color: 'white', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase' }}>Teléfono</th>
                                <th style={{ padding: '14px 20px', textAlign: 'left', color: 'white', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase' }}>Dirección</th>
                                <th style={{ padding: '14px 20px', textAlign: 'left', color: 'white', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase' }}>Registro</th>
                            </tr>
                        </thead>
                        <tbody>
                            {clientes.map((c, i) => (
                                <tr key={c.id} style={{ background: i % 2 === 0 ? 'white' : '#f8fafc' }}>
                                    <td style={{ padding: '14px 20px', color: '#64748b', fontSize: '14px', borderBottom: '1px solid #f1f5f9' }}>{c.id}</td>
                                    <td style={{ padding: '14px 20px', color: '#0f172a', fontSize: '14px', fontWeight: '500', borderBottom: '1px solid #f1f5f9' }}>{c.nombre}</td>
                                    <td style={{ padding: '14px 20px', color: '#0f172a', fontSize: '14px', borderBottom: '1px solid #f1f5f9' }}>{c.correo || '—'}</td>
                                    <td style={{ padding: '14px 20px', color: '#0f172a', fontSize: '14px', borderBottom: '1px solid #f1f5f9' }}>{c.telefono || '—'}</td>
                                    <td style={{ padding: '14px 20px', color: '#0f172a', fontSize: '14px', borderBottom: '1px solid #f1f5f9' }}>{c.direccion || '—'}</td>
                                    <td style={{ padding: '14px 20px', color: '#64748b', fontSize: '14px', borderBottom: '1px solid #f1f5f9' }}>
                                        {c.fecha_registro ? new Date(c.fecha_registro).toLocaleDateString('es-ES') : '—'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default Clientes;