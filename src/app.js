require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const db = require('./config/database');
const authRoutes = require('./routes/authRoutes');
const { errorHandler, notFound } = require('./middleware/errorHandler');
const logger = require('./utils/logger');

const app = express();

// ── Seguridad ──────────────────────────────────────────────────────────────────
app.use(helmet());                          // Headers de seguridad HTTP
app.disable('x-powered-by');               // Ocultar que usamos Express

// Rate limiting global
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,              // 15 minutos
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Demasiadas solicitudes, intenta más tarde' },
}));

// Rate limiting más estricto para auth
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, message: 'Demasiados intentos de autenticación' },
});

// ── Parsing ────────────────────────────────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));  // Limitar tamaño del body
app.use(express.urlencoded({ extended: false }));

// ── Rutas ──────────────────────────────────────────────────────────────────────
app.get('/health', async (req, res) => {
  try {
    await db.testConnection();
    res.json({ success: true, status: 'OK', db: 'connected' });
  } catch {
    res.status(503).json({ success: false, status: 'ERROR', db: 'disconnected' });
  }
});

app.use('/api/auth', authLimiter, authRoutes);

// ── Manejo de errores (siempre al final) ───────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

// ── Arrancar servidor ──────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
  logger.info(`🚀 Servidor corriendo en puerto ${PORT}`);
  logger.info(`📋 Ambiente: ${process.env.NODE_ENV}`);
  try {
    await db.testConnection();
    logger.info('✅ Conexión a MySQL exitosa');
  } catch (err) {
    logger.error('❌ No se pudo conectar a MySQL:', err.message);
    logger.warn('   Ejecuta: docker-compose up -d');
  }
});

module.exports = app;
