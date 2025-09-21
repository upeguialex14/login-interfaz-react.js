import { Route, Routes } from "react-router-dom";
import Login from "../components/login/login";
import Registro from "../components/registro/registro";
import Principal from "../pages/Principal";
import UsuarioPagina from "../pages/UsuariosPagina";
import RolesPagina from "../pages/RolesPagina";
import PermisosPagina from "../pages/PermisosPagina";
import RolPermisoPagina from "../pages/RolPermisoPagina";
import Bienvenido from "../pages/Bienvenido";
import useAuthContext from "../context/AuthContext";

const PrivateRoute = ({ children, allowedRoles }) => {
  const { user } = useAuthContext();

  if (!user) return <Login />; // No logeado
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Bienvenido />; // Rol no permitido

  return children;
};

export const AppRoutes = () => (
    <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/principal" element={
            <PrivateRoute>
                <Principal />
            </PrivateRoute>
        } />    
        <Route path="/principal" element={
            <PrivateRoute allowedRoles={['Administrador']}>
                <Principal />
            </PrivateRoute>
        } > 
            <Route path="usuarios" element={<PrivateRoute allowedRoles={['Administrador']}>
                <UsuarioPagina />
            </PrivateRoute>} />

            <Route path="roles" element={<PrivateRoute allowedRoles={['Administrador']}>
                <RolesPagina />
            </PrivateRoute>} />

            <Route path="permisos" element={<PrivateRoute allowedRoles={['Administrador']}>
                <PermisosPagina />
            </PrivateRoute>} />

            <Route path="rol-permisos" element={<PrivateRoute allowedRoles={['Administrador']}>
                <RolPermisoPagina />
            </PrivateRoute>} />


            <Route path="bienvenido" element={
                <privateRoute>
                    <Bienvenido />
                </privateRoute>
            } />
        </Route>
    </Routes>

)