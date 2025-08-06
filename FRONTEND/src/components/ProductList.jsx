import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts, deleteProduct } from "../api/products";
import DeleteConfirmModal from "./DeleteConfirmModal.jsx";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [deleteProductData, setDeleteProductData] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;
  const navigate = useNavigate();

  const loadProducts = async () => {
    const response = await getProducts();
    setProducts(response.data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Filtra productos por nombre
  const filteredProducts = products.filter((product) =>
    product.nombre.toLowerCase().includes(search.toLowerCase())
  );

  // Paginación
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleDelete = async () => {
    if (deleteProductData) {
      await deleteProduct(deleteProductData.id);
      setDeleteProductData(null);
      loadProducts();
    }
  };

  return (
    <div className="mt-8">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold text-sky-900">
          Productos Disponibles
        </h1>
        <input
          type="text"
          placeholder="Buscar producto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-4 py-2 w-64"
        />
      </div>
      <div className="flex justify-end mb-6">
        <button
          className="px-6 py-2 rounded-lg bg-sky-700 text-white font-semibold hover:bg-sky-800 transition"
          onClick={() => navigate("/crear")}
        >
          Crear Producto
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
        {paginatedProducts.map((product) => (
          <div
            key={product.id}
            className="border p-4 rounded-lg shadow hover:shadow-lg transition flex flex-col h-full"
          >
            <img
              src={`http://localhost:8000${product.image_url}`}
              alt={product.nombre}
              className="w-full h-32 rounded-lg object-cover mb-2"
            />
            <p className="font-semibold">{product.nombre}</p>
            <p className="text-green-700 font-bold">${product.precio}</p>
            <p className="text-gray-600 text-sm">{product.descripcion}</p>
            <div className="mt-auto pt-4 flex gap-2">
              <button
                className="px-4 py-1 rounded bg-green-400 text-white font-semibold hover:bg-yellow-500 transition"
                onClick={() => navigate(`/editar/${product.id}`)}
              >
                Editar
              </button>
              <button
                className="px-4 py-1 rounded bg-red-500 text-white font-semibold hover:bg-red-700 transition"
                onClick={() => setDeleteProductData(product)}
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
      {/* Paginación */}
      <div className="flex justify-center items-center mt-8 gap-2">
        <button
          className="px-3 py-1 rounded bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Anterior
        </button>
        {[...Array(totalPages)].map((_, idx) => (
          <button
            key={idx + 1}
            className={`px-3 py-1 rounded font-semibold transition ${
              currentPage === idx + 1
                ? "bg-sky-700 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
            onClick={() => setCurrentPage(idx + 1)}
          >
            {idx + 1}
          </button>
        ))}
        <button
          className="px-3 py-1 rounded bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Siguiente
        </button>
      </div>
      {deleteProductData && (
        <DeleteConfirmModal
          product={deleteProductData}
          onConfirm={handleDelete}
          onCancel={() => setDeleteProductData(null)}
        />
      )}
    </div>
  );
}




