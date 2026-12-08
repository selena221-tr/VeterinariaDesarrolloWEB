import logoDog from '../assets/dog-hand.webp'
import { useState } from 'react'
import { Link, useParams } from "react-router";
import { restablecerPassword } from "../services/authService.js";


const Reset = () => {
    const { token } = useParams();
    const [password, setPassword] = useState("");
    const [confirmacion, setConfirmacion] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    const manejarEnvio = async (e) => {
        e.preventDefault();
        setMensaje("");
        setError("");

        if (password !== confirmacion) {
            setError("Las contraseñas no coinciden");
            return;
        }

        setCargando(true);
        try {
            const respuesta = await restablecerPassword(token, password);
            setMensaje(respuesta.mensaje);
        } catch (solicitudError) {
            setError(
                solicitudError.response?.data?.mensaje ||
                "No se pudo restablecer la contraseña. Intenta nuevamente."
            );
        } finally {
            setCargando(false);
        }
    };

    
    return (
        <div className="flex flex-col items-center justify-center h-screen">

            
            <h1 className="text-3xl font-semibold mb-2 text-center text-gray-500">
                Bienvenido nuevamente
            </h1>
            <small className="text-gray-400 block my-4 text-sm">
                Pro favor, ingrese los siguientes datos
            </small>
            <img
                className="object-cover h-80 w-80 rounded-full border-4 border-solid border-slate-600"
                src={logoDog}
                alt="image description"
            />

            <form className="w-80" onSubmit={manejarEnvio}>

                    <div className="mb-1">

                        {/* Campo nueva contraseña */}
                        <label className="mb-2 block text-sm font-semibold">Nueva contraseña</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="new-password"
                            minLength={8}
                            required
                            placeholder="Ingresa tu nueva contraseña"
                            className="block w-full rounded-md border border-gray-300 py-1 px-1.5 text-gray-500"
                        />
                        
                        
                        {/* Campo repetir contraseña */}
                        <label className="mb-2 block text-sm font-semibold">Confirmar contraseña</label>
                        <input
                            type="password"
                            value={confirmacion}
                            onChange={(e) => setConfirmacion(e.target.value)}
                            autoComplete="new-password"
                            minLength={8}
                            required
                            placeholder="Repite tu contraseña"
                            className="block w-full rounded-md border border-gray-300 py-1 px-1.5 text-gray-500"
                        />

                    </div>

                    {mensaje && <p role="status" className="my-3 text-sm text-green-700">{mensaje}</p>}
                    {error && <p role="alert" className="my-3 text-sm text-red-600">{error}</p>}

                    <div className="mb-3">
                        <button
                            type="submit"
                            disabled={cargando || Boolean(mensaje)}
                            className="bg-gray-600 text-slate-300 border py-2 
                        w-full rounded-xl mt-5 hover:scale-105 duration-300 hover:bg-gray-900 
                        hover:text-white disabled:opacity-50">
                            {cargando ? "Restableciendo..." : "Restablecer contraseña"}
                        </button>

                    </div>
                    
                </form>
            {mensaje && (
                <Link to="/login" className="mt-4 text-blue-700 underline">
                    Ir a iniciar sesión
                </Link>
            )}
        </div>
    )
}

export default Reset
