import React, { useState, useEffect } from 'react';

const Dashboard = () => {
    const [resumen, setResumen] = useState({ totalVentas: 0, totalProductos: 0 });
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const cargarMetricas = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await fetch('http://localhost:5000/api/ventas/dashboard', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                setResumen(data);
            } catch (error) {
                console.error("Error al cargar métricas:", error);
            } finally {
                setCargando(false);
            }
        };
        cargarMetricas();
    }, []);

    if (cargando) {
        return (
            <div style={{ background: '#fafafa', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p style={{ color: '#94a3b8' }}>Cargando métricas del sistema...</p>
            </div>
        );
    }

    return (
        <div style={{ background: '#fafafa', minHeight: '100vh', padding: '40px 30px' }}>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '26px', fontWeight: '700', color: '#0f172a', margin: 0 }}>
                Panel de Control
            </h2>
            <p style={{ color: '#64748b', marginTop: '6px', marginBottom: '30px' }}>
                Bienvenido al sistema de gestión comercial.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', maxWidth: '900px' }}>
                <div style={{ background: 'white', borderRadius: '12px', padding: '32px', borderTop: '4px solid #f97316', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
                    <p style={{ color: '#64748b', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Ventas</p>
                    <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '44px', fontWeight: '800', color: '#0f172a', margin: '10px 0 0 0' }}>
                        ${resumen.totalVentas || 0}
                    </p>
                </div>
                <div style={{ background: 'white', borderRadius: '12px', padding: '32px', borderTop: '4px solid #0f172a', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
                    <p style={{ color: '#64748b', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Productos en Catálogo</p>
                    <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '44px', fontWeight: '800', color: '#0f172a', margin: '10px 0 0 0' }}>
                        {resumen.totalProductos || 0} <span style={{ fontSize: '20px', color: '#94a3b8' }}>uds.</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;