import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Products from './pages/admin/Products'
import NewProduct from './pages/admin/NewProduct'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Kundsidor */}

        {/* Adminsidor */}
        <Route path="/admin/products" element={<Products />} />
        <Route path="/admin/products/new" element={<NewProduct />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
