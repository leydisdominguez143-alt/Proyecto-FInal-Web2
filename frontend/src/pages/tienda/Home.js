import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const slides = [
    {
        imagen: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=1400&q=80',
        titulo: 'Laptops de última generación',
        subtitulo: 'Potencia y portabilidad para tu día a día',
        cta: 'Ver laptops',
        link: '/catalogo?categoria=Laptops'
    },
    {
        imagen: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1400&q=80',
        titulo: 'Los mejores smartphones',
        subtitulo: 'Conectividad y rendimiento en tus manos',
        cta: 'Ver celulares',
        link: '/catalogo?categoria=Celulares'
    },
    {
        imagen: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=1400&q=80',
        titulo: 'Accesorios para tu equipo',
        subtitulo: 'Todo lo que necesitas en un solo lugar',
        cta: 'Ver accesorios',
        link: '/catalogo?categoria=Accesorios'
    }
];

const Home = () => {
    const [actual, setActual] = useState(0);

    useEffect(() => {
        const intervalo = setInterval(() => {
            setActual(prev => (prev + 1) % slides.length);
        }, 4000);
        return () => clearInterval(intervalo);
    }, []);

    const slide = slides[actual];

    return (
        <div className="bg-tienda-fondo">
            <div className="relative w-full h-screen overflow-hidden">
                {slides.map((s, i) => (
                    <div
                        key={i}
                        className={`absolute inset-0 transition-opacity duration-700 ${i === actual ? 'opacity-100' : 'opacity-0'}`}
                    >
                        <img
                            src={s.imagen}
                            alt={s.titulo}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-tienda-azul-oscuro/60" />
                    </div>
                ))}

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                    <h1 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
                        {slide.titulo}
                    </h1>
                    <p className="mt-4 text-lg text-gray-200 max-w-xl">
                        {slide.subtitulo}
                    </p>
                    <Link to={slide.link}>
                        <button className="mt-8 bg-tienda-acento hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors">
                            {slide.cta}
                        </button>
                    </Link>
                </div>

                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setActual(i)}
                            className={`w-2.5 h-2.5 rounded-full transition-colors ${
                                i === actual ? 'bg-tienda-acento' : 'bg-white/50 hover:bg-white'
                            }`}
                        />
                    ))}
                </div>

                <button
                    onClick={() => setActual(prev => (prev - 1 + slides.length) % slides.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors text-2xl"
                >
                    ‹
                </button>
                <button
                    onClick={() => setActual(prev => (prev + 1) % slides.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors text-2xl"
                >
                    ›
                </button>
            </div>
        </div>
    );
};

export default Home;