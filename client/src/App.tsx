import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Products from './pages/admin/Products'
import './App.css'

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
