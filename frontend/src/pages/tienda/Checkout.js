import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';

const Checkout = () => {
    const { items, total, vaciarCarrito } = useContext(CartContext);
    const navigate = useNavigate();
    const [paso, setPaso] = useState(1);
    const [datos, setDatos] = useState({ nombre: '', correo: '', telefono: '', direccion: '' });
    const [tarjeta, setTarjeta] = useState({ numero: '', nombreTarjeta: '', vencimiento: '', cvv: '' });
    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState('');

    const handleChangeDatos = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

    const handleChangeTarjeta = (e) => {
        const { name, value } = e.target;
        let valorLimpio = value;

        if (name === 'numero') {
            valorLimpio = value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
        } else if (name === 'cvv') {
            valorLimpio = value.replace(/\D/g, '').slice(0, 3);
        } else if (name === 'vencimiento') {
            valorLimpio = value.replace(/\D/g, '').slice(0, 4);
            if (valorLimpio.length > 2) {
                valorLimpio = valorLimpio.slice(0, 2) + '/' + valorLimpio.slice(2);
            }
        } else if (name === 'nombreTarjeta') {
            valorLimpio = value.replace(/[^a-zA-ZÀ-ÿ\s]/g, '');
        }

        setTarjeta({ ...tarjeta, [name]: valorLimpio });
    };

    const irAPago = (e) => {
        e.preventDefault();
        if (!datos.nombre.trim()) {
            setError('El nombre es obligatorio');
            return;
        }
        if (datos.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo)) {
            setError('Ingresa un correo válido (debe contener @)');
            return;
        }
        setError('');
        setPaso(2);
    };

    const confirmarPago = async (e) => {
        e.preventDefault();
        const numeroLimpio = tarjeta.numero.replace(/\s/g, '');
        if (!numeroLimpio || numeroLimpio.length < 16) {
            setError('El número de tarjeta debe tener 16 dígitos');
            return;
        }
        if (!tarjeta.nombreTarjeta.trim()) {
            setError('Ingresa el nombre en la tarjeta');
            return;
        }
        if (!tarjeta.vencimiento || tarjeta.vencimiento.length < 5) {
            setError('Ingresa la fecha de vencimiento completa (MM/AA)');
            return;
        }
        if (!tarjeta.cvv || tarjeta.cvv.length < 3) {
            setError('El CVV debe tener 3 dígitos');
            return;
        }

        setEnviando(true);
        setError('');

        try {
            const res = await fetch('http://localhost:5000/api/pedidos', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    cliente: datos,
                    items: items.map(i => ({ id: i.id, nombre: i.nombre, cantidad: i.cantidad, precio: i.precio }))
                })
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.mensaje || 'Error al procesar el pedido');
                setEnviando(false);
                return;
            }

            setPaso(3);
            vaciarCarrito();
        } catch (err) {
            setError('No se pudo conectar con el servidor');
        } finally {
            setEnviando(false);
        }
    };

    if (items.length === 0 && paso !== 3) {
        navigate('/catalogo');
        return null;
    }

    const inputStyle = {
        width: '100%', padding: '10px 14px', border: '1px solid #d1d5db',
        borderRadius: '8px', fontSize: '14px', marginTop: '4px'
    };
    const labelStyle = { fontSize: '13px', fontWeight: '600', color: '#374151' };

    if (paso === 3) {
        return (
            <div style={{ background: '#fafafa', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center', maxWidth: '400px', padding: '20px' }}>
                    <div style={{ fontSize: '48px', marginBottom: '10px' }}>✅</div>
                    <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '26px', fontWeight: '700', color: '#0f172a' }}>
                        ¡Pedido confirmado!
                    </h2>
                    <p style={{ color: '#64748b', marginTop: '10px' }}>
                        Te enviamos la factura a tu correo. Gracias por tu compra.
                    </p>
                    <button
                        onClick={() => navigate('/catalogo')}
                        style={{ marginTop: '25px', background: '#0f172a', color: 'white', padding: '12px 28px', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}
                    >
                        Seguir comprando
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={{ background: '#fafafa', minHeight: '100vh', padding: '40px 20px' }}>
            <div style={{
                maxWidth: '900px', margin: '0 auto',
                display: 'flex', gap: '30px', flexWrap: 'wrap',
                alignItems: 'flex-start'
            }}>

                <div style={{ flex: '1 1 380px' }}>
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
                        <div style={{ width: '30px', height: '4px', borderRadius: '2px', background: '#f97316' }} />
                        <div style={{ width: '30px', height: '4px', borderRadius: '2px', background: paso >= 2 ? '#f97316' : '#e5e7eb' }} />
                    </div>

                    <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '24px', fontWeight: '700', color: '#0f172a', marginBottom: '20px' }}>
                        {paso === 1 ? 'Tus datos' : 'Método de pago'}
                    </h2>

                    {paso === 1 && (
                        <form onSubmit={irAPago}>
                            <div style={{ marginBottom: '14px' }}>
                                <label style={labelStyle}>Nombre completo *</label>
                                <input type="text" name="nombre" value={datos.nombre} onChange={handleChangeDatos} style={inputStyle} />
                            </div>
                            <div style={{ marginBottom: '14px' }}>
                                <label style={labelStyle}>Correo (para enviarte la factura)</label>
                                <input type="email" name="correo" value={datos.correo} onChange={handleChangeDatos} style={inputStyle} placeholder="ejemplo@correo.com" />
                            </div>
                            <div style={{ marginBottom: '14px' }}>
                                <label style={labelStyle}>Teléfono</label>
                                <input
                                    type="text" name="telefono"
                                    value={datos.telefono}
                                    onChange={(e) => setDatos({ ...datos, telefono: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                                    style={inputStyle}
                                />
                            </div>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={labelStyle}>Dirección de envío</label>
                                <input
                                    type="text" name="direccion"
                                    value={datos.direccion}
                                    onChange={handleChangeDatos}
                                    style={inputStyle}
                                    placeholder="Calle, número, ciudad"
                                />
                            </div>
                            {error && <p style={{ color: '#dc2626', fontSize: '14px', marginBottom: '14px' }}>{error}</p>}
                            <button type="submit" style={{ width: '100%', background: '#f97316', color: 'white', padding: '13px', border: 'none', borderRadius: '8px', fontWeight: '600', fontSize: '15px', cursor: 'pointer' }}>
                                Continuar al pago
                            </button>
                        </form>
                    )}

                    {paso === 2 && (
                        <form onSubmit={confirmarPago}>
                            <div style={{
                                background: 'linear-gradient(135deg, #0f172a, #1f2937)',
                                borderRadius: '14px', padding: '22px', color: 'white', marginBottom: '24px'
                            }}>
                                <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '20px' }}>💳 Tarjeta</p>
                                <p style={{ fontSize: '20px', letterSpacing: '2px', fontFamily: 'monospace' }}>
                                    {tarjeta.numero || '•••• •••• •••• ••••'}
                                </p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '18px' }}>
                                    <span style={{ fontSize: '13px', textTransform: 'uppercase' }}>{tarjeta.nombreTarjeta || 'NOMBRE APELLIDO'}</span>
                                    <span style={{ fontSize: '13px' }}>{tarjeta.vencimiento || 'MM/AA'}</span>
                                </div>
                            </div>

                            <div style={{ marginBottom: '14px' }}>
                                <label style={labelStyle}>Número de tarjeta</label>
                                <input
                                    type="text" name="numero" inputMode="numeric" maxLength="19" placeholder="1234 5678 9012 3456"
                                    value={tarjeta.numero} onChange={handleChangeTarjeta} style={inputStyle}
                                />
                            </div>
                            <div style={{ marginBottom: '14px' }}>
                                <label style={labelStyle}>Nombre en la tarjeta</label>
                                <input
                                    type="text" name="nombreTarjeta" placeholder="Como aparece en la tarjeta"
                                    value={tarjeta.nombreTarjeta} onChange={handleChangeTarjeta} style={inputStyle}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                                <div style={{ flex: 1 }}>
                                    <label style={labelStyle}>Vencimiento</label>
                                    <input
                                        type="text" name="vencimiento" inputMode="numeric" placeholder="MM/AA" maxLength="5"
                                        value={tarjeta.vencimiento} onChange={handleChangeTarjeta} style={inputStyle}
                                    />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label style={labelStyle}>CVV</label>
                                    <input
                                        type="text" name="cvv" inputMode="numeric" placeholder="123" maxLength="3"
                                        value={tarjeta.cvv} onChange={handleChangeTarjeta} style={inputStyle}
                                    />
                                </div>
                            </div>

                            {error && <p style={{ color: '#dc2626', fontSize: '14px', marginBottom: '14px' }}>{error}</p>}

                            <button
                                type="submit" disabled={enviando}
                                style={{
                                    width: '100%', background: enviando ? '#9ca3af' : '#f97316', color: 'white',
                                    padding: '13px', border: 'none', borderRadius: '8px', fontWeight: '600',
                                    fontSize: '15px', cursor: enviando ? 'not-allowed' : 'pointer', marginBottom: '10px'
                                }}
                            >
                                {enviando ? 'Procesando pago...' : `Pagar $${total.toFixed(2)}`}
                            </button>
                            <button
                                type="button" onClick={() => setPaso(1)}
                                style={{ width: '100%', background: 'transparent', color: '#64748b', padding: '10px', border: 'none', fontSize: '14px', cursor: 'pointer' }}
                            >
                                ← Volver
                            </button>
                            <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '12px', marginTop: '10px' }}>
                                🔒 Pago simulado, no se procesa ningún cargo real.
                            </p>
                        </form>
                    )}
                </div>

                <div style={{ flex: '1 1 300px', maxWidth: '340px' }}>
                    <div style={{ background: 'white', borderRadius: '12px', padding: '20px', border: '1px solid #e5e7eb', position: 'sticky', top: '20px' }}>
                        <h3 style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', marginBottom: '16px' }}>
                            Resumen del pedido
                        </h3>
                        {items.map(item => (
                            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f1f5f9' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <img src={item.imagen_url} alt={item.nombre} style={{ width: '44px', height: '44px', objectFit: 'contain', background: '#f8fafc', borderRadius: '6px' }} />
                                    <div>
                                        <p style={{ fontSize: '13px', fontWeight: '500', color: '#0f172a', margin: 0 }}>{item.nombre}</p>
                                        <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0 }}>Cantidad: {item.cantidad}</p>
                                    </div>
                                </div>
                                <p style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a', margin: 0, whiteSpace: 'nowrap' }}>
                                    ${(item.precio * item.cantidad).toFixed(2)}
                                </p>
                            </div>
                        ))}
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px', paddingTop: '12px', borderTop: '2px solid #f1f5f9' }}>
                            <span style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a' }}>Total</span>
                            <span style={{ fontSize: '18px', fontWeight: '700', color: '#f97316' }}>${total.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Checkout;