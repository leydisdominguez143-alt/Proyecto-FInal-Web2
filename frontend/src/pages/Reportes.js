import React, { useState, useEffect } from 'react';

const Reportes = () => {
    const [reporte, setReporte] = useState({ totalIngresos: 0, totalPedidos: 0, productoMasVendido: 'Ninguno' });
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        fetch('http://localhost:5000/api/reportes', {
            headers: { 'Authorization': `Bearer ${token}` }
        })
            .then(res => res.json())
            .then(data => {
                setReporte(data);
                setCargando(false);
            })
            .catch(err => {
                console.error('Error cargando reportes:', err);
                setCargando(false);
            });
    }, []);

    if (cargando) {
        return (
            <div style={{ background: '#fafafa', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p style={{ color: '#94a3b8' }}>Cargando reportes...</p>
            </div>
        );
    }

    return (
        <div className="sobre-reset" style={{ background: '#fafafa', minHeight: '100vh', padding: '40px 30px' }}>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '26px', fontWeight: '700', color: '#0f172a', margin: 0 }}>
                Reportes y Estadísticas
            </h2>
            <p style={{ color: '#64748b', marginTop: '4px', marginBottom: '30px' }}>Análisis de rendimiento comercial del sistema.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', maxWidth: '900px' }}>
                <div style={{ background: 'white', borderRadius: '12px', padding: '28px', borderTop: '4px solid #f97316', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
                    <p style={{ color: '#64748b', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Ingresos Totales</p>
                    <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '36px', fontWeight: '800', color: '#0f172a', margin: '8px 0 0 0' }}>
                        ${reporte.totalIngresos}
                    </p>
                </div>
                <div style={{ background: 'white', borderRadius: '12px', padding: '28px', borderTop: '4px solid #0f172a', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
                    <p style={{ color: '#64748b', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Órdenes Procesadas</p>
                    <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '36px', fontWeight: '800', color: '#0f172a', margin: '8px 0 0 0' }}>
                        {reporte.totalPedidos} <span style={{ fontSize: '16px', color: '#94a3b8' }}>pedido{reporte.totalPedidos !== 1 ? 's' : ''}</span>
                    </p>
                </div>
                <div style={{ background: 'white', borderRadius: '12px', padding: '28px', borderTop: '4px solid #16a34a', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
                    <p style={{ color: '#64748b', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Producto Top</p>
                    <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '20px', fontWeight: '700', color: '#0f172a', margin: '8px 0 0 0' }}>
                        {reporte.productoMasVendido}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Reportes;