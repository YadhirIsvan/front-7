import { useState } from "react";
import axios from "axios";
import "./Components.css";

export default function Registro() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rol, setRol] = useState("USER");
  const [mensaje, setMensaje] = useState("");

  const handleRegistro = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/usuarios", {
        username,
        password,
        rol: { id: rol === "ADMIN" ? 1 : 2 },
      });

      setMensaje("✅ Usuario registrado correctamente");
      setUsername("");
      setPassword("");
      setRol("USER");
    } catch (error) {
      console.error("Error al registrar usuario:", error);
      setMensaje("❌ Error al registrar usuario");
    }
  };

  return (
    <div className="login-container">
      <h2>Registro de Usuario</h2>
      <form onSubmit={handleRegistro} className="login-form">
        <input
          type="text"
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          className="login-input"
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="login-input"
        />
        <select
          value={rol}
          onChange={(e) => setRol(e.target.value)}
          className="login-input"
        >
          <option value="USER">Usuario</option>
          <option value="ADMIN">Administrador</option>
        </select>

        <button type="submit" className="login-button">
          Registrarse
        </button>
      </form>

      {mensaje && <p className="login-error">{mensaje}</p>}

      <p className="login-register-text">
        ¿Ya tienes cuenta?{" "}
        <a href="/" className="login-link">
          Inicia sesión aquí
        </a>
      </p>
    </div>
  );
}
