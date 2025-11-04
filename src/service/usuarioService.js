import axios from 'axios';

const API_URL = 'http://localhost:8080/usuarios';

const getUsuario = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (err) {
    console.error('Error al obtener usuarios: ', err);
  }
};

const postUsuario = async (usuario) => {
  try {
    const response = await axios.post(API_URL, usuario); // <--- se pasa el usuario
    return response.data;
  } catch (err) {
    console.error('Error al crear usuarios:', err);
    throw err; // lanzar para capturar en el Form
  }
};

const putUsuario = async (id, usuario) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, usuario);
    return response.data;
  } catch (err) {
    console.error('Error al actualizar usuarios: ', err);
  }
};

const deleteUsuario = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/delete/${id}`);
    return response.data;
  } catch (err) {
    console.error("Error al eliminar usuario:", err);
    throw err;
  }
};

export { getUsuario, postUsuario, putUsuario, deleteUsuario };
