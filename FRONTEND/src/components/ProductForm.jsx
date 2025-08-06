import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function ProductForm() {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [imagen, setImagen] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  // Cargar datos si estamos editando
  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:8000/api/producto/${id}/`).then((res) => {
        setNombre(res.data.nombre);
        setDescripcion(res.data.descripcion);
        setPrecio(res.data.precio);
        // No se carga imagen aquí, solo si el usuario selecciona una nueva
      });
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("nombre", nombre);
    formData.append("descripcion", descripcion);
    formData.append("precio", precio);
    if (imagen) formData.append("imagen", imagen);

    if (id) {
      // Editar producto (PUT)
      await axios.put(`http://localhost:8000/api/producto/${id}/`, formData);
    } else {
      // Crear producto (POST)
      await axios.post("http://localhost:8000/api/producto/", formData);
    }
    navigate("/");
  };

  const handleCancel = () => {
    navigate("/");
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6 text-sky-900">
        {id ? "Editar Producto" : "Crear Producto"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 font-semibold mb-1">
            Nombre
          </label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 font-semibold mb-1">
            Descripción
          </label>
          <textarea
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
            rows={3}
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 font-semibold mb-1">
            Precio
          </label>
          <input
            type="number"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
            min="0"
            step="0.01"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 font-semibold mb-1">
            Imagen
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImagen(e.target.files[0])}
            className="w-full"
          />
        </div>
        <div className="flex justify-end gap-4 mt-6">
          <button
            type="button"
            onClick={handleCancel}
            className="px-6 py-2 rounded-lg bg-gray-300 text-gray-800 font-semibold hover:bg-gray-400 transition"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-6 py-2 rounded-lg bg-sky-700 text-white font-semibold hover:bg-sky-800 transition"
          >
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
}

