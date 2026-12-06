import { BrowserRouter, Route, Routes} from 'react-router-dom';
import ProtectedRoute from './Components/ProtectedRoute';
import './App.css'
import Homepage from './Pages/Home'
import Login from './Pages/Login'
import Register from './Pages/Register';
import Board from './Pages/Boards';
import Boardview from './Pages/Boardview';
function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Homepage/>}/>
      <Route path="/signin" element={<Login/>}/>
      <Route path="/reg" element={<Register/>}/>
      <Route path="/boards" element={<ProtectedRoute><Board/></ProtectedRoute>}/>
      <Route path="/boards/:id" element={<ProtectedRoute><Boardview/></ProtectedRoute>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
