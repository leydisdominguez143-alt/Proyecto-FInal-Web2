import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';

const ProductoDetalle = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { agregarAlCarrito } = useContext(CartContext);
    const [producto, setProducto] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        fetch(`http://localhost:5000/api/productos/${id}`)
            .then(res => res.json())
            .then(data => {
                setProducto(data);
                setCargando(false);
            })
            .catch(err => {
                console.error('Error cargando producto:', err);
                setCargando(false);
            });
    }, [id]);

    if (cargando) {
        return (
            <div className="bg-tienda-fondo min-h-screen flex items-center justify-center">
                <p className="text-gray-400">Cargando producto...</p>
            </div>
        );
    }

    if (!producto || producto.mensaje) {
        return (
            <div className="bg-tienda-fondo min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-gray-400 text-lg">Producto no encontrado</p>
                    <button
                        onClick={() => navigate('/catalogo')}
                        className="mt-4 bg-tienda-azul-oscuro text-white px-6 py-2 rounded-lg"
                    >
                        Volver al catálogo
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-tienda-fondo min-h-screen">
            <div className="w-full px-4 py-10">
                <button
                    onClick={() => navigate('/catalogo')}
                    className="text-sm text-gray-500 hover:text-tienda-azul-oscuro transition-colors mb-6 flex items-center gap-1"
                >
                    ← Volver al catálogo
                </button>

                <div className="bg-white border border-gray-200 rounded-xl p-8 flex flex-col md:flex-row gap-10 max-w-4xl">
                    {/* Imagen */}
                    <div className="w-full md:w-80 shrink-0 bg-gray-50 rounded-xl flex items-center justify-center p-6">
                        <img
                            src={producto.imagen_url || 'https://via.placeholder.com/300x300?text=Sin+imagen'}
                            alt={producto.nombre}
                            className="max-h-72 max-w-full object-contain"
                        />
                    </div>

                    {/* Info */}
                    <div className="flex-1 flex flex-col">
                        <p className="text-xs text-gray-400 uppercase tracking-wider">{producto.categoria}</p>
                        <h1 className="font-display text-2xl font-bold text-tienda-azul-oscuro mt-2">
                            {producto.nombre}
                        </h1>
                        <p className="font-display text-4xl font-bold text-tienda-azul-oscuro mt-6">
                            ${producto.precio}
                        </p>
                        <p className={`text-sm mt-2 ${producto.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                            {producto.stock > 0 ? `${producto.stock} unidades disponibles` : 'Agotado'}
                        </p>
                         {producto.descripcion && (
                        <p className="text-gray-500 text-sm mt-4 leading-relaxed">
                            {producto.descripcion}
                        </p>
                    )}

                        <button
                            onClick={() => {
                                agregarAlCarrito(producto);
                                navigate('/carrito');
                            }}
                            disabled={producto.stock <= 0}
                            className={`mt-8 py-3 px-8 rounded-lg font-semibold text-white transition-colors w-full md:w-auto ${
                                producto.stock > 0
                                    ? 'bg-tienda-acento hover:bg-orange-600'
                                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                            }`}
                        >
                            {producto.stock > 0 ? 'Agregar al carrito' : 'Agotado'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductoDetalle;