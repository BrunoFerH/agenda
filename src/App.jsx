import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Calendario from './pages/Calendario.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path='/login' element={<Login/>}/>
      <Route 
      path="/" element={
      <ProtectedRoute>
        <Calendario />
      </ProtectedRoute>
      } />
      <Route path='*' element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
