function HeroSection() {
  return (
    <section className="px-4 py-8">
      <p className="text-[10px] tracking-widest text-respawn-pink">
        RESPAWN ORIGINAL COLLECTION
      </p>

      <h2 className="mt-3 text-3xl font-bold uppercase leading-tight">
        Mörk, <span className="text-respawn-pink">glittrande strass,</span> oslagbar precision.
      </h2>

      <img
        src="https://placehold.co/400x250/252529/DEBEC7?text=Nocturne"
        alt="Nocturne tangentbord"
        className="mt-4 w-full rounded-lg object-cover"
      />

      <p className="mt-4 text-sm text-respawn-light-grey">
        Upptäck Nocturne, en Respawn Original Collection där tidlös svart design
        möter subtil glamour.
      </p>

      <button className="mt-4 w-full rounded-lg bg-respawn-pink py-3 text-sm font-semibold tracking-widest text-respawn-black">
        UTFORSKA NOCTURNE →
      </button>
    </section>
  )
}

export default HeroSection