function HeroSection() {
  return (
    <section className="px-4 py-8">
      <p className="text-[10px] tracking-widest text-accent">
        RESPAWN ORIGINAL COLLECTION
      </p>

      <h2 className="mt-3 text-3xl font-bold uppercase leading-tight">
        Mörk, <span className="text-accent">glittrande strass,</span> oslagbar precision.
      </h2>

      <img
        src="https://placehold.co/400x250/1a1a1d/d9b8c4?text=Nocturne"
        alt="Nocturne tangentbord"
        className="mt-4 w-full rounded-lg object-cover"
      />

      <p className="mt-4 text-sm text-gray-300">
        Upptäck Nocturne, en Respawn Original Collection där tidlös svart design
        möter subtil glamour.
      </p>

      <button className="mt-4 w-full rounded-lg bg-accent py-3 text-sm font-semibold tracking-widest text-black">
        UTFORSKA NOCTURNE →
      </button>
    </section>
  )
}

export default HeroSection