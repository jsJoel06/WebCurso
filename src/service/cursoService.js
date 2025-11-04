import axios from 'axios';

const URL_API = 'http://localhost:8080/cursos';

//GET: OBTIENE TODO LOS CURSOS
const getCursos = async () => {
    try{
        const response = await axios.get(URL_API);
        return response.data;
    }catch(err){
        console.error('Error al obtener cursos: ', err);
    }
}

//POST: AGREGAR NUEVOS CURSOS
const postCursos = async (curso) => {
    try{
        const response = await axios.post(URL_API, curso);
        return response.data;
    }catch(err){
        console.error('Error al agregar cursos: ', err);
    }
}

//PUT: PARA EDITAR CURSO
const putCursos = async (id, curso) => {
    try{
       const response = await axios.put(`${URL_API}/${id}`, curso);
       return response.data;
    }catch(err){
        console.error('Error al actualizar curso: ', err);
    }
}

//DELETE: PARA ELIMINAR CURSO
const deleteCursos = async (id) => {
    try{
        const response = await axios.delete(`${URL_API}/${id}`);
        return response.data;
    }catch(err){
        console.error('Error al eliminar curso: ', err);
    }
}

export { getCursos, postCursos, putCursos, deleteCursos}