/**
 * Respuestas estandarizadas para toda la API.
 * Principio S de SOLID: única responsabilidad → formatear respuestas HTTP.
 */
class ApiResponse {
  static success(res, data = null, message = 'OK', statusCode = 200) {
    return res.status(statusCode).json({
      success: true,
      message,
      data,
    });
  }

  static created(res, data = null, message = 'Recurso creado') {
    return ApiResponse.success(res, data, message, 201);
  }

  static error(res, message = 'Error interno', statusCode = 500, errors = null) {
    const body = { success: false, message };
    if (errors) body.errors = errors;
    return res.status(statusCode).json(body);
  }

  static badRequest(res, message = 'Solicitud inválida', errors = null) {
    return ApiResponse.error(res, message, 400, errors);
  }

  static unauthorized(res, message = 'No autorizado') {
    return ApiResponse.error(res, message, 401);
  }

  static forbidden(res, message = 'Acceso denegado') {
    return ApiResponse.error(res, message, 403);
  }

  static notFound(res, message = 'Recurso no encontrado') {
    return ApiResponse.error(res, message, 404);
  }

  static conflict(res, message = 'Conflicto con el recurso') {
    return ApiResponse.error(res, message, 409);
  }
}

module.exports = ApiResponse;
