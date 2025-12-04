import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Login from "./components/Login";
import Registro from "./components/Registro";
import Empleados from "./components/Empleados";
import "./components/Components.css";

function App() {
  const [auth, setAuth] = useState(null);

  const handleLoginSuccess = (username, password, roles) => {
    setAuth({ username, password, roles });
  };

  const handleLogout = () => {
    setAuth(null);
  };

  return (
    <Router>
      <Routes>
        {auth ? (
          <Route
            path="*"
            element={<Empleados {...auth} onLogout={handleLogout} />}
          />
        ) : (
          <>
            <Route path="/" element={<Login onLoginSuccess={handleLoginSuccess} />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        )}
      </Routes>
    </Router>
  );
}

export default App;
