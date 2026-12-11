import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Calendario from './pages/Calendario.jsx'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path='pages/login' element={<Login/>}/>
      <Route path="/" element={<Calendario />} />
      <Route path='*' element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
