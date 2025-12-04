console.log("🔥 Ejecutando archivo:", __filename);
const express = require("express");
const cors = require("cors");
const { MercadoPagoConfig } = require("mercadopago");
const { Preference } = require("mercadopago/dist/clients/preference");
require("dotenv").config();

const app = express();

// ============================================================================
// CONFIGURACIÓN CORS PROFESIONAL
// ============================================================================

const allowedOrigins = [
    'https://intergiftuy.com',
    'https://www.intergiftuy.com', 
    'http://intergiftuy.com',
    'http://www.intergiftuy.com',
    'http://localhost:3000',
    'http://127.0.0.1:5500'
];

const corsOptions = {
    origin: function (origin, callback) {
        if (!origin) {
            console.log('🌐 Request sin origin - Permitido');
            return callback(null, true);
        }
        
        if (allowedOrigins.indexOf(origin) !== -1) {
            console.log('✅ Origin permitido:', origin);
            callback(null, true);
        } else {
            console.log('❌ Origin BLOQUEADO por CORS:', origin);
            callback(new Error('Origen no permitido por CORS'));
        }
    },
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS', 'PUT', 'DELETE'],
    allowedHeaders: [
        'Content-Type', 
        'Authorization', 
        'Accept', 
        'X-Requested-With',
        'Origin',
        'X-API-Key'
    ],
    exposedHeaders: ['Content-Length', 'X-Request-Id'],
    maxAge: 86400,
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

app.use((req, res, next) => {
    console.log('📥 Request recibida:', {
        method: req.method,
        url: req.url,
        origin: req.headers.origin,
        'user-agent': req.headers['user-agent']
    });
    next();
});

app.use(express.json());

// ============================================================================
// CONFIGURACIÓN MERCADO PAGO
// ============================================================================

const client = new MercadoPagoConfig({
    accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN
});

const preference = new Preference(client);

// ============================================================================
// RUTAS BASE
// ============================================================================

app.get("/", (req, res) => {
    res.json({ 
        message: "🚀 Servidor MercadoPago funcionando",
        status: "OK",
        timestamp: new Date().toISOString(),
        cors: "Configurado correctamente",
        allowedOrigins: allowedOrigins
    });
});

app.get("/health", (req, res) => {
    res.json({ 
        status: "Servidor funcionando correctamente",
        environment: process.env.NODE_ENV || "production",
        cors: "Configuración CORS activa",
        timestamp: new Date().toISOString()
    });
});

// ============================================================================
// CREAR PREFERENCIA - CORREGIDO PARA MÚLTIPLES ITEMS
// ============================================================================

app.post("/create-preference", async (req, res) => {
    try {
        console.log("📥 Recibiendo solicitud de preferencia...");
        console.log("📍 Origen de la petición:", req.headers.origin);
        
        const { items, payer } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ 
                error: "Carrito vacío",
                details: "No se recibieron items en el carrito"
            });
        }

        console.log("🛒 Items recibidos del frontend:", JSON.stringify(items, null, 2));

        // =====================================================
        // FORMATEAR ITEMS PARA MERCADOPAGO - CORREGIDO
        // =====================================================

        const validItems = items.map((item, index) => {
            if (!item.platform || !item.denomination || !item.unit_price) {
                console.warn(`⚠️ Item ${index} incompleto:`, item);
                throw new Error(`Item ${index} incompleto: necesita platform, denomination y unit_price`);
            }

            const platform = item.platform.toUpperCase();
            const denomination = item.denomination;
            const priceUYU = Number(item.unit_price);

            // 🔥 CORRECCIÓN: Título más descriptivo y único para cada item
            const cleanTitle = `${platform} - USD ${denomination} Gift Card`;

            // 🔥 CORRECCIÓN: ID único para cada item con timestamp e índice
            const uniqueId = `${item.platform}_${denomination}_${Date.now()}_${index}`;

            const formattedItem = {
                id: uniqueId,
                title: cleanTitle,
                description: `Gift Card ${platform} - Valor: USD ${denomination}`,
                quantity: Number(item.quantity) || 1,
                unit_price: priceUYU,
                currency_id: "UYU",
                category_id: "gift_cards",
                picture_url: item.image || "https://intergiftuy.com/img/logo.png"
            };

            console.log(`📦 Item ${index} procesado:`, {
                id: formattedItem.id,
                title: formattedItem.title,
                price: formattedItem.unit_price,
                quantity: formattedItem.quantity
            });
            return formattedItem;
        });

        console.log("✅ Items procesados correctamente");

        // 🔥 CORRECCIÓN: Calcular el total correctamente
        const totalAmount = validItems.reduce((sum, item) => sum + (item.unit_price * item.quantity), 0);

        const body = {
            items: validItems,

            // 🔥 CORRECCIÓN CRÍTICA: Forzar el detalle de items en MercadoPago
            additional_info: JSON.stringify({
                items: validItems.map(item => ({
                    id: item.id,
                    title: item.title,
                    description: item.description,
                    quantity: item.quantity,
                    unit_price: item.unit_price,
                    currency_id: "UYU"
                }))
            }),

            back_urls: {
                success: "https://intergiftuy.com/payment-success.html",
                failure: "https://intergiftuy.com/payment-failure.html", 
                pending: "https://intergiftuy.com/payment-pending.html"
            },

            auto_return: "approved",

            payer: {
                name: payer?.name || "",
                surname: payer?.surname || "",
                email: payer?.email || "comprador@intergift.com",
                phone: payer?.phone ? {
                    area_code: payer.phone.area_code || "598",
                    number: String(payer.phone.number).replace(/\D/g, '') || ""
                } : undefined,
                address: payer?.address ? {
                    street_name: payer.address.street_name || "",
                    street_number: payer.address.street_number || "",
                    zip_code: payer.address.zip_code || ""
                } : undefined
            },

            notification_url: "",

            // 🔥 CORRECCIÓN: Statement descriptor más corto (MercadoPago tiene límites)
            statement_descriptor: "INTERGIFT",

            // 🔥 CORRECCIÓN: External reference más descriptiva
            external_reference: `intergift_${Date.now()}_${validItems.length}items`,

            metadata: {
                store: "INTERGIFT",
                product_type: "gift_cards",
                platform: "web",
                items_count: validItems.length,
                total_items: validItems.reduce((sum, item) => sum + item.quantity, 0),
                products: validItems.map(i => ({
                    title: i.title,
                    price: i.unit_price,
                    quantity: i.quantity
                })),
                created_at: new Date().toISOString()
            },

            // 🔥 NUEVO: Configuración para mejorar la experiencia con múltiples items
            payment_methods: {
                excluded_payment_types: [
                    { id: "atm" }
                ],
                installments: 1,
                default_installments: 1
            },

            // 🔥 CORRECCIÓN CRÍTICA: Forzar que muestre el detalle de items
            binary_mode: false, // Permitir estados pendientes para mejor tracking
            
            // 🔥 NUEVO: Configuración específica para mostrar detalles
            expires: false,
            expiration_date_from: null,
            expiration_date_to: null
        };

        console.log("📤 Enviando a MercadoPago...");
        console.log("📋 Resumen de la preferencia:", {
            total_items: validItems.length,
            total_quantity: validItems.reduce((sum, item) => sum + item.quantity, 0),
            total_amount: totalAmount,
            items: validItems.map(item => `${item.quantity}x ${item.title}`)
        });

        console.log("🔧 Configuración enviada a MP:", {
            items_count: body.items.length,
            additional_info: body.additional_info ? "PRESENTE" : "AUSENTE",
            metadata: body.metadata
        });

        const result = await preference.create({ body });

        console.log("✅ Preferencia creada exitosamente:", result.id);
        console.log("🔗 Init Point:", result.init_point);
        console.log("🛒 Items en la respuesta MP:", result.items ? result.items.map(item => item.title) : "NO HAY ITEMS");
        console.log("📊 Detalles de la preferencia:", {
            id: result.id,
            items_count: result.items ? result.items.length : 0,
            total_amount: result.total_amount,
            init_point: result.init_point ? "PRESENTE" : "AUSENTE"
        });

        res.json({
            id: result.id,
            init_point: result.init_point,
            sandbox_init_point: result.sandbox_init_point,
            status: "success",
            message: "Preferencia creada correctamente",
            items_count: validItems.length,
            items_display: validItems.map(item => item.title),
            total_amount: totalAmount,
            mp_response_items: result.items ? result.items.map(item => item.title) : []
        });

    } catch (error) {
        console.error("❌ Error en create-preference:", error);

        if (error.response) {
            console.error("📋 Respuesta de error de MercadoPago:", JSON.stringify(error.response.data, null, 2));
            
            // 🔥 NUEVO: Debug detallado del error
            if (error.response.data && error.response.data.cause) {
                console.error("🔍 Causa del error:", error.response.data.cause);
            }
        }

        let statusCode = 500;
        let errorMessage = error.message;

        if (error.message.includes('Carrito vacío')) {
            statusCode = 400;
        } else if (error.message.includes('access_token')) {
            statusCode = 401;
            errorMessage = "Error de autenticación con MercadoPago";
        } else if (error.message.includes('items')) {
            statusCode = 400;
            errorMessage = "Error en los items del carrito";
        }

        res.status(statusCode).json({ 
            error: errorMessage,
            details: "Error al crear preferencia en MercadoPago",
            timestamp: new Date().toISOString(),
            stack: process.env.NODE_ENV === 'production' ? error.stack : undefined
        });
    }
});

// Preflight específico
app.options("/create-preference", (req, res) => {
    console.log('🔄 Preflight request para /create-preference');
    res.header('Access-Control-Allow-Origin', req.headers.origin || 'https://intergiftuy.com');
    res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, Accept, X-Requested-With');
    res.status(200).end();
});

// ============================================================================
// ERRORES GLOBALES
// ============================================================================

app.use((req, res) => {
    res.status(404).json({ 
        error: "Ruta no encontrada",
        path: req.path,
        method: req.method
    });
});

app.use((err, req, res, next) => {
    console.error("💥 Error global del servidor:", err);

    if (err.message.includes('CORS')) {
        return res.status(403).json({ 
            error: "Acceso denegado por política CORS",
            details: "El origen no está permitido",
            allowedOrigins: allowedOrigins
        });
    }
    
    res.status(500).json({ 
        error: "Error interno del servidor",
        details: process.env.NODE_ENV === 'production' ? err.message : 'Contacta al administrador'
    });
});

// ============================================================================
// INICIAR SERVIDOR
// ============================================================================

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Servidor MercadoPago corriendo en: http://62.72.11.241:${PORT}`);
    console.log(`📊 Health check: http://62.72.11.241:${PORT}/health`);
    console.log(`🌐 CORS habilitado para:`, allowedOrigins);
    console.log(`⏰ Iniciado a las: ${new Date().toISOString()}`);
});

// Manejo graceful de shutdown
process.on('SIGTERM', () => {
    console.log('🛑 Recibido SIGTERM, cerrando servidor...');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('🛑 Recibido SIGINT, cerrando servidor...');
    process.exit(0);
});