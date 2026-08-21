import Home from './pages/Home'
import { Routes , Route } from 'react-router-dom'

import Auth from './pages/Auth'
import Checkout from './pages/Checkout'
import './App.css';
import Navbar from './components/Navbar';

function App() {
  return <div className="app">
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />}/> 
      <Route path='/auth' element={<Auth />} />
      <Route path='/Checkout' element={<Checkout />}  />
    </Routes>

  </div>
}

export default App
