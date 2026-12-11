import { useNavigate } from "react-router-dom";

function Login(){
    const navigate = useNavigate()

    return (
        <div>
            <h1>Iniciar sesion</h1>
            <button onClick={() => navigate('/')}>Entrar</button>
        </div>
    )
}

export default Login