import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminPanel = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        // En lugar de importar el controlador, llamamos a la ruta de la API
        const token = localStorage.getItem('token');
        axios.get('http://localhost:5000/api/dashboard', {
            headers: { Authorization: `Bearer ${token}` }
        })
        .then(res => setData(res.data))
        .catch(err => console.error("Error al obtener datos:", err));
    }, []);

    return (
        <div>
            <h1>Panel Administrativo</h1>
            {/* Aquí muestras los datos que vienen del backend */}
            {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
        </div>
    );
};

export default AdminPanel;