const authService = require('../services/authService');
const ApiResponse = require('../utils/apiResponse');
const logger = require('../utils/logger');

/**
 * AuthController — solo maneja HTTP: leer request, llamar servicio, enviar response.
 * No contiene lógica de negocio (eso vive en AuthService).
 * Principio S de SOLID.
 */
class AuthController {
  /**
   * POST /api/auth/register
   */
  async register(req, res) {
    try {
      const { name, email, password } = req.body;

      const { user, accessToken, refreshToken } = await authService.register({
        name,
        email,
        password,
      });

      return ApiResponse.created(res, {
        user: user.toPublic(),
        accessToken,
        refreshToken,
      }, 'Usuario registrado exitosamente');

    } catch (error) {
      logger.error(`Error en registro: ${error.message}`);

      if (error.statusCode === 409) {
        return ApiResponse.conflict(res, error.message);
      }

      return ApiResponse.error(res, 'Error al registrar usuario');
    }
  }
}

module.exports = new AuthController();
