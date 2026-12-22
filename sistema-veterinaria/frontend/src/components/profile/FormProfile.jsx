import { useState } from "react"
import { actualizarPerfil } from "../../services/authService";

const FormularioPerfil = ({ perfil, onActualizarPerfil }) => {

    const [formulario, setFormulario] = useState({
        nombre: perfil.nombre ?? "",
        apellido: perfil.apellido ?? "",
        direccion: perfil.direccion ?? "",
        celular: perfil.celular ?? "",
        correo: perfil.correo ?? ""
    });

    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);


    {/*e por event que se da cunando ocurre un cambio */ }
    const manejarCambio = (e) => {
        setFormulario(anterior => ({
            ...anterior,  //estado anterior
            [e.target.name]: e.target.value  //recupera el nuevo valor
        }))
    }

    //gestionar envio del formulario
    const manejarEnvío = async (e) => {
    e.preventDefault();
    setMensaje("");
    setError("");
    setCargando(true);
    try {
        const datos = await actualizarPerfil(formulario);
        onActualizarPerfil(datos.usuario ?? datos);
        setMensaje(datos.mensaje || "Perfil actualizado");
    } catch (err) {
        setError(err.response?.data?.mensaje || err.message || "Error al actualizar");
    } finally {
        setCargando(false);
    }
};



    return (

        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <h2 className='font-black text-2xl mb-4 text-[#193e4b9b]'>Actualizar perfil</h2>

            {mensaje && (
                <p role="alert" className="bg-green-100 text-green-700 p-3 rounded-md mb-4">
                    {mensaje}
                </p>
            )}

            {error && (
                <p role="status" className="bg-red-100 text-red-700 p-3 rounded-md mb-4">
                    {error}
                </p>
            )}


            <form onSubmit={manejarEnvío}>
                <fieldset disabled={cargando}>
                    <div>
                        <label className="mb-2 block text-sm font-semibold">Nombre</label>
                        <input type="text"
                            placeholder="Ingresa tu nombre"
                            name="nombre"
                            value={formulario.nombre}
                            onChange={manejarCambio}
                            className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-semibold">Apellido</label>
                        <input
                            type="text"
                            placeholder="Ingresa tu apellido"
                            name="apellido"
                            value={formulario.apellido}
                            onChange={manejarCambio}
                            className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-semibold">Dirección</label>
                        <input
                            type="text"
                            placeholder="Ingresa tu dirección"
                            name="direccion"
                            value={formulario.direccion}
                            onChange={manejarCambio}
                            className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-semibold">Teléfono</label>
                        <input
                            type="number"
                            placeholder="Ingresa tu teléfono"
                            name="celular"
                            value={formulario.celular}
                            onChange={manejarCambio}
                            className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-semibold">Correo electrónico</label>
                        <input
                            type="email"
                            name="correo"
                            value={formulario.correo}
                            readOnly
                            className="block w-full rounded-md border border-gray-300 py-1 px-2 text-gray-500 mb-5" />
                    </div>

                    <input
                        type="submit"
                        value={cargando ? "Guardando..." : "Guardar cambios"}
                        disabled={cargando}
                        className='bg-gray-800 p-2 mt-5 text-slate-300 font-bold rounded-lg 
                        hover:bg-gray-600 cursor-pointer transition-all'
                    />
                </fieldset>
            </form>
        </div>



    )
}

export default FormularioPerfil