import { Link } from 'react-router-dom'
import { Search, Heart, ShoppingBag, User } from 'lucide-react'

function Navbar() {
  return (
    <header className="px-4 pt-4 pb-2 md:px-8">
      <div className="md:flex md:items-center md:gap-6">
        <Link to="/" className="block text-center md:shrink-0 md:text-left">
          <img
            src="/respawn-logo.svg"
            alt="Respawn"
            className="mx-auto block h-16 md:mx-0 md:h-20"
          />
          <span className="mt-1 block text-[10px] tracking-[0.35em] text-respawn-light-grey">
            REBORN IN LUXURY
          </span>
        </Link>

        <div className="mt-4 flex flex-1 items-center gap-3 md:mt-0">
          <div className="flex flex-1 items-center gap-2 rounded-lg bg-respawn-dark-grey px-3 py-2 md:mx-auto md:max-w-md lg:max-w-xl">
            <Search size={18} />
            <input
              type="text"
              placeholder="Sök produkt eller kollektion"
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
          <Heart
            size={22}
            className="lg:box-content lg:rounded-lg lg:bg-respawn-dark-grey lg:p-2"
          />
          <Link to="/basket">
          <ShoppingBag
            size={22}
            className="lg:box-content lg:rounded-lg lg:bg-respawn-dark-grey lg:p-2"
          />
          </Link>
          <User
            size={22}
            className="md:box-content md:rounded-full md:bg-respawn-pink md:p-2 md:text-respawn-black lg:rounded-lg lg:bg-respawn-dark-grey lg:text-respawn-white"
          />
        </div>
      </div>

      <nav className="text-respawn-pink mt-4 flex flex-col gap-3 text-xs font-semibold tracking-widest md:flex-row md:items-center md:justify-center md:gap-8 lg:mt-6 lg:border-t lg:border-white/10 lg:pt-4 lg:text-sm">
        <a href="#">NYHETER</a>
        <a href="#">BÄSTSÄLJARE</a>
        <a href="#">KOLLEKTIONER</a>
        <a href="#" className="lg:rounded-full lg:bg-respawn-dark-grey lg:px-4 lg:py-1">
          REA
        </a>
      </nav>
    </header>
  )
}

export default Navbar