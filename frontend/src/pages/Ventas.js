import React, { useState, useEffect } from 'react';

const Ventas = () => {
    const [ventas, setVentas] = useState([]);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        fetch('http://localhost:5000/api/ventas', {
            headers: { 'Authorization': `Bearer ${token}` }
        })
            .then(res => res.json())
            .then(data => {
                setVentas(Array.isArray(data) ? data : []);
                setCargando(false);
            })
            .catch(err => {
                console.error('Error cargando ventas:', err);
                setCargando(false);
            });
    }, []);

    if (cargando) {
        return (
            <div style={{ background: '#fafafa', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p style={{ color: '#94a3b8' }}>Cargando ventas...</p>
            </div>
        );
    }

    return (
        <div style={{ background: '#fafafa', minHeight: '100vh', padding: '40px 30px' }}>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '26px', fontWeight: '700', color: '#0f172a', margin: 0 }}>
                Historial de Ventas
            </h2>
            <p style={{ color: '#64748b', marginTop: '4px', marginBottom: '24px' }}>{ventas.length} ventas registradas</p>

            {ventas.length === 0 ? (
                <div style={{ background: 'white', borderRadius: '12px', padding: '50px', textAlign: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
                    <p style={{ color: '#94a3b8' }}>No se encontraron registros en esta sección.</p>
                </div>
            ) : (
                <div style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: '#0f172a' }}>
                                <th style={{ padding: '14px 20px', textAlign: 'left', color: 'white', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase' }}>ID</th>
                                <th style={{ padding: '14px 20px', textAlign: 'left', color: 'white', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase' }}>Cliente ID</th>
                                <th style={{ padding: '14px 20px', textAlign: 'left', color: 'white', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase' }}>Fecha</th>
                                <th style={{ padding: '14px 20px', textAlign: 'left', color: 'white', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase' }}>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {ventas.map((v, i) => (
                                <tr key={v.VentaID} style={{ background: i % 2 === 0 ? 'white' : '#f8fafc' }}>
                                    <td style={{ padding: '14px 20px', color: '#64748b', fontSize: '14px', borderBottom: '1px solid #f1f5f9' }}>{v.VentaID}</td>
                                    <td style={{ padding: '14px 20px', color: '#0f172a', fontSize: '14px', borderBottom: '1px solid #f1f5f9' }}>{v.ClienteID || '—'}</td>
                                    <td style={{ padding: '14px 20px', color: '#0f172a', fontSize: '14px', borderBottom: '1px solid #f1f5f9' }}>
                                        {new Date(v.Fecha).toLocaleDateString('es-ES')}
                                    </td>
                                    <td style={{ padding: '14px 20px', color: '#0f172a', fontSize: '14px', fontWeight: '700', borderBottom: '1px solid #f1f5f9' }}>
                                        ${v.Total}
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

export default Ventas;