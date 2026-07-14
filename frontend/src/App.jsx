import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext, AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import NavbarTienda from './components/NavbarTienda';

import Login from './pages/Login';
import Productos from './pages/Productos';
import Ventas from './pages/Ventas';
import Dashboard from './pages/Dashboard';
import Clientes from './pages/Clientes';
import Reportes from './pages/Reportes';
import AgregarProducto from './pages/AgregarProducto';
import EditarProducto from './pages/EditarProducto';

import Home from './pages/tienda/Home';
import Catalogo from './pages/tienda/Catalogo';
import Carrito from './pages/tienda/Carrito';
import Checkout from './pages/tienda/Checkout';
import SobreNosotros from './pages/tienda/SobreNosotros';
import ProductoDetalle from './pages/tienda/ProductoDetalle';

const RutaProtegida = ({ children }) => {
    const { token } = useContext(AuthContext);
    return token ? children : <Navigate to="/login" replace />;
};

function AppContenido() {
    const { token } = useContext(AuthContext);
    return (
        <BrowserRouter>
            {token ? <Navbar /> : <NavbarTienda />}
            <Routes>
                {/* Tienda pública */}
                <Route path="/" element={token ? <Navigate to="/dashboard" replace /> : <Home />} />
                <Route path="/catalogo" element={<Catalogo />} />
                <Route path="/carrito" element={<Carrito />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/sobre-nosotros" element={<SobreNosotros />} />
                <Route path="/producto/:id" element={<ProductoDetalle />} />

                {/* Login */}
                <Route
                    path="/login"
                    element={token ? <Navigate to="/dashboard" replace /> : <Login />}
                />

                {/* Admin, protegido */}
                <Route path="/dashboard" element={<RutaProtegida><Dashboard /></RutaProtegida>} />
                <Route path="/productos" element={<RutaProtegida><Productos /></RutaProtegida>} />
                <Route path="/ventas" element={<RutaProtegida><Ventas /></RutaProtegida>} />
                <Route path="/clientes" element={<RutaProtegida><Clientes /></RutaProtegida>} />
                <Route path="/reportes" element={<RutaProtegida><Reportes /></RutaProtegida>} />
                <Route path="/agregar-producto" element={<RutaProtegida><AgregarProducto /></RutaProtegida>} />
                <Route path="/editar-producto/:id" element={<RutaProtegida><EditarProducto /></RutaProtegida>} />

                <Route path="*" element={<Navigate to={token ? "/dashboard" : "/"} replace />} />
            </Routes>
        </BrowserRouter>
    );
}

function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <AppContenido />
            </CartProvider>
        </AuthProvider>
    );
}

export default App;