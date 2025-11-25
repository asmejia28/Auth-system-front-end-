import { useEffect, useState } from "react";
import RegisterUser from "./components/Register";
import LoginUser from "./components/Login";

export const App = () => {
  // Estado para mostrar o no el loader
  const [loading, setLoading] = useState(true);

  // Estado para controlar qué vista se muestra: "register" o "login"
  const [view, setView] = useState("register");

  // Simulación de carga inicial de la app
  useEffect(() => {
    setTimeout(() => {
      setLoading(false); // Después de 2 segundos se oculta el loader
    }, 2000);
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      {/* Contenedor principal con ancho máximo */}
      <div className="w-full max-w-md">

        {loading ? (
          // Vista mientras está cargando
          <div className="flex flex-col items-center justify-center space-y-4">
            {/* Icono animado de carga */}
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="text-gray-600 text-lg font-medium">
              Cargando información...
            </p>
          </div>
        ) : (
          <>
            {/* Botones para seleccionar la vista Login o Register */}
            <div className="mb-6 flex justify-center space-x-4">
              <button
                onClick={() => setView("login")} // Cambia la vista a "login"
                className={`px-4 py-2 rounded-md font-semibold ${
                  view === "login"
                    ? "bg-blue-500 text-white" // Estilo cuando está activo
                    : "bg-gray-200 text-gray-700" // Estilo cuando está inactivo
                }`}
              >
                Iniciar Sesión
              </button>

              <button
                onClick={() => setView("register")} // Cambia la vista a "register"
                className={`px-4 py-2 rounded-md font-semibold ${
                  view === "register"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                Registrarse
              </button>
            </div>

            {/* Renderizado condicional según el estado "view" */}
            {view === "login" && <LoginUser />}
            {view === "register" && <RegisterUser />}
          </>
        )}

      </div>
    </div>
  );
};
