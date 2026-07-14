const { poolPromise } = require('./src/config/db');
const fetch = require('node-fetch');

async function poblarInventarioCompleto() {
    try {
        console.log('🔄 Conectando a las APIs...');

        const [
            resFakeStore,
            resSmartphones,
            resLaptops,
            resTablets,
            resMobile,
            resAudifonos,
            resCamaras,
            resAccesorios
        ] = await Promise.all([
            fetch('https://fakestoreapi.com/products/category/electronics'),
            fetch('https://dummyjson.com/products/category/smartphones?limit=20'),
            fetch('https://dummyjson.com/products/category/laptops?limit=20'),
            fetch('https://dummyjson.com/products/category/tablets?limit=20'),
            fetch('https://dummyjson.com/products/category/mobile-accessories?limit=20'),
            fetch('https://dummyjson.com/products/category/headphones?limit=20'),
            fetch('https://dummyjson.com/products/category/cameras?limit=20'),
            fetch('https://dummyjson.com/products/category/computer-accessories?limit=20'),
        ]);

        const fakestoreData = await resFakeStore.json();
        const smartphones = await resSmartphones.json();
        const laptops = await resLaptops.json();
        const tablets = await resTablets.json();
        const mobile = await resMobile.json();
        const audifonos = await resAudifonos.json();
        const camaras = await resCamaras.json();
        const accesorios = await resAccesorios.json();

        const pool = await poolPromise;
        let totalInsertados = 0;

        const insertar = async (nombre, categoria, precio, imagenUrl, descripcion) => {
            const stockAleatorio = Math.floor(Math.random() * 40) + 10;
            await pool.request()
                .input('nombre', nombre)
                .input('categoria', categoria)
                .input('precio', precio)
                .input('stock', stockAleatorio)
                .input('imagen_url', imagenUrl)
                .input('descripcion', descripcion || null)
                .query(`
                    IF NOT EXISTS (SELECT 1 FROM productos WHERE nombre = @nombre)
                    BEGIN
                        INSERT INTO productos (nombre, categoria, precio, stock, imagen_url, descripcion)
                        VALUES (@nombre, @categoria, @precio, @stock, @imagen_url, @descripcion)
                    END
                `);
            totalInsertados++;
        };

        if (Array.isArray(fakestoreData)) {
            for (const p of fakestoreData) {
                await insertar(p.title, 'Accesorios', p.price, p.image, p.description);
            }
        }

        const categorias = [
            { data: smartphones, nombre: 'Celulares' },
            { data: laptops, nombre: 'Laptops' },
            { data: tablets, nombre: 'Tablets' },
            { data: mobile, nombre: 'Accesorios' },
            { data: audifonos, nombre: 'Audífonos' },
            { data: camaras, nombre: 'Cámaras' },
            { data: accesorios, nombre: 'Accesorios' },
        ];

        for (const { data, nombre } of categorias) {
            if (data && Array.isArray(data.products)) {
                for (const p of data.products) {
                    const imagen = p.thumbnail || (p.images && p.images[0]) || null;
                    const nombreProducto = p.brand ? `${p.brand} ${p.title}` : p.title;
                    await insertar(nombreProducto, nombre, p.price, imagen, p.description);
                }
            }
        }

        console.log(`\n🚀 ¡Éxito! Se insertaron ${totalInsertados} productos en total.`);
        process.exit(0);

    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

poblarInventarioCompleto();