import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
    const [correo, setCorreo] = useState('');
    const [contrasenia, setContrasenia] = useState('');
    const [error, setError] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ correo, contrasenia })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.mensaje || 'Error en login');
            login(data.usuario, data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '100px auto', padding: '20px' }} className="card">
            <h2>💻 Iniciar Sesión</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <label>Correo Electrónico:</label>
                <input type="email" className="input" value={correo} onChange={e => setCorreo(e.target.value)} required placeholder="admin@tecnologia.com"/>
                <label>Contraseña:</label>
                <input type="password" className="input" value={contrasenia} onChange={e => setContrasenia(e.target.value)} required placeholder="admin123"/>
                <button type="submit" className="btn" style={{ width: '100%', marginTop: '10px' }}>Ingresar al Sistema</button>
            </form>
        </div>
    );
};

export default Login;