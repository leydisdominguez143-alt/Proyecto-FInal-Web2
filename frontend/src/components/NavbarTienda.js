import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const NavbarTienda = () => {
    const { cantidadTotal } = useContext(CartContext);
    const location = useLocation();

    const esActivo = (ruta) => location.pathname === ruta;

    return (
        <nav className="bg-tienda-azul-oscuro px-6 py-5 flex justify-between items-center sticky top-0 z-10 shadow-lg border-b border-white/10">
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
                <img src="images/logodl.png" alt="D&L Digital" style={{ height: '42px', width: '42px' }} />
                <span className="font-display text-white text-2xl font-bold tracking-tight">
                    D&L <span className="text-tienda-acento">Digital</span>
                </span>
            </Link>

            <div className="flex items-center gap-8 text-base font-medium">
                <Link
                    to="/"
                    className={`pb-1 border-b-2 transition-colors ${
                        esActivo('/')
                            ? 'text-white border-tienda-acento'
                            : 'text-gray-300 border-transparent hover:text-white hover:border-white/40'
                    }`}
                >
                    Inicio
                </Link>
                <Link
                    to="/catalogo"
                    className={`pb-1 border-b-2 transition-colors ${
                        esActivo('/catalogo')
                            ? 'text-white border-tienda-acento'
                            : 'text-gray-300 border-transparent hover:text-white hover:border-white/40'
                    }`}
                >
                    Catálogo
                </Link>
                <Link
                    to="/sobre-nosotros"
                    className={`pb-1 border-b-2 transition-colors ${
                        esActivo('/sobre-nosotros')
                            ? 'text-white border-tienda-acento'
                            : 'text-gray-300 border-transparent hover:text-white hover:border-white/40'
                    }`}
                >
                    Sobre Nosotros
                </Link>

                <Link
                    to="/carrito"
                    className={`relative flex items-center gap-1.5 transition-colors ${
                        esActivo('/carrito') ? 'text-white' : 'text-gray-300 hover:text-white'
                    }`}
                >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="9" cy="21" r="1" />
                        <circle cx="20" cy="21" r="1" />
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                    {cantidadTotal > 0 && (
                        <span className="absolute -top-2 -right-2 bg-tienda-acento text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center leading-none">
                            {cantidadTotal}
                        </span>
                    )}
                </Link>

                <Link
                    to="/login"
                    className="text-gray-400 hover:text-tienda-acento transition-colors"
                    title="Acceso administrador"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                </Link>
            </div>
        </nav>
    );
};

export default NavbarTienda;