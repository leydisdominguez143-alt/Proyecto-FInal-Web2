const generarFacturaPDF = async (pedido) => {
    const { default: PDFDocument } = await import('pdfkit');
       const path = require('path');

    return new Promise((resolve, reject) => {
        const { ventaId, items, total, nombreCliente, fecha } = pedido;
        const doc = new PDFDocument({ margin: 50 });
        const buffers = [];

        doc.on('data', buffers.push.bind(buffers));
        doc.on('end', () => resolve(Buffer.concat(buffers)));
        doc.on('error', reject);


        const logoPath = path.join(__dirname, '..', '..', 'imagen', 'logodl.png');

        try {
            doc.image(logoPath, 50, 45, { width: 50 });
            doc.fontSize(20).fillColor('#0f172a').text('D&L Digital', 110, 55);
            doc.fontSize(10).fillColor('#64748b').text('Tu tienda de tecnología online', 110, 78);
            doc.moveDown(2);
        } catch (err) {
            // Si el logo no se encuentra, sigue sin él para no romper la factura
            doc.fontSize(22).fillColor('#0f172a').text('D&L Digital', { align: 'left' });
            doc.fontSize(10).fillColor('#64748b').text('Tu tienda de tecnología online', { align: 'left' });
        }

        doc.fontSize(16).fillColor('#0f172a').text(`Factura #${ventaId}`, { align: 'left' });
        doc.fontSize(10).fillColor('#64748b').text(`Fecha: ${new Date(fecha || Date.now()).toLocaleDateString('es-ES')}`);
        doc.text(`Cliente: ${nombreCliente || 'Cliente'}`);
        doc.moveDown(1.5);

        const startX = 50;
        let y = doc.y;
        doc.fontSize(10).fillColor('#ffffff');
        doc.rect(startX, y, 500, 22).fill('#0f172a');
        doc.fillColor('#ffffff');
        doc.text('Producto', startX + 10, y + 6);
        doc.text('Cant.', startX + 280, y + 6);
        doc.text('Precio', startX + 350, y + 6);
        doc.text('Subtotal', startX + 430, y + 6);

        y += 22;

        doc.fillColor('#334155');
        items.forEach((item, i) => {
            const subtotal = (item.precio * item.cantidad).toFixed(2);
            const bgColor = i % 2 === 0 ? '#f8fafc' : '#ffffff';
            doc.rect(startX, y, 500, 22).fill(bgColor);
            doc.fillColor('#334155').fontSize(9);
            doc.text(item.nombre, startX + 10, y + 6, { width: 260 });
            doc.text(String(item.cantidad), startX + 280, y + 6);
            doc.text(`$${item.precio}`, startX + 350, y + 6);
            doc.text(`$${subtotal}`, startX + 430, y + 6);
            y += 22;
        });

        y += 15;
        doc.fontSize(13).fillColor('#0f172a').text(`Total: $${total.toFixed(2)}`, startX + 350, y, { align: 'left' });

        doc.moveDown(4);
        doc.fontSize(9).fillColor('#94a3b8').text(
            'Gracias por tu compra. Si tienes alguna pregunta, contáctanos.',
            startX, doc.y
        );

        doc.end();
    });
};

module.exports = { generarFacturaPDF };