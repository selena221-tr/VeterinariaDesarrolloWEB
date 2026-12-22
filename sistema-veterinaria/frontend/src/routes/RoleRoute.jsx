import { Navigate, Outlet } from "react-router";
import useAuth from "../hooks/useAuth";

//rcibe un arreglos de roles permitidos 
const RoleRoute = ({ rolesPermitidos }) => {
    //reutiliza para usar el usuario de zustand 
  const { usuario, autenticado } = useAuth();

//Verificar que exista un sesion
  if (!autenticado || !usuario) {
    return <Navigate to="/login" replace />;
  }

  // Verfificar que el rol este permitido 
  if (!rolesPermitidos.includes(usuario.rol)) {
    return <Navigate to="/forbidden" replace />;
  }

  //Permitir el acceso a las rutas hijas 
  return <Outlet />;
};

export default RoleRoute;