import React from 'react';

const SobreNosotros = () => {
    return (
        <div className="sobre-reset" style={{ background: '#f1f0ec', minHeight: '100vh' }}>
            <div style={{ width: '100%', padding: '40px 30px' }}>

                {/* Hero con fotos en esquinas */}
                <div style={{
                    background: 'linear-gradient(rgba(15,23,42,0.82), rgba(15,23,42,0.82)), url(https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80) center/cover no-repeat',
                    borderRadius: '16px', padding: '60px 40px', textAlign: 'center',
                    marginBottom: '32px', position: 'relative'
                }}>
                    {/* Foto Leydis - esquina superior izquierda */}
                    <div style={{ position: 'absolute', top: '20px', left: '20px', textAlign: 'center' }}>
                        <img
                            src= "/images/leydis.jpg"
                            alt="Leydis Domínguez"
                            style={{
                                width: '230px', height: '230px', borderRadius: '14px',
                                objectFit: 'cover', border: '2px solid #f97316',
                                marginBottom: '8px', display: 'block'
                            }}
                        />
                        <p style={{ color: 'white', fontSize: '14px', fontWeight: '600', margin: 0 }}>Leydis Domínguez</p>
                        <p style={{ color: 'white', fontSize: '13px', margin: 0 }}>Co-fundadora</p>
                    </div>

                    {/* Foto Daniel - esquina superior derecha */}
                    <div style={{ position: 'absolute', top: '20px', right: '20px', textAlign: 'center' }}>
                        <img
                            src="/images/daniel.jpg"
                            alt="Daniel Asprilla"
                            style={{
                                width: '230px', height: '230px', borderRadius: '14px',
                                objectFit: 'cover', border: '2px solid #f97316',
                                marginBottom: '8px', display: 'block'
                            }}
                        />
                        <p style={{ color: 'white', fontSize: '14px', fontWeight: '600', margin: 0 }}>Daniel Asprilla</p>
                        <p style={{ color: 'white', fontSize: '13px', margin: 0 }}>Co-fundador</p>
                    </div>
                        { /* Contenido central del hero y logo */}
                    <div style={{ display: 'flex', justifyContent: 'center', margin: '0 0 20px 0' }}>
                        <div style={{
                            background: 'rgba(255,255,255,0.08)',
                            borderRadius: '50%',
                            padding: '20px',
                            backdropFilter: 'blur(4px)'
                        }}>
                            <img 
                                src="/images/logodl.png" 
                                alt="Logo D&L Digital" 
                                style={{ 
                                    width: '150px', 
                                    height: '150px', 
                                    objectFit: 'contain',
                                    filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.4))'
                                }} 
                            />
                        </div>
                        </div>
                    <p style={{ color: 'white', fontSize: '17px', maxWidth: '480px', margin: '0 auto 32px auto' }}>
                        Tu tienda de tecnología online — celulares, laptops, tablets y más.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
                        <div>
                            <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '36px', fontWeight: '800', color: '#f97316', margin: 0 }}>100+</p>
                            <p style={{ color: 'white', fontSize: '13px', margin: 0 }}>Productos</p>
                        </div>
                        <div>
                            <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '36px', fontWeight: '800', color: '#f97316', margin: 0 }}>2</p>
                            <p style={{ color: 'white', fontSize: '13px', margin: 0 }}>Fundadores</p>
                        </div>
                        <div>
                            <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '36px', fontWeight: '800', color: '#f97316', margin: 0 }}>5+</p>
                            <p style={{ color: 'white', fontSize: '13px', margin: 0 }}>Categorías</p>
                        </div>
                        <div>
                            <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '36px', fontWeight: '800', color: '#f97316', margin: 0 }}>100%</p>
                            <p style={{ color: 'white', fontSize: '13px', margin: 0 }}>Online</p>
                        </div>
                    </div>
                </div>

                {/* Quiénes somos */}
                <div style={{ background: '#fdfcfa', borderRadius: '12px', padding: '32px', marginBottom: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', borderTop: '4px solid #f97316' }}>
                    <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '20px', fontWeight: '700', color: '#0f172a', marginBottom: '12px' }}>
                        ¿Quiénes somos?
                    </h2>
                    <p style={{ color: '#475569', lineHeight: '1.8', fontSize: '15px' }}>
                        En D&L Digital, creemos que la tecnología es el motor que impulsa el futuro.
                        Fundada por Daniel y Leydis, nuestra plataforma nace con el propósito de
                        conectar a las personas con dispositivos de vanguardia que simplifican su día a día.
                    </p>
                </div>

                {/* Misión */}
                <div style={{ background: '#fdfcfa', borderRadius: '12px', padding: '32px', marginBottom: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', borderTop: '4px solid #f97316' }}>
                    <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '20px', fontWeight: '700', color: '#0f172a', marginBottom: '12px' }}>
                        Nuestra misión
                    </h2>
                    <p style={{ color: '#475569', lineHeight: '1.8', fontSize: '15px' }}>
                        Ser tu aliado estratégico en tecnología. No solo seleccionamos cuidadosamente
                        cada gadget y equipo que llega a tu hogar, sino que garantizamos que cada
                        producto esté respaldado por calidad y soporte especializado.
                    </p>
                </div>

                {/* Qué nos diferencia */}
                <div style={{ background: '#fdfcfa', borderRadius: '12px', padding: '32px', marginBottom: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', borderTop: '4px solid #f97316' }}>
                    <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '20px', fontWeight: '700', color: '#0f172a', marginBottom: '16px' }}>
                        ¿Qué nos diferencia?
                    </h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
                        <div style={{ background: '#fff7ed', borderRadius: '10px', padding: '16px', borderLeft: '3px solid #f97316' }}>
                            <p style={{ fontWeight: '700', color: '#0f172a', fontSize: '14px', marginBottom: '6px' }}>🎯 Visión clara</p>
                            <p style={{ color: '#64748b', fontSize: '13px', lineHeight: '1.6' }}>Rigor técnico y pasión por el servicio.</p>
                        </div>
                        <div style={{ background: '#fff7ed', borderRadius: '10px', padding: '16px', borderLeft: '3px solid #f97316' }}>
                            <p style={{ fontWeight: '700', color: '#0f172a', fontSize: '14px', marginBottom: '6px' }}>🚀 Innovación</p>
                            <p style={{ color: '#64748b', fontSize: '13px', lineHeight: '1.6' }}>Catálogo con las últimas tendencias digitales.</p>
                        </div>
                        <div style={{ background: '#fff7ed', borderRadius: '10px', padding: '16px', borderLeft: '3px solid #f97316' }}>
                            <p style={{ fontWeight: '700', color: '#0f172a', fontSize: '14px', marginBottom: '6px' }}>🤝 Atención</p>
                            <p style={{ color: '#64748b', fontSize: '13px', lineHeight: '1.6' }}>Un equipo humano resolviendo tus dudas.</p>
                        </div>
                    </div>
                </div>

                {/* Contacto */}
                <div style={{ background: '#0f172a', borderRadius: '16px', padding: '40px', textAlign: 'center' }}>
                    <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '22px', fontWeight: '700', color: 'white', marginBottom: '10px' }}>
                        ¿Tienes alguna pregunta?
                    </h2>
                    <p style={{ color: '#94a3b8', marginBottom: '24px', fontSize: '15px' }}>
                        Escríbenos directamente, estamos listos para ayudarte.
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
                        <a href="mailto:dldigital507@gmail.com" style={{ background: '#f97316', color: 'white', padding: '12px 22px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: '600' }}>
                            dldigital507@gmail.com
                        </a>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default SobreNosotros;