const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const enviarFactura = async (destinatario, pedido) => {
    const { ventaId, items, total, nombreCliente } = pedido;

    const filasProductos = items.map(item => `
        <tr>
            <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${item.nombre}</td>
            <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; text-align: center;">${item.cantidad}</td>
            <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; text-align: right;">$${item.precio}</td>
            <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; text-align: right;">$${(item.precio * item.cantidad).toFixed(2)}</td>
        </tr>
    `).join('');

    const html = `
        <div style="background: #0f172a; padding: 30px; text-align: center;">
            <img src="cid:logo" alt="D&L Digital" style="width: 60px; height: 60px; margin-bottom: 10px;" />
            <h1 style="color: white; margin: 0;">D&L Digital</h1>
            <p style="color: #94a3b8; margin: 5px 0 0 0;">Factura de compra #${ventaId}</p>
        </div>
            <div style="padding: 30px;">
                <p>Hola ${nombreCliente || 'cliente'},</p>
                <p>Gracias por tu compra. Aquí está el detalle de tu pedido:</p>
                <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                    <thead>
                        <tr style="background: #f8fafc;">
                            <th style="padding: 10px; text-align: left;">Producto</th>
                            <th style="padding: 10px; text-align: center;">Cant.</th>
                            <th style="padding: 10px; text-align: right;">Precio</th>
                            <th style="padding: 10px; text-align: right;">Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${filasProductos}
                    </tbody>
                </table>
                <p style="text-align: right; font-size: 20px; font-weight: bold; margin-top: 20px;">
                    Total: $${total.toFixed(2)}
                </p>
                <p style="color: #64748b; font-size: 13px; margin-top: 30px;">
                    Si tienes alguna pregunta sobre tu pedido, contáctanos respondiendo este correo.
                </p>
            </div>
        </div>
    `;

    const { generarFacturaPDF } = await import('./facturaPDF.js');
    const pdfBuffer = await generarFacturaPDF(pedido);

    await transporter.sendMail({
        from: `"D&L Digital" <${process.env.EMAIL_USER}>`,
        to: destinatario,
        subject: `Factura de tu compra #${ventaId} - D&L Digital`,
        html,
        attachments: [
    {
        filename: `factura-${ventaId}.pdf`,
        content: pdfBuffer
    },
    {
        filename: 'logodl.png',
        content: require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'imagen', 'logodl.png')),
        cid: 'logo',
        contentType: 'image/png'
    }
]
    });
};

module.exports = { enviarFactura };