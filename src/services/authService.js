const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const userRepository = require('../repositories/userRepository');
const logger = require('../utils/logger');

/**
 * AuthService — contiene TODA la lógica de negocio de autenticación.
 * Principio S de SOLID: solo se ocupa de autenticación, nada de HTTP.
 * Principio O: se puede extender (ej. OAuth) sin modificar este servicio.
 */
class AuthService {
  /**
   * Registra un nuevo usuario.
   * @param {{ name: string, email: string, password: string }} dto
   * @returns {Promise<{ user: User, accessToken: string, refreshToken: string }>}
   */
  async register({ name, email, password }) {
    // 1. Verificar que el email no esté tomado
    const exists = await userRepository.emailExists(email);
    if (exists) {
      const error = new Error('El email ya está registrado');
      error.statusCode = 409;
      throw error;
    }

    // 2. Hashear la contraseña
    const rounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
    const hashedPassword = await bcrypt.hash(password, rounds);

    // 3. Crear usuario en BD
    const user = await userRepository.create({ name, email, hashedPassword });
    logger.info(`Usuario registrado: ${user.id}`);

    // 4. Generar tokens
    const { accessToken, refreshToken } = this._generateTokens(user);

    return { user, accessToken, refreshToken };
  }

  // ─── Helpers privados ────────────────────────────────────────────────────────

  _generateTokens(user) {
    const payload = { sub: user.id, email: user.email };

    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    });

    const refreshToken = jwt.sign(
      { sub: user.id, jti: uuidv4() },
      process.env.JWT_REFRESH_SECRET,
      { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d' }
    );

    return { accessToken, refreshToken };
  }
}

module.exports = new AuthService();
