import { signOut } from 'firebase/auth'
import { auth } from '../services/firebase'

function Calendario(){
    return (
        <div>
            <h1>Calendario</h1>
            <button onClick={() => signOut(auth)}>Cerrar sesión</button>
        </div>
    )
}
export default Calendario