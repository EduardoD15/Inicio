/**
 * Modelo de usuario — representa la entidad en el dominio.
 * No contiene lógica de BD (eso va en el Repository).
 */
class User {
  constructor({ id, name, email, password, is_active, created_at, updated_at }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.isActive = Boolean(is_active);
    this.createdAt = created_at;
    this.updatedAt = updated_at;
  }

  /** Devuelve el objeto sin la contraseña, para enviar al cliente */
  toPublic() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      isActive: this.isActive,
      createdAt: this.createdAt,
    };
  }
}

module.exports = User;
