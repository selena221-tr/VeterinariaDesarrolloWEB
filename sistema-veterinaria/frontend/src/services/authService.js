// Consume los endpoints 
import api from "./api.js"

export const registrarUsuario = async (datos) => {
    const respuesta = await api.post("/auth/register", datos);
    return respuesta.data;
};

export const iniciarSesion = async (credenciales) => {
    const respuesta = await api.post("/auth/login", credenciales);

    return respuesta.data;
};

//ya no recibe el token como parametro
export const obtenerPerfil = async () => {
    const respuesta = await api.get("/auth/perfil");

    return respuesta.data;
};

// Mediante una función async le mandamos el token y el token viene por esta ruta, y guardar la costante en la variable respuesta y guarda el token en si
export const confirmarCuenta = async (token) => {
    //el interceptor agrega el JWT
  const respuesta = await api.post(`/auth/confirm/${token}`);

  return respuesta.data;
};

export const solicitarRestablecimiento = async (correo) => {
    const respuesta = await api.post("/auth/forgot-password", { correo });
    return respuesta.data;
};

export const restablecerPassword = async (token, password) => {
    const respuesta = await api.post(`/auth/reset-password/${token}`, { password });
    return respuesta.data;
};

export const actualizarPerfil = async(datos)=>{
    const respuesta = await api.patch("/auth/perfil", datos); 
    return respuesta.data;
}

