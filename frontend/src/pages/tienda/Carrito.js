import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';

const Carrito = () => {
    const { items, cambiarCantidad, quitarDelCarrito, total } = useContext(CartContext);
    const navigate = useNavigate();

    if (items.length === 0) {
        return (
            <div className="bg-tienda-fondo min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="font-display text-2xl font-bold text-tienda-azul-oscuro">
                        Tu carrito está vacío
                    </h2>
                    <button
                        onClick={() => navigate('/catalogo')}
                        className="mt-6 bg-tienda-azul-oscuro hover:bg-tienda-azul text-white font-semibold px-8 py-3 rounded-lg transition-colors"
                    >
                        Ir al catálogo
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-tienda-fondo min-h-screen">
            <div className="max-w-4xl mx-auto px-6 py-12">
                <h2 className="font-display text-3xl font-bold text-tienda-azul-oscuro mb-8">
                    Tu carrito
                </h2>

                <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100 shadow-sm">
                    {items.map(item => (
                        <div key={item.id} className="flex items-center justify-between p-5">
                            <div className="flex items-center gap-5">
                                <div className="w-24 h-24 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0">
                                    <img src={item.imagen_url} alt={item.nombre} className="max-h-full max-w-full object-contain" />
                                </div>
                                <div>
                                    <p className="font-medium text-tienda-azul-oscuro text-base mb-1">{item.nombre}</p>
                                    <p className="text-gray-400 text-sm">${item.precio} c/u</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-3 bg-gray-50 rounded-full px-2 py-1">
                                    <button
                                        onClick={() => cambiarCantidad(item.id, item.cantidad - 1)}
                                        className="w-9 h-9 rounded-full bg-white border border-gray-300 text-gray-500 hover:border-tienda-azul-oscuro hover:text-tienda-azul-oscuro transition-colors text-lg flex items-center justify-center"
                                    >
                                        −
                                    </button>
                                    <span className="w-6 text-center font-medium text-tienda-azul-oscuro">{item.cantidad}</span>
                                    <button
                                        onClick={() => cambiarCantidad(item.id, item.cantidad + 1)}
                                        className="w-9 h-9 rounded-full bg-white border border-gray-300 text-gray-500 hover:border-tienda-azul-oscuro hover:text-tienda-azul-oscuro transition-colors text-lg flex items-center justify-center"
                                    >
                                        +
                                    </button>
                                </div>
                                <button
                                    onClick={() => quitarDelCarrito(item.id)}
                                    className="text-sm text-red-500 hover:text-red-700 transition-colors font-medium"
                                >
                                    Eliminar
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-6 bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex items-center justify-between">
                    <span className="font-display text-2xl font-bold text-tienda-azul-oscuro">
                        Total: ${total.toFixed(2)}
                    </span>
                    <button
                        onClick={() => navigate('/checkout')}
                        className="bg-tienda-acento hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
                    >
                        Continuar al pago
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Carrito;