import { Navigate, Outlet, useLocation } from "react-router";
import useAuth from "../hooks/useAuth";

const ProtectedRoute = () => {
    const { autenticado } = useAuth();
    const location = useLocation();

    if (!autenticado) { //Verifica y si no esta autenticado, le dirige al login  
        return (
            <Navigate
                to="/login"
                replacestate={{ from: location.pathname }}
            />
        );
    }
    return <Outlet /> //Le permite mostrar la ruta solicitada
};
export default ProtectedRoute; 
