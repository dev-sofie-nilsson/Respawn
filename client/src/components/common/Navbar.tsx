function Navbar() {
  return (
    <nav className="bg-black text-white px-6 py-4 flex items-center justify-between">
      <h1 className="text-2xl font-bold text-pink-500">Respawn</h1>
      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Sök produkter..."
          className="bg-gray-800 text-white px-4 py-2 rounded-full text-sm outline-none"
        />
        <button>🤍</button>
        <button>🛒</button>
      </div>
    </nav>
  )
}

export default Navbar