import { useEffect, useState } from "react";
import axios from "axios";
import "./Components.css";

export default function Empleados({ username, password, roles, onLogout }) {
  const [empleados, setEmpleados] = useState([]);
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevoTelefono, setNuevoTelefono] = useState("");
  const [nuevaDireccion, setNuevaDireccion] = useState("");
  const [editId, setEditId] = useState(null);

  const authHeader = {
    headers: {
      Authorization: "Basic " + btoa(username + ":" + password),
    },
  };

  const esAdmin = roles.includes("ADMIN");

  const cargarEmpleados = () => {
    axios
      .get("http://localhost:8080/empleados", authHeader)
      .then((res) => setEmpleados(res.data))
      .catch((err) => console.error("Error al cargar empleados:", err));
  };

  useEffect(() => {
    cargarEmpleados();
  }, []);

  const limpiarCampos = () => {
    setNuevoNombre("");
    setNuevoTelefono("");
    setNuevaDireccion("");
    setEditId(null);
  };

  const agregarEmpleado = () => {
    if (!nuevoNombre.trim() || !nuevoTelefono.trim() || !nuevaDireccion.trim()) {
      alert("Completa todos los campos");
      return;
    }

    axios
      .post(
        "http://localhost:8080/empleados",
        { nombre: nuevoNombre, telefono: nuevoTelefono, direccion: nuevaDireccion },
        authHeader
      )
      .then(() => {
        cargarEmpleados();
        limpiarCampos();
      })
      .catch((err) => console.error("Error al agregar empleado:", err));
  };

  const actualizarEmpleado = () => {
    if (!editId) return;

    axios
      .put(
        `http://localhost:8080/empleados/${editId}`,
        { nombre: nuevoNombre, telefono: nuevoTelefono, direccion: nuevaDireccion },
        authHeader
      )
      .then(() => {
        cargarEmpleados();
        limpiarCampos();
      })
      .catch((err) => console.error("Error al actualizar empleado:", err));
  };

  const eliminarEmpleado = (clave) => {
    if (!window.confirm("¿Seguro que deseas eliminar este empleado?")) return;

    axios
      .delete(`http://localhost:8080/empleados/${clave}`, authHeader)
      .then(() => cargarEmpleados())
      .catch((err) => console.error("Error al eliminar empleado:", err));
  };

  return (
    <div className="empleados-container">
      <button className="logout-btn" onClick={onLogout}>Cerrar sesión</button>
      <h2>Gestión de Empleados</h2>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Clave</th>
              <th>Nombre</th>
              <th>Teléfono</th>
              <th>Dirección</th>
              {esAdmin && <th>Acciones</th>}
            </tr>
          </thead>
          <tbody>
            {empleados.map((emp) => (
              <tr key={emp.clave}>
                <td>{emp.clave}</td>
                <td>{emp.nombre}</td>
                <td>{emp.telefono}</td>
                <td>{emp.direccion}</td>
                {esAdmin && (
                  <td>
                    <button
                      onClick={() => {
                        setEditId(emp.clave);
                        setNuevoNombre(emp.nombre);
                        setNuevoTelefono(emp.telefono);
                        setNuevaDireccion(emp.direccion);
                      }}
                    >
                      Editar
                    </button>
                    <button onClick={() => eliminarEmpleado(emp.clave)}>Eliminar</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {esAdmin && (
        <div className="form-container">
          <h3>{editId ? "Editar empleado" : "Agregar empleado"}</h3>
          <input
            placeholder="Nombre"
            value={nuevoNombre}
            onChange={(e) => setNuevoNombre(e.target.value)}
          />
          <input
            placeholder="Teléfono"
            value={nuevoTelefono}
            onChange={(e) => setNuevoTelefono(e.target.value)}
          />
          <input
            placeholder="Dirección"
            value={nuevaDireccion}
            onChange={(e) => setNuevaDireccion(e.target.value)}
          />
          <button onClick={editId ? actualizarEmpleado : agregarEmpleado}>
            {editId ? "Actualizar" : "Agregar"}
          </button>
          {editId && (
            <button className="cancel-btn" onClick={limpiarCampos}>
              Cancelar
            </button>
          )}
        </div>
      )}
    </div>
  );
}
