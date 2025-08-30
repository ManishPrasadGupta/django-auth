import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import NotFound from './pages/NotFound'
import Register from './pages/Register'
import Login from './pages/Login'
import Home from './pages/Home'


function Logout() {
  localStorage.clear()
  return <Navigate to="/login" />
}

function RegisterAndLogout() {
  localStorage.clear()
  return <Navigate />
}

function App() {


  return (
    <>
     <BrowserRouter>
       <Routes>
         <Route path="/" element={
           <ProtectedRoute>
            <Home />
          </ProtectedRoute>
         } />
         <Route path="/login" element={<Login />} />
         <Route path="/register" element={<Register />} />
         <Route path="/logout" element={<Logout />} />
         <Route path="/register-and-logout" element={<RegisterAndLogout />} />
         <Route path="*" element={<NotFound />} />
       </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
