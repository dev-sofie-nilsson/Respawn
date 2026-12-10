function HeroSection() {
  return (
    <section className="px-4 py-8 md:mx-8 md:my-4 md:grid md:grid-cols-2 md:gap-x-8 md:rounded-2xl md:bg-respawn-dark-grey md:p-8 lg:gap-x-16 lg:bg-transparent lg:p-0 lg:py-12">
      <p className="text-[10px] tracking-widest text-respawn-pink">
        RESPAWN ORIGINAL COLLECTION
      </p>

      <h2 className="mt-3 text-3xl uppercase leading-tight md:text-4xl lg:text-6xl">
        Mörk, <span className="text-respawn-pink">glittrande strass,</span> oslagbar precision.
      </h2>

      <img
        src="https://placehold.co/400x250/252529/DEBEC7?text=Nocturne"
        alt="Nocturne tangentbord"
        className="mt-4 w-full rounded-lg object-cover md:col-start-2 md:row-span-4 md:row-start-1 md:mt-0 md:h-full lg:min-h-[420px] lg:rounded-2xl"
      />

      <p className="mt-4 text-sm text-respawn-light-grey lg:text-base">
        Upptäck Nocturne, en Respawn Original Collection där tidlös svart design
        möter subtil glamour.
      </p>

      <button className="mt-4 w-full rounded-lg bg-respawn-pink py-3 text-sm font-semibold tracking-widest text-respawn-black md:w-fit md:px-6">
        UTFORSKA NOCTURNE →
      </button>
    </section>
  )
}

export default HeroSection