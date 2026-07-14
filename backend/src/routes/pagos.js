const express = require('express');
const router = express.Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const generarFacturaPDF = require('../utils/generarFacturaPDF');
const enviarFacturaPorCorreo = require('../utils/enviarCorreo');


const pedidosPendientes = new Map();
let contadorPedidos = 1000;


router.post('/crear-sesion', async (req, res) => {
    try {
        const { items, cliente } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ mensaje: 'El carrito está vacío' });
        }
        if (!cliente?.nombre) {
            return res.status(400).json({ mensaje: 'El nombre del cliente es obligatorio' });
        }

        const numeroPedido = String(contadorPedidos++);
        const total = items.reduce((acc, i) => acc + i.precio * i.cantidad, 0);

        pedidosPendientes.set(numeroPedido, {
            numeroPedido,
            cliente,
            items,
            total,
            fecha: new Date().toISOString(),
        });

        const line_items = items.map((item) => ({
            price_data: {
                currency: 'usd',
                product_data: { name: item.nombre },
                unit_amount: Math.round(item.precio * 100), // Stripe usa centavos
            },
            quantity: item.cantidad,
        }));

        const session = await stripe.checkout.sessions.create({
            mode: 'payment',
            payment_method_types: ['card'],
            line_items,
            customer_email: cliente.correo || undefined,
            success_url: `${process.env.FRONTEND_URL}/pago-exitoso?pedido=${numeroPedido}`,
            cancel_url: `${process.env.FRONTEND_URL}/pago-cancelado`,
            metadata: { numeroPedido },
        });

        res.json({ url: session.url });
    } catch (err) {
        console.error('Error creando sesión de Stripe:', err);
        res.status(500).json({ mensaje: 'No se pudo iniciar el pago' });
    }
});

router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
    const sig = req.headers['stripe-signature'];
    let event;

    try {
        event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
    } catch (err) {
        console.error('Webhook inválido:', err.message);
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === 'checkout.session.completed') {
        const session = event.data.object;
        const numeroPedido = session.metadata.numeroPedido;
        const pedido = pedidosPendientes.get(numeroPedido);

        if (pedido) {
            try {
                const pdfBuffer = await generarFacturaPDF(pedido);
                await enviarFacturaPorCorreo(
                    pedido.cliente.correo,
                    pedido.cliente.nombre,
                    pdfBuffer,
                    numeroPedido
                );
                console.log(`Factura enviada para el pedido #${numeroPedido}`);
                pedidosPendientes.delete(numeroPedido);
            } catch (err) {
                console.error('Error generando/enviando la factura:', err);
            }
        } else {
            console.warn(`No se encontró el pedido #${numeroPedido} para facturar`);
        }
    }

    res.json({ received: true });
});

module.exports = router;