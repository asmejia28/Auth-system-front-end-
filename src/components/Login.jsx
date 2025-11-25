import { useState } from "react";

export default function LoginUser() {
  // Estado para almacenar los valores del formulario (email y password)
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // Estado para manejar las alertas (tipo, mensaje y si se debe mostrar)
  const [alert, setAlert] = useState({
    type: "",
    message: "",
    show: false,
  });

  // Función para mostrar una alerta temporal
  const showAlert = (type, message) => {
    setAlert({ type, message, show: true });

    // Oculta la alerta automáticamente después de 3.5 segundos
    setTimeout(() => {
      setAlert({ type: "", message: "", show: false });
    }, 3500);
  };

  // Maneja los cambios en los campos del formulario actualizando el estado
  const handleChange = (e) => {
    setForm({
      ...form, // Mantiene el estado actual
      [e.target.name]: e.target.value, // Actualiza solo el campo que cambia
    });
  };

  // Maneja el envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault(); // Evita la recarga de la página

    try {
      // Realiza la solicitud al backend
      const response = await fetch("http://localhost:3001/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form), // Envía email y password al backend
      });

      const data = await response.json();

      // Si la respuesta es correcta 
      if (response.ok) {
        showAlert(
          "success",
          `Usuario logueado, el token generado es ${data.tokenJWT}`
        );
        console.log("Login correcto:", data);
      } else {
        // Si ocurre un error desde el backend
        showAlert(
          "error",
          `Error al hacer proceso de login, error: ${
            data.message || "Error desconocido"
          }`
        );
      }
    } catch (error) {
      // Si ocurre un error en la comunicación con el servidor
      showAlert("error", "Error en la solicitud: " + error.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md border border-gray-200">
      {/* Mostrar alerta si está activa */}
      {alert.show && (
        <div
          className={`p-3 mb-4 rounded-md text-white text-center transition-all ${
            alert.type === "success" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {alert.message}
        </div>
      )}

      <h2 className="text-2xl font-bold mb-6 text-center">Inicio de sesión</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Campo de email */}
        <div>
          <label className="block text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Campo de contraseña */}
        <div>
          <label className="block text-gray-700">Contraseña</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Botón de enviar */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors cursor-pointer"
        >
          Iniciar sesión
        </button>
      </form>
    </div>
  );
}
