import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    if (!user) return null;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const esActivo = (ruta) => location.pathname === ruta;

    const getLinkStyle = (ruta) => ({
        color: esActivo(ruta) ? '#ffffff' : '#94a3b8',
        textDecoration: 'none',
        fontSize: '14px',
        fontWeight: esActivo(ruta) ? 600 : 500,
        paddingBottom: '6px',
        borderBottom: esActivo(ruta) ? '2px solid #f97316' : '2px solid transparent',
        transition: 'color 0.15s ease, border-color 0.15s ease'
    });

    return (
        <nav style={{
            background: '#0f172a',
            padding: '18px 28px',
            color: 'white',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: '0 2px 10px rgba(0,0,0,0.25)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            position: 'sticky',
            top: 0,
            zIndex: 10
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img src="images/logodl.png" alt="D&L Digital" style={{ height: '38px', width: '38px' }} />
                <span style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: '700', fontSize: '20px' }}>
                    D&L <span style={{ color: '#f97316' }}>Admin</span>
                </span>
            </div>

            <div style={{ display: 'flex', gap: '26px', alignItems: 'center' }}>
                <Link
                    to="/dashboard"
                    style={getLinkStyle('/dashboard')}
                    onMouseEnter={(e) => { if (!esActivo('/dashboard')) e.target.style.color = '#e2e8f0'; }}
                    onMouseLeave={(e) => { if (!esActivo('/dashboard')) e.target.style.color = '#94a3b8'; }}
                >
                    Dashboard
                </Link>
                <Link
                    to="/productos"
                    style={getLinkStyle('/productos')}
                    onMouseEnter={(e) => { if (!esActivo('/productos')) e.target.style.color = '#e2e8f0'; }}
                    onMouseLeave={(e) => { if (!esActivo('/productos')) e.target.style.color = '#94a3b8'; }}
                >
                    Productos
                </Link>
                <Link
                    to="/ventas"
                    style={getLinkStyle('/ventas')}
                    onMouseEnter={(e) => { if (!esActivo('/ventas')) e.target.style.color = '#e2e8f0'; }}
                    onMouseLeave={(e) => { if (!esActivo('/ventas')) e.target.style.color = '#94a3b8'; }}
                >
                    Ventas
                </Link>
                <Link
                    to="/clientes"
                    style={getLinkStyle('/clientes')}
                    onMouseEnter={(e) => { if (!esActivo('/clientes')) e.target.style.color = '#e2e8f0'; }}
                    onMouseLeave={(e) => { if (!esActivo('/clientes')) e.target.style.color = '#94a3b8'; }}
                >
                    Clientes
                </Link>
                <Link
                    to="/reportes"
                    style={getLinkStyle('/reportes')}
                    onMouseEnter={(e) => { if (!esActivo('/reportes')) e.target.style.color = '#e2e8f0'; }}
                    onMouseLeave={(e) => { if (!esActivo('/reportes')) e.target.style.color = '#94a3b8'; }}
                >
                    Reportes
                </Link>

                <span style={{
                    fontSize: '13px',
                    color: '#64748b',
                    paddingLeft: '20px',
                    borderLeft: '1px solid rgba(255,255,255,0.12)'
                }}>
                    Hola, {user.nombre || 'Usuario'}
                </span>

                <button
                    onClick={handleLogout}
                    style={{
                        background: '#f97316',
                        color: 'white',
                        border: 'none',
                        padding: '8px 18px',
                        borderRadius: '6px',
                        fontSize: '13px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'background-color 0.15s ease'
                    }}
                    onMouseEnter={(e) => { e.target.style.backgroundColor = '#ea580c'; }}
                    onMouseLeave={(e) => { e.target.style.backgroundColor = '#f97316'; }}
                >
                    Salir
                </button>
            </div>
        </nav>
    );
};

export default Navbar;