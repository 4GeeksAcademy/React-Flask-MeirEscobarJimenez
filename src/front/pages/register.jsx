import { useState } from "react";
import { register } from "../../services/fetch.js"; // Mantener la función de registro
import { useNavigate, Link } from "react-router-dom"; // Incluir Link para el enlace de login

// Cambiado el nombre del componente de 'Register' a 'RegistroBasico'
export const Register = () => {
    // Nombres de estado más simples
    const [correo, setCorreo] = useState("");
    const [clave, setClave] = useState("");
    const [mensajeError, setMensajeError] = useState("");
    const [mensajeExito, setMensajeExito] = useState("");

    const navegar = useNavigate();
    const claveRegex = /^(?=.*[A-Z])(?=.*[!@@#$%^&*])(?=.{8,})/;

    const manejarEnvio = async (e) => {
        e.preventDefault();
        setMensajeError("");
        setMensajeExito("");

        if (!claveRegex.test(clave)) {
            setMensajeError("⚠️ La contraseña debe tener al menos 8 caracteres, incluir una mayúscula y un símbolo especial (!@#$%^&*). ⚠️");
            return;
        }

        try {
            const data = await register(correo, clave);
            setMensajeExito("Registro completado exitosamente ✅. Redirigiendo...");

            setTimeout(() => {
                navegar("/");
            }, 2000);

        } catch (err) {
            setMensajeError("Error al intentar registrar el usuario ❌");
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-4">
                    <div className="card shadow-sm">
                        <div className="card-body">

                            <h3 className="card-title text-center mb-4">Registro de Usuario</h3>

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
                                    <label htmlFor="inputCorreo" className="form-label">Correo Electrónico</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        id="inputCorreo"
                                        placeholder="correo@ejemplo.com"
                                        value={correo}
                                        onChange={(e) => setCorreo(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="inputClave" className="form-label">Contraseña</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        id="inputClave"
                                        placeholder="**********"
                                        value={clave}
                                        onChange={(e) => setClave(e.target.value)}
                                        required
                                    />
                                    <div className="form-text text-muted">Mín. 8 caracteres, 1 mayúscula, 1 símbolo.</div>
                                </div>

                                <button className="btn btn-success w-100 mt-3" type="submit">
                                    Crear Cuenta
                                </button>
                            </form>

                            <hr className="my-4" />

                            <p className="text-center text-muted">
                                ¿Ya tienes una cuenta? <Link to="/">Inicia Sesión</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};