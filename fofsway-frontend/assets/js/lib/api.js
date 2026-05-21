const API_BASE_URL = 'http://localhost:8080';

function getUsuarioId() {
  let usuarioId = localStorage.getItem('fofsway_usuario_id');
  if (!usuarioId) {
    usuarioId = crypto.randomUUID();
    localStorage.setItem('fofsway_usuario_id', usuarioId);
  }
  return usuarioId;
}

const api = {
  async get(endpoint) {
    try {
      const response = await axios.get(`${API_BASE_URL}${endpoint}`, {
        headers: { 'x-usuario-id': getUsuarioId() }
      });
      return response.data;
    } catch (error) {
      if (error.response) return error.response.data;
      throw error;
    }
  },

  async post(endpoint, data) {
    try {
      const response = await axios.post(`${API_BASE_URL}${endpoint}`, data, {
        headers: {
          'Content-Type': 'application/json',
          'x-usuario-id': getUsuarioId()
        }
      });
      return response.data;
    } catch (error) {
      if (error.response) return error.response.data;
      throw error;
    }
  },

  async put(endpoint, data) {
    try {
      const response = await axios.put(`${API_BASE_URL}${endpoint}`, data, {
        headers: {
          'Content-Type': 'application/json',
          'x-usuario-id': getUsuarioId()
        }
      });
      return response.data;
    } catch (error) {
      if (error.response) return error.response.data;
      throw error;
    }
  },

  async delete(endpoint) {
    try {
      const response = await axios.delete(`${API_BASE_URL}${endpoint}`, {
        headers: { 'x-usuario-id': getUsuarioId() }
      });
      return response.data;
    } catch (error) {
      if (error.response) return error.response.data;
      throw error;
    }
  }
};
