
import axios from 'axios';

const URL_API = 'http://localhost:8080/register';

const getLogin = async (email, password) => {
  try {
    const response = await axios.post(`${URL_API}/login`, {
      email,
      password
      
    });
    return response.data;
  } catch (err) {
    console.error('Error en el login:', err);
  }
};

const getRegister = async (nombre, email, password) => {
  try {
    const response = await axios.post(`${URL_API}/create`, {
      nombre,
      email,
      password
    });
    return response.data;
  } catch (err) {
    console.error('Error en el registro:', err);
  }
};

export { getLogin, getRegister };
