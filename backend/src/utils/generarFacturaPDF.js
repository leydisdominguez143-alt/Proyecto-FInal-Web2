const PDFDocument = require('pdfkit');

/**
 * Genera un PDF de factura en memoria (Buffer), sin escribir a disco.
 * @param {Object} pedido 
 * @returns {Promise<Buffer>}
 */
function generarFacturaPDF(pedido) {
    return new Promise((resolve, reject) => {
        const doc = new PDFDocument({ margin: 50 });
        const chunks = [];

        doc.on('data', (chunk) => chunks.push(chunk));
        doc.on('end', () => resolve(Buffer.concat(chunks)));
        doc.on('error', reject);

        // Encabezado
        doc.fontSize(22).fillColor('#0f172a').text('D&L Digital', { align: 'left' });
        doc.fontSize(10).fillColor('#64748b').text('Tu tienda de tecnología online', { align: 'left' });
        doc.moveDown(1.5);

        doc.fontSize(16).fillColor('#0f172a').text('Factura', { align: 'right' });
        doc.fontSize(10).fillColor('#64748b').text(`No. de pedido: ${pedido.numeroPedido}`, { align: 'right' });
        doc.text(`Fecha: ${new Date(pedido.fecha).toLocaleDateString('es-ES')}`, { align: 'right' });
        doc.moveDown(1.5);

        // Datos del cliente
        doc.fontSize(12).fillColor('#0f172a').text('Datos del cliente', { underline: true });
        doc.fontSize(10).fillColor('#334155');
        doc.text(`Nombre: ${pedido.cliente.nombre}`);
        if (pedido.cliente.correo) doc.text(`Correo: ${pedido.cliente.correo}`);
        if (pedido.cliente.telefono) doc.text(`Teléfono: ${pedido.cliente.telefono}`);
        doc.moveDown(1.5);

        // Tabla de productos (encabezado)
        const tableTop = doc.y;
        const col = { nombre: 50, cantidad: 320, precio: 400, subtotal: 470 };

        doc.fontSize(10).fillColor('#ffffff');
        doc.rect(50, tableTop, 500, 22).fill('#0f172a');
        doc.fillColor('#ffffff');
        doc.text('Producto', col.nombre + 5, tableTop + 6);
        doc.text('Cant.', col.cantidad, tableTop + 6);
        doc.text('Precio', col.precio, tableTop + 6);
        doc.text('Subtotal', col.subtotal, tableTop + 6);

        // Filas de productos
        let y = tableTop + 22;
        doc.fillColor('#334155');
        pedido.items.forEach((item, i) => {
            const subtotal = (item.precio * item.cantidad).toFixed(2);
            const rowHeight = 22;
            if (i % 2 === 0) {
                doc.rect(50, y, 500, rowHeight).fill('#f8fafc');
                doc.fillColor('#334155');
            }
            doc.text(item.nombre, col.nombre + 5, y + 6, { width: 260 });
            doc.text(String(item.cantidad), col.cantidad, y + 6);
            doc.text(`$${item.precio.toFixed(2)}`, col.precio, y + 6);
            doc.text(`$${subtotal}`, col.subtotal, y + 6);
            y += rowHeight;
        });

        // Total
        y += 15;
        doc.fontSize(13).fillColor('#0f172a');
        doc.text(`Total: $${pedido.total.toFixed(2)}`, col.precio - 20, y, { align: 'right', width: 200 });

        doc.moveDown(3);
        doc.fontSize(9).fillColor('#94a3b8').text(
            'Gracias por tu compra en D&L Digital. Ante cualquier duda, contáctanos respondiendo a este correo.',
            50, doc.y, { width: 500, align: 'center' }
        );

        doc.end();
    });
}

module.exports = generarFacturaPDF;