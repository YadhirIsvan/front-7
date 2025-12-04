import { useState } from "react";
import axios from "axios";
import "./Components.css";

export default function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    const auth = {
      headers: {
        Authorization: "Basic " + btoa(username + ":" + password),
      },
    };

    try {
      await axios.get("http://localhost:8080/empleados", auth);
      const res = await axios.get("http://localhost:8080/auth/me", auth);
      const roles = res.data.authorities.map((r) => r.authority);

      onLoginSuccess(username, password, roles);
      setMensaje("");
    } catch (error) {
      console.error("Error en login:", error);
      setMensaje("❌ Credenciales incorrectas o usuario no encontrado");
    }
  };

  return (
    <div className="login-container">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleLogin} className="login-form">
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
        <button type="submit" className="login-button">Ingresar</button>
      </form>

      {mensaje && <p className="login-error">{mensaje}</p>}

      <p className="login-register-text">
        ¿No tienes cuenta?{" "}
        <a href="/registro" className="login-link">
          Regístrate aquí
        </a>
      </p>
    </div>
  );
}
