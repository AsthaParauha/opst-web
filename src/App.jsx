import {BrowserRouter, Routes,Route} from "react-router-dom";
import Navbar from './components/Navbar.jsx';
import Home from './components/Home.jsx';
import Login from './components/Login.jsx';
import Profile from "./components/Profile.jsx";
function App() {

  return (
    <>
    <BrowserRouter>
     <Navbar/>
     <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/profile" element={<Profile/>} />
     </Routes>
     
     
    </BrowserRouter>
    </>
  )
}

export default App
