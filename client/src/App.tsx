import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/common/Navbar'
import HeroSection from './components/common/HeroSection'
import HomePage from './pages/HomePage'
import Products from './pages/admin/Products'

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