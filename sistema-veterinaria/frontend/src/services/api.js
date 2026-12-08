import axios from "axios";

import useAuthStore from "../store/authStore";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL //Crear una instancia 
});

api.interceptors.request.use(  //registra una funcion que se ejecuta antes de mandar una peticio
    (config)=>{ //objeto con los detalles de la petición en curso
        const token= useAuthStore.getState().token; //Recuperar el token desde zustand

        const esRutaPublica=  //Rutas que no requieren autenticación
            config.url === "/auth/login" ||
            config.url === "/auth/register" ||
            config.url?.startsWith("/auth/confirm/")
        
        const destino= new URL(api.getUri(config), window.location.origin)   // construir la url final de la solicitud
        // new URL() convierte esta ruta en un objeto url y se le pasa window.location.origin para evitar 
        // fallos por rutas relativas 
        const origenAPI = new URL(api.defaults.baseURL, window.location.origin)

        if (token && !esRutaPublica && destino.origin === origenAPI.origin) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        return config;   
    }, 
    (error) => {
        return Promise.reject(error);
    }
);

export default api;