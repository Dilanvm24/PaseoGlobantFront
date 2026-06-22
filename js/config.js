// ==================== CONFIGURACION CENTRALIZADA ====================

// URL BASE DEL BACKEND
const API_BASE_URL = "http://localhost:8080/paseoapi/v1";

// ENDPOINTS
export const API_ENDPOINTS = {
    usuarios: `${API_BASE_URL}/usuarios`,
    espacios: `${API_BASE_URL}/espacios`,
    reservas: `${API_BASE_URL}/reservas`
};

// EXPORTAR PARA USO EN OTROS ARCHIVOS
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { API_BASE_URL, API_ENDPOINTS };
}
