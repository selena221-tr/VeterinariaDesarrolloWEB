import {create } from 'zustand';

const useAuthStore = create((set) => ({
  usuario: null,
  token: null, 
  establecerSesion: (usuario, token)=>{
    set({usuario, token}) //almacena el usuario y el token en el alamacen 
  },

  cerrarSesion: () =>{
    set({
        usuario: null, //Limpia los datos para cerrar la sesion 
        token: null
    });
  }
}));

export default useAuthStore;