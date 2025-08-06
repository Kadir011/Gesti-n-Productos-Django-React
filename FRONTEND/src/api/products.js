import axios from 'axios';

const apiURl = 'http://localhost:8000/api/producto/'; // URL de la API de Productos (Backend)

const productsAPI = axios.create({
    baseURL: apiURl,
});

export const getProducts = async () => productsAPI.get() // Obtener Productos del Backend
export const deleteProduct = async (id) => productsAPI.delete(`${id}/`); // Eliminar Producto por ID

