import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputForm from '../components/InputForm';

const AgregarProducto = () => {
    const [formData, setFormData] = useState({ nombre: '', categoria: '', precio: '', stock: '', descripcion: '' });
    const [imagen, setImagen] = useState(null);
    const [preview, setPreview] = useState(null);
    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImagenChange = (e) => {
        const archivo = e.target.files[0];
        if (!archivo) return;

        const tiposPermitidos = ['image/jpeg', 'image/png', 'image/webp'];
        if (!tiposPermitidos.includes(archivo.type)) {
            setError('Solo se permiten imágenes JPG, PNG o WEBP.');
            return;
        }
        if (archivo.size > 5 * 1024 * 1024) {
            setError('La imagen no debe superar 5MB.');
            return;
        }

        setError(null);
        setImagen(archivo);
        setPreview(URL.createObjectURL(archivo));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setGuardando(true);
        setError(null);
        const token = localStorage.getItem('token');

        const dataEnviar = new FormData();
        dataEnviar.append('nombre', formData.nombre);
        dataEnviar.append('categoria', formData.categoria);
        dataEnviar.append('precio', formData.precio);
        dataEnviar.append('stock', formData.stock);
        dataEnviar.append('descripcion', formData.descripcion);
        if (imagen) dataEnviar.append('imagen', imagen);

        try {
            const res = await fetch('http://localhost:5000/api/productos', {
                method: 'POST',
                headers: {
                    // NO pongas 'Content-Type' aquí: el navegador lo define
                    // automáticamente con el boundary correcto para FormData
                    'Authorization': `Bearer ${token}`
                },
                body: dataEnviar
            });

            if (res.ok) {
                navigate('/productos');
            } else {
                const data = await res.json().catch(() => ({}));
                setError(data.error || 'Error al agregar el producto.');
            }
        } catch (err) {
            console.error("Error:", err);
            setError('No se pudo conectar con el servidor.');
        } finally {
            setGuardando(false);
        }
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.titulo}>Nuevo Producto</h2>

            {error && <div style={styles.errorBox}>{error}</div>}

            <form onSubmit={handleSubmit}>
                <InputForm label="Nombre" name="nombre" value={formData.nombre} onChange={handleChange} required />
                <InputForm label="Categoría" name="categoria" value={formData.categoria} onChange={handleChange} required />
                <InputForm label="Precio" type="number" name="precio" value={formData.precio} onChange={handleChange} required />
                <InputForm label="Stock" type="number" name="stock" value={formData.stock} onChange={handleChange} step="1" required />
                <label style={styles.label}>Descripción (opcional)</label>
                <textarea
                    name="descripcion"
                    value={formData.descripcion}
                    onChange={handleChange}
                    rows={3}
                    style={styles.textarea}
                    placeholder="Breve descripción del producto..."
                />
                <label style={styles.label}>Imagen del producto</label>
                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImagenChange}
                    style={styles.inputFile}
                />

                {preview && (
                    <div style={styles.previewWrapper}>
                        <img src={preview} alt="Vista previa" style={styles.previewImg} />
                    </div>
                )}

                <button type="submit" disabled={guardando} style={styles.boton}>
                    {guardando ? 'Guardando...' : 'Guardar Producto'}
                </button>
            </form>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '480px',
        margin: '2rem auto',
        backgroundColor: '#fff',
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
    },
    titulo: {
        margin: '0 0 20px',
        color: '#0f1f3d',
        fontSize: '22px',
        fontWeight: 700
    },
    label: {
        display: 'block',
        fontSize: '13px',
        fontWeight: 600,
        color: '#0f1f3d',
        margin: '14px 0 6px'
    },
    inputFile: {
        width: '100%',
        fontSize: '14px'
    },
    previewWrapper: {
        marginTop: '14px',
        width: '100%',
        height: '160px',
        borderRadius: '8px',
        overflow: 'hidden',
        backgroundColor: '#f0f2f5'
    },
    previewImg: {
        width: '100%',
        height: '100%',
        objectFit: 'cover'
    },
    errorBox: {
        backgroundColor: '#fdecea',
        color: '#c62828',
        padding: '10px 14px',
        borderRadius: '6px',
        marginBottom: '16px',
        fontSize: '14px'
    },
    boton: {
        width: '100%',
        padding: '12px',
        marginTop: '20px',
        backgroundColor: '#f7941e',
        color: '#fff',
        border: 'none',
        borderRadius: '6px',
        fontWeight: 600,
        fontSize: '15px',
        cursor: 'pointer'
    }
};

export default AgregarProducto;