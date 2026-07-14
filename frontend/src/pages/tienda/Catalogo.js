import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';

const Catalogo = () => {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [searchParams] = useSearchParams();
    const [categoriaActiva, setCategoriaActiva] = useState(searchParams.get('categoria') || 'Todos');
    const [mensajeToast, setMensajeToast] = useState('');
    const { agregarAlCarrito } = useContext(CartContext);
    const navigate = useNavigate();

    useEffect(() => {
        fetch('http://localhost:5000/api/productos')
            .then(res => res.json())
            .then(data => {
                setProductos(Array.isArray(data) ? data : []);
                setCargando(false);
            })
            .catch(err => {
                console.error('Error cargando catálogo:', err);
                setCargando(false);
            });
    }, []);

    useEffect(() => {
        const categoriaDesdeUrl = searchParams.get('categoria');
        if (categoriaDesdeUrl) {
            setCategoriaActiva(categoriaDesdeUrl);
        }
    }, [searchParams]);

    const categorias = ['Todos', ...new Set(productos.map(p => p.categoria).filter(Boolean))];
    const productosFiltrados = categoriaActiva === 'Todos'
        ? productos
        : productos.filter(p => p.categoria === categoriaActiva);

    const handleAgregarAlCarrito = (producto) => {
        agregarAlCarrito(producto);
        setMensajeToast(`${producto.nombre} agregado al carrito`);
        setTimeout(() => setMensajeToast(''), 2000);
    };

    if (cargando) {
        return (
            <div className="bg-tienda-fondo min-h-screen flex items-center justify-center">
                <p className="text-gray-400">Cargando catálogo...</p>
            </div>
        );
    }

    return (
        <div className="bg-tienda-fondo min-h-screen">
            {mensajeToast && (
                <div style={{
                    position: 'fixed', bottom: '24px', right: '24px',
                    background: '#0f172a', color: 'white', padding: '14px 22px',
                    borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                    zIndex: 1000, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px',
                    maxWidth: '320px'
                }}>
                    <span style={{ color: '#f97316', fontSize: '18px' }}>✓</span>
                    {mensajeToast}
                </div>
            )}

            <div className="w-full px-4 py-10 flex gap-8">

                {/* Sidebar */}
                <aside className="w-44 shrink-0 pt-1">
                    <h3 className="font-display font-bold text-tienda-azul-oscuro mb-4 text-xs uppercase tracking-wider">
                        Categorías
                    </h3>
                    <ul className="space-y-1">
                        {categorias.map(cat => (
                            <li key={cat}>
                                <button
                                    onClick={() => setCategoriaActiva(cat)}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                                        categoriaActiva === cat
                                            ? 'bg-tienda-azul-oscuro text-white font-semibold'
                                            : 'text-gray-600 hover:bg-gray-100 hover:text-tienda-azul-oscuro'
                                    }`}
                                >
                                    {cat}
                                </button>
                            </li>
                        ))}
                    </ul>
                </aside>

                {/* Contenido */}
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="font-display text-2xl font-bold text-tienda-azul-oscuro">
                            {categoriaActiva === 'Todos' ? 'Nuestro catálogo' : categoriaActiva}
                        </h2>
                        <p className="text-sm text-gray-400">
                            {productosFiltrados.length} producto{productosFiltrados.length !== 1 ? 's' : ''}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                        {productosFiltrados.map(producto => (
                            <div
                                key={producto.id}
                                className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col hover:border-tienda-azul-oscuro transition-colors"
                            >
                                <div
                                    className="aspect-square bg-gray-50 rounded-lg flex items-center justify-center mb-3 overflow-hidden cursor-pointer"
                                    onClick={() => navigate(`/producto/${producto.id}`)}
                                >
                                    <img
                                        src={producto.imagen_url || 'https://via.placeholder.com/200x200?text=Sin+imagen'}
                                        alt={producto.nombre}
                                        className="max-h-full max-w-full object-contain"
                                    />
                                </div>
                                <p
                                    className="text-xs text-gray-400 uppercase tracking-wide cursor-pointer hover:text-tienda-azul-oscuro"
                                    onClick={() => navigate(`/producto/${producto.id}`)}
                                >
                                    {producto.categoria}
                                </p>
                                <h3
                                    className="text-sm font-medium text-tienda-azul-oscuro mt-1 line-clamp-2 flex-1 cursor-pointer hover:text-tienda-acento"
                                    onClick={() => navigate(`/producto/${producto.id}`)}
                                >
                                    {producto.nombre}
                                </h3>
                                <p className="font-display text-xl font-bold text-tienda-azul-oscuro mt-3">
                                    ${producto.precio}
                                </p>
                                <button
                                    onClick={() => handleAgregarAlCarrito(producto)}
                                    disabled={producto.stock <= 0}
                                    className={`mt-3 w-full py-2 rounded-lg text-sm font-semibold transition-colors ${
                                        producto.stock > 0
                                            ? 'bg-tienda-acento hover:bg-orange-600 text-white'
                                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                    }`}
                                >
                                    {producto.stock > 0 ? 'Agregar al carrito' : 'Agotado'}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Catalogo;