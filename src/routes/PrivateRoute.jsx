import { Navigate} from "react-router-dom";
import {useAuthContext} from "../context/AuthContext";

export const PrivateRoute = ({ children, allowedRoles }) => {
    const { user } = useAuthContext();

    if (!user) return <Navigate to="/" />; // No logeado
    if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/bienvenido" />; // Rol no permitido
    return children;
};

