require('dotenv').config();
const db = require('./database');
const logger = require('../utils/logger');

const migrations = [
  {
    name: 'create_users_table',
    sql: `
      CREATE TABLE IF NOT EXISTS users (
        id          CHAR(36)      PRIMARY KEY,
        name        VARCHAR(100)  NOT NULL,
        email       VARCHAR(255)  NOT NULL UNIQUE,
        password    VARCHAR(255)  NOT NULL,
        is_active   TINYINT(1)    NOT NULL DEFAULT 1,
        created_at  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_email (email),
        INDEX idx_is_active (is_active)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `,
  },
  {
    name: 'create_refresh_tokens_table',
    sql: `
      CREATE TABLE IF NOT EXISTS refresh_tokens (
        id          CHAR(36)      PRIMARY KEY,
        user_id     CHAR(36)      NOT NULL,
        token       VARCHAR(512)  NOT NULL UNIQUE,
        expires_at  DATETIME      NOT NULL,
        created_at  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        INDEX idx_token (token),
        INDEX idx_user_id (user_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `,
  },
];

async function runMigrations() {
  logger.info('Ejecutando migraciones...');
  for (const migration of migrations) {
    await db.query(migration.sql);
    logger.info(`✓ Migración aplicada: ${migration.name}`);
  }
  logger.info('Migraciones completadas.');
  process.exit(0);
}

runMigrations().catch((err) => {
  logger.error('Error en migraciones:', err);
  process.exit(1);
});
