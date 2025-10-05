
import React, {useState} from 'react'
import Navbar from './components/Navbar/Navbar'
import { Routes,Route,Navigate} from 'react-router-dom'
import Coin from './pages/Coin/Coin'
import Home from './pages/Home/Home'
import SignUp from './pages/SignUp'
import Footer from './components/Footer/Footer'




const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <div className='app'>

      <Navbar/>
      <Routes>
         <Route path="/signup" element={<SignUp setIsLoggedIn={setIsLoggedIn} />} />   {/* 👈 pass as prop */}
        <Route path="/" element={isLoggedIn ? <Home /> : <Navigate to="/signup" />} />
        <Route path="/coin/:coinId" element={isLoggedIn ? <Coin /> : <Navigate to="/signup" />} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
