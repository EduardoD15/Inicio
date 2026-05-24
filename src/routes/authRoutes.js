const { Router } = require('express');
const authController = require('../controllers/authController');
const { registerRules, validate } = require('../validators/authValidators');

const router = Router();

/**
 * POST /api/auth/register
 * Registra un nuevo usuario.
 * Pipeline: validar → controller
 */
router.post('/register', registerRules, validate, (req, res) =>
  authController.register(req, res)
);

module.exports = router;
