const logger = require('../utils/logger');
const ApiResponse = require('../utils/apiResponse');

/**
 * Middleware global de errores — último middleware de Express.
 * Captura cualquier error que no fue manejado en los controladores.
 */
const errorHandler = (err, req, res, next) => {
  logger.error(`[${req.method}] ${req.path} — ${err.message}`, err);

  // Errores conocidos con statusCode explícito
  if (err.statusCode) {
    return ApiResponse.error(res, err.message, err.statusCode);
  }

  // Error de JWT
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return ApiResponse.unauthorized(res, 'Token inválido o expirado');
  }

  // Error de MySQL (ej. duplicate entry)
  if (err.code === 'ER_DUP_ENTRY') {
    return ApiResponse.conflict(res, 'El recurso ya existe');
  }

  // Cualquier otro error
  return ApiResponse.error(res, 'Error interno del servidor');
};

/**
 * Middleware para rutas no encontradas (404)
 */
const notFound = (req, res) => {
  ApiResponse.notFound(res, `Ruta ${req.method} ${req.path} no encontrada`);
};

module.exports = { errorHandler, notFound };
