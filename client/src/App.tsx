import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/common/Navbar'
import HeroSection from './components/common/HeroSection'
import HomePage from './pages/HomePage'
import Benefits from './components/common/Benefits'
import Footer from './components/common/Footer'
import Products from './pages/admin/Products'
import NewProduct from './pages/admin/NewProduct'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <Routes>
          {/* Kundsidor */}
          <Route
            path="/"
            element={
              <div className="mx-auto max-w-7xl">
                <Navbar />
                <HeroSection />
                <HomePage />
                <Benefits />
                <Footer />
              </div>
            }
          />

          {/* Adminsidor */}
          <Route path="/admin/products" element={<Products />} />
          <Route path="/admin/products/new" element={<NewProduct />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App