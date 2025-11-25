import { useState } from "react";

export default function RegisterUser() {
  // Estado para almacenar los datos del formulario
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    documentNumber: "",
  });

  // Estado para controlar las alertas (tipo, mensaje y visibilidad)
  const [alert, setAlert] = useState({
    type: "",
    message: "",
    show: false,
  });

  // Función para mostrar una alerta durante 3.5 segundos
  const showAlert = (type, message) => {
    setAlert({ type, message, show: true });

    setTimeout(() => {
      setAlert({ type: "", message: "", show: false });
    }, 3500);
  };

  // Actualiza los valores del formulario cuando cambian los inputs
  const handleChange = (e) => {
    setForm({
      ...form, // Copia el estado previo
      [e.target.name]: e.target.value, // Actualiza el campo que cambia
    });
  };

  // Validación para verificar formato del correo
  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  // Manejo del envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault(); // Evita recargar la página

    // Validar email antes de enviar al backend
    if (!validateEmail(form.email)) {
      showAlert("error", "Ingresa un correo válido (ejemplo@correo.com)");
      return;
    }

    try {
      // Petición al backend para registrar el usuario
      const response = await fetch(
        "http://localhost:3001/api/v1/auth/register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form), // Se envía el formulario como JSON
        }
      );

      const data = await response.json();

      // Si el backend responde correctamente
      if (response.ok) {
        showAlert(
          "success",
          `Usuario registrado correctamente, el token generado es ${data.token}`
        );
        console.log("Registro exitoso:", data);
      } else {
        // Si el servidor devuelve error
        showAlert(
          "error",
          `Error al hacer proceso de registro de nuevo usuario, error: ${
            data.message || "Error desconocido"
          }`
        );
      }
    } catch (error) {
      // Si falla la conexión con el servidor o la petición
      showAlert(
        "error",
        "Error al hacer el proceso de registro de nuevo usuario: " +
          error.message
      );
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

      <h2 className="text-2xl font-bold mb-6 text-center">
        Registro de Usuario
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Campo de nombre de usuario */}
        <div>
          <label className="block text-gray-700">Nombre de Usuario</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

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

        {/* Campo de número de documento */}
        <div>
          <label className="block text-gray-700">Número de Documento</label>
          <input
            type="text"
            name="documentNumber"
            value={form.documentNumber}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Botón de submit */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors cursor-pointer"
        >
          Registrarme
        </button>
      </form>
    </div>
  );
}
