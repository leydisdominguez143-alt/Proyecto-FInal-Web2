import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [items, setItems] = useState(() => {
        const guardado = localStorage.getItem('carrito');
        return guardado ? JSON.parse(guardado) : [];
    });

    useEffect(() => {
        localStorage.setItem('carrito', JSON.stringify(items));
    }, [items]);

    const agregarAlCarrito = (producto, cantidad = 1) => {
        setItems(prev => {
            const existe = prev.find(i => i.id === producto.id);
            if (existe) {
                return prev.map(i =>
                    i.id === producto.id ? { ...i, cantidad: i.cantidad + cantidad } : i
                );
            }
            return [...prev, { ...producto, cantidad }];
        });
    };

    const quitarDelCarrito = (id) => {
        setItems(prev => prev.filter(i => i.id !== id));
    };

    const cambiarCantidad = (id, cantidad) => {
        if (cantidad <= 0) {
            quitarDelCarrito(id);
            return;
        }
        setItems(prev => prev.map(i => i.id === id ? { ...i, cantidad } : i));
    };

    const vaciarCarrito = () => setItems([]);

    const total = items.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
    const cantidadTotal = items.reduce((acc, i) => acc + i.cantidad, 0);

    return (
        <CartContext.Provider value={{
            items, agregarAlCarrito, quitarDelCarrito, cambiarCantidad, vaciarCarrito, total, cantidadTotal
        }}>
            {children}
        </CartContext.Provider>
    );
};