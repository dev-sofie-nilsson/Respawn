import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/common/Navbar'
import HeroSection from './components/common/HeroSection'
import HomePage from './pages/HomePage'
import Products from './pages/admin/Products'
import Benefits from './components/common/Benefits'
import Footer from './components/common/Footer'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <Routes>
          {/* Kundsidor */}
          <Route
            path="/"
            element={
              <>
                <Navbar />
                <HeroSection />
                <HomePage />
                <Benefits />
                <Footer />
              </>
            }
          />

          {/* Adminsidor */}
          <Route path="/admin/products" element={<Products />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App