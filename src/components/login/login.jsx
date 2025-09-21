import { useState} from "react";
import {useAuthContext} from "../../context/AuthContext";
import {useNavigate, link} from "react-router-dom";
import "./login.css";

export const login = () =>{
    const{login, user} = useAuthContext();
    const[email, setEmail] = useState("");
    const[password, setPassword] =useState("");
    const navigate = useNavigate();
}

const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login (email, password);
    if(success){
        if(user?.rol === "Administrador"){
            navigate("/principal");
        }else{
            navigate("/bienvenido")
        }
    }else{
        alert("credenciales invalidas");
    }
};

return(
    <div className="login-fondo">
        <div className="login-tarjeta">
            <h2 className="login-titulo">inicio de sesion</h2>
            <form className="login-formulario" onSubmit={handleSubmit}>
                <label className="login-label" htmlFor="email">email:</label>
                <input
                    className="login-input"
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />   

            <label className="login-label" htmlFor="password">contraseña</label>
            <input
                className="login-input"
                type="password"
                id="password"
                value={password}
                onChange={(e) =>setPassword(e.target.value)}
                required
            />

            <button className="btn-login" type="submit">iniciar</button> 
            </form>

            <p className="login-texto">
                ¿no tienes cuenta?
                <link className="login-enlace" to="/registro">Registrate</link>
            </p>
        </div>
    </div> 
);       
