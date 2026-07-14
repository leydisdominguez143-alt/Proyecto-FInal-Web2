import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Productos = () => {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        cargarProductos();
    }, []);

    const cargarProductos = () => {
        const token = localStorage.getItem('token');
        fetch('http://localhost:5000/api/productos', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        })
            .then(res => {
                if (res.status === 401) {
                    navigate('/login');
                    return null;
                }
                if (!res.ok) throw new Error(`Error del servidor (${res.status})`);
                return res.json();
            })
            .then(data => {
                if (data === null) return;
                setProductos(Array.isArray(data) ? data : []);
                setCargando(false);
            })
            .catch(err => {
                console.error("Error cargando productos:", err);
                setError('No se pudieron cargar los productos. Intenta de nuevo.');
                setCargando(false);
            });
    };

    const handleEliminar = async (id, nombre) => {
        const confirmar = window.confirm(`¿Eliminar "${nombre}"? Esta acción no se puede deshacer.`);
        if (!confirmar) return;

        const token = localStorage.getItem('token');
        try {
            const res = await fetch(`http://localhost:5000/api/productos/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                setProductos(prev => prev.filter(p => p.id !== id));
            } else {
                alert('No se pudo eliminar el producto.');
            }
        } catch (err) {
            console.error("Error eliminando:", err);
            alert('Error de conexión al eliminar.');
        }
    };

    if (cargando) {
        return (
            <div style={styles.container}>
                <p style={styles.mensajeCarga}>Cargando productos...</p>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <div style={styles.headerRow}>
                <div>
                    <h2 style={styles.titulo}>Catálogo de Productos</h2>
                    <p style={styles.subtitulo}>Gestiona el inventario de productos disponibles.</p>
                </div>
                <button onClick={() => navigate('/agregar-producto')} style={styles.botonAgregar}>
                    + Agregar Nuevo Producto
                </button>
            </div>

            {error && <div style={styles.errorBox}>{error}</div>}
            {!error && productos.length === 0 && (
                <p style={styles.vacio}>No hay productos registrados todavía.</p>
            )}

            <div style={styles.grid}>
                {productos.map((producto) => (
                    <div
                        key={producto.id}
                        style={styles.card}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,0,0,0.10)';
                            e.currentTarget.style.borderColor = '#d6dbe3';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = 'none';
                            e.currentTarget.style.borderColor = '#e8e9ec';
                        }}
                    >
                        <div style={styles.imagenWrapper}>
                            {producto.imagen_url ? (
                                <img
                                    src={producto.imagen_url}
                                    alt={producto.nombre}
                                    style={styles.imagen}
                                    onError={(e) => { e.target.src = '/placeholder-producto.png'; }}
                                />
                            ) : (
                                <div style={styles.sinImagen}>Sin imagen</div>
                            )}
                            {producto.stock <= 0 && (
                                <span style={styles.badgeAgotado}>Agotado</span>
                            )}
                        </div>

                        <div style={styles.cardBody}>
                            <span style={styles.categoria}>{producto.categoria}</span>
                            <h3 style={styles.nombreProducto}>{producto.nombre}</h3>

                            <div style={styles.filaPrecioStock}>
                                <span style={styles.precio}>${producto.precio}</span>
                                <span style={styles.stockTexto}>
                                    {producto.stock > 0 ? `${producto.stock} disponibles` : 'Sin stock'}
                                </span>
                            </div>

                            <div style={styles.accionesRow}>
                                <button
                                    onClick={() => navigate(`/editar-producto/${producto.id}`)}
                                    style={styles.botonEditar}
                                >
                                    Editar
                                </button>
                                <button
                                    onClick={() => handleEliminar(producto.id, producto.nombre)}
                                    style={styles.botonEliminar}
                                    aria-label="Eliminar producto"
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polyline points="3 6 5 6 21 6" />
                                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                        <path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const styles = {
    container: { padding: '30px 40px', backgroundColor: '#f7f8fa', minHeight: '100vh' },
    headerRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '28px' },
    titulo: { margin: 0, fontSize: '24px', fontWeight: 700, color: '#1a2333' },
    subtitulo: { margin: '4px 0 0', color: '#6b7280', fontSize: '14px' },
    botonAgregar: {
        backgroundColor: '#f7941e', color: '#fff', border: 'none', borderRadius: '8px',
        padding: '10px 20px', fontWeight: 600, fontSize: '14px', cursor: 'pointer'
    },
    mensajeCarga: { color: '#6b7280', fontSize: '15px' },
    vacio: { color: '#6b7280', fontSize: '15px' },
    errorBox: {
        backgroundColor: '#fdecea', color: '#c62828', padding: '12px 16px',
        borderRadius: '8px', marginBottom: '20px', fontSize: '14px'
    },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(216px, 1fr))', gap: '18px' },
    card: {
        backgroundColor: '#fff', borderRadius: '10px', border: '1px solid #e8e9ec',
        overflow: 'hidden', display: 'flex', flexDirection: 'column',
        transition: 'box-shadow 0.15s ease, border-color 0.15s ease'
    },
    imagenWrapper: {
        position: 'relative',
        width: '180px',
        height: '180px',
        margin: '0 auto',
        backgroundColor: '#fafafa',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
    },
    imagen: {
        maxWidth: '100%',
        maxHeight: '100%',
        objectFit: 'contain'
    },
    sinImagen: { color: '#9aa1ac', fontSize: '13px' },
    badgeAgotado: {
        position: 'absolute', top: '10px', left: '10px',
        backgroundColor: '#fdecea', color: '#c62828',
        fontSize: '11px', fontWeight: 700, padding: '3px 9px',
        borderRadius: '20px', textTransform: 'uppercase', letterSpacing: '0.3px'
    },
    cardBody: { padding: '12px 14px 14px', borderTop: '1px solid #f0f1f3' },
    categoria: { fontSize: '11px', fontWeight: 600, letterSpacing: '0.4px', textTransform: 'uppercase', color: '#9aa1ac' },
    nombreProducto: {
        margin: '4px 0 10px', fontSize: '14px', fontWeight: 600, color: '#1a2333',
        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
        overflow: 'hidden', minHeight: '36px', lineHeight: '1.3'
    },
    filaPrecioStock: { display: 'flex', flexDirection: 'column', gap: '2px', marginBottom: '12px' },
    precio: { fontSize: '19px', fontWeight: 700, color: '#1a2333' },
    stockTexto: { fontSize: '12px', color: '#6b7280' },
    accionesRow: { display: 'flex', gap: '8px' },
    botonEditar: {
        flex: 1, padding: '8px', fontSize: '13px', fontWeight: 600, cursor: 'pointer',
        border: '1px solid #d6dbe3', backgroundColor: '#fff', color: '#1a2333', borderRadius: '6px',
        transition: 'background-color 0.15s ease'
    },
    botonEliminar: {
        width: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', border: '1px solid #f3c9c9', backgroundColor: '#fff',
        color: '#c62828', borderRadius: '6px'
    }
};

export default Productos;