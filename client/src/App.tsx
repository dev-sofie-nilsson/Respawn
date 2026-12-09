import Navbar from './components/common/Navbar'
import HeroSection from './components/common/HeroSection'
import HomePage from './pages/HomePage'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Products from './pages/admin/Products'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-bg text-white">
      <Navbar />
      <HeroSection />
      <HomePage />
    </div>

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Kundsidor */}

        {/* Adminsidor */}
        <Route path="/admin/products" element={<Products />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App