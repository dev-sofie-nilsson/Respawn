import { Search, Heart, ShoppingBag, User } from 'lucide-react'

function Navbar() {
  return (
    <header className="px-4 pt-4 pb-2">
      <h1 className="text-center text-2xl font-bold tracking-[0.3em]">RESPAWN</h1>

      <div className="mt-4 flex items-center gap-3">
        <div className="flex flex-1 items-center gap-2 rounded-lg bg-respawn-dark-grey px-3 py-2">
          <Search size={18} />
          <input
            type="text"
            placeholder="Sök produkt eller kollektion"
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>
        <Heart size={22} />
        <ShoppingBag size={22} />
        <User size={22} />
      </div>

      <nav className="mt-4 flex flex-col gap-3 text-xs font-semibold tracking-widest">
        <a href="#">NYHETER</a>
        <a href="#">BÄSTSÄLJARE</a>
        <a href="#">KOLLEKTIONER</a>
        <a href="#">REA</a>
      </nav>
    </header>
  )
}

export default Navbar