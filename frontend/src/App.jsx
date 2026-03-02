import './App.css'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import HomePage from './pages/HomePage'
import EditModal from './components/EditModal'
import ErrorPage from './pages/ErrorPage'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Register from './pages/Register'
import Verify from './pages/Verify'

function App() {

  return (
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<LandingPage />} />
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
          <Route path='/user/verify/:id' element={<Verify />} />
          <Route path='*' element={<ErrorPage />} />
          <Route path='/home' element={<HomePage />} />
          <Route path='editTodo/:id' element={<EditModal />} />
        </Routes>
      </BrowserRouter>
  )
}

export default App
