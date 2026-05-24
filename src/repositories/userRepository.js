const { v4: uuidv4 } = require('uuid');
const db = require('../config/database');
const User = require('../models/User');

/**
 * Repository Pattern: encapsula TODA la lógica de acceso a datos.
 * El resto de la app nunca escribe SQL directamente.
 * Principio D de SOLID: el servicio depende de esta abstracción, no de mysql2.
 */
class UserRepository {
  /**
   * Busca un usuario por su email.
   * @param {string} email
   * @returns {Promise<User|null>}
   */
  async findByEmail(email) {
    const rows = await db.query(
      'SELECT * FROM users WHERE email = ? AND is_active = 1 LIMIT 1',
      [email]
    );
    return rows.length ? new User(rows[0]) : null;
  }

  /**
   * Busca un usuario por su ID.
   * @param {string} id
   * @returns {Promise<User|null>}
   */
  async findById(id) {
    const rows = await db.query(
      'SELECT * FROM users WHERE id = ? AND is_active = 1 LIMIT 1',
      [id]
    );
    return rows.length ? new User(rows[0]) : null;
  }

  /**
   * Crea un nuevo usuario en la BD.
   * @param {{ name: string, email: string, hashedPassword: string }} data
   * @returns {Promise<User>}
   */
  async create({ name, email, hashedPassword }) {
    const id = uuidv4();
    await db.query(
      'INSERT INTO users (id, name, email, password) VALUES (?, ?, ?, ?)',
      [id, name, email, hashedPassword]
    );
    return this.findById(id);
  }

  /**
   * Verifica si un email ya está registrado.
   * @param {string} email
   * @returns {Promise<boolean>}
   */
  async emailExists(email) {
    const rows = await db.query(
      'SELECT id FROM users WHERE email = ? LIMIT 1',
      [email]
    );
    return rows.length > 0;
  }
}

module.exports = new UserRepository();
