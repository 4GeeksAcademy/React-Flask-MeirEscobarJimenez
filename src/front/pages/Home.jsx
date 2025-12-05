import React, { useState } from "react";
import { login } from "../../services/fetch.js";
import { useNavigate, Link } from "react-router-dom";

export const Home = () => {
  const [nombreUsuario, setNombreUsuario] = useState("");
  const [claveAcceso, setClaveAcceso] = useState("");
  const [mensajeError, setMensajeError] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");

  const navegar = useNavigate();
  const manejarEnvio = async (e) => {
    e.preventDefault();
    try {
      const data = await login(nombreUsuario, claveAcceso);

      setMensajeError("");
      setMensajeExito("");

      if (!data.token) {
        throw new Error("Respuesta de login inválida");
      }

      localStorage.setItem("token", data.token);

      setMensajeExito("Inicio de sesión exitoso ✔");
      console.log("Usuario logueado:", data);

      setTimeout(() => {
        navegar("/area-privada");
      }, 1000);

    } catch (err) {
      setMensajeError("Credenciales incorrectas ❌");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">

              <h3 className="card-title text-center mb-4">Iniciar Sesión</h3>

              {mensajeError && (
                <div className="alert alert-danger" role="alert">
                  {mensajeError}
                </div>
              )}
              {mensajeExito && (
                <div className="alert alert-success" role="alert">
                  {mensajeExito}
                </div>
              )}

              <form onSubmit={manejarEnvio}>
                <div className="mb-3">
                  <label htmlFor="inputEmail" className="form-label">Correo Electrónico</label>
                  <input
                    type="email"
                    className="form-control"
                    id="inputEmail"
                    placeholder="correo@ejemplo.com"
                    value={nombreUsuario}
                    onChange={(e) => setNombreUsuario(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="inputPassword" className="form-label">Contraseña</label>
                  <input
                    type="password"
                    className="form-control"
                    id="inputPassword"
                    placeholder="**********"
                    value={claveAcceso}
                    onChange={(e) => setClaveAcceso(e.target.value)}
                    required
                  />
                </div>

                <button className="btn btn-primary w-100 mt-3" type="submit">
                  Entrar
                </button>
              </form>

              <hr className="my-4" />

              <p className="text-center text-muted">
                ¿No tienes una cuenta? <Link to="/register">Regístrate aquí</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};