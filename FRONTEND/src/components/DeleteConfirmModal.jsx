import { useEffect, useState } from "react";

export default function DeleteConfirmModal({ product, onConfirm, onCancel }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Activa la animación al montar el modal
    setShow(true);
    return () => setShow(false);
  }, [product]);

  if (!product) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Fondo desenfocado */}
      <div className="absolute inset-0 backdrop-blur-md transition-opacity duration-300"></div>
      {/* Modal animado */}
      <div
        className={`bg-white rounded-lg shadow-lg p-8 max-w-sm w-full relative z-10 transform transition-all duration-300 ${
          show ? "scale-100 opacity-100" : "scale-90 opacity-0"
        }`}
      >
        <div className="flex flex-col items-center">
          <img
            src={`http://localhost:8000${product.image_url}`}
            alt={product.nombre}
            className="w-24 h-24 rounded-lg object-cover mb-4"
          />
          <h3 className="text-xl font-bold mb-2 text-sky-900">
            {product.nombre}
          </h3>
          <p className="text-gray-700 mb-6 text-center">
            ¿Seguro que deseas eliminar este producto?
          </p>
          <div className="flex gap-4">
            <button
              className="px-6 py-2 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition"
              onClick={onConfirm}
            >
              Aceptar
            </button>
            <button
              className="px-6 py-2 rounded-lg bg-gray-300 text-gray-800 font-semibold hover:bg-gray-400 transition"
              onClick={onCancel}
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}





