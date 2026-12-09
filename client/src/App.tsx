import Navbar from './components/common/Navbar'
import HeroSection from './components/common/HeroSection'
import HomePage from './pages/HomePage'

function App() {
  return (
    <div className="min-h-screen bg-bg text-white">
      <Navbar />
      <HeroSection />
      <HomePage />
    </div>
  )
}

export default App