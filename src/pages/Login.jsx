import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
} from 'firebase/auth'
import { auth } from '../services/firebase'

function Login(){
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [registro, setRegistro] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        try {
            if (registro) {
                await createUserWithEmailAndPassword(auth, email, password)
            } else {
                await signInWithEmailAndPassword(auth, email, password)
            }
            navigate('/')
        } catch (err) {
            setError('Error: ' + err.code)
        }
    }

    return (
        <div>
            <h1>{registro ? 'Crear cuenta' : 'Iniciar sesion'}</h1>
            <form onSubmit={handleSubmit}>
                <input
                type="email"
                placeholder="Correo"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                />
                <input
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                />
                <button type="submit" onClick={() => navigate('/')}>{registro ? 'Registrarme' : 'Acceder'}</button>
            </form>
            {error && <p>{error}</p>}
            <button onClick={() => setRegistro(!registro)}>
                {registro ? 'Ya estoy registrado' : 'Crear cuenta nueva'}
            </button>
        </div>
    )
}

export default Login