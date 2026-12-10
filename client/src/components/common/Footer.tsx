import FooterSection from './FooterSection'

function Footer() {
  return (
    <footer className="px-4 pt-4 pb-8 md:px-8">
      <div className="md:grid md:grid-cols-[2fr_1fr_1fr] md:gap-8 lg:grid-cols-[1fr_auto_auto] lg:gap-16">
        <div className="hidden md:block">
          <h2 className="text-4xl">RESPAWN</h2>
          <p className="mt-4 text-sm text-respawn-light-grey lg:max-w-md">
            Vi finns för att förena gaming med lyx, elegans och personlig stil.
            Vi vill utmana den traditionella gamingestetiken genom att erbjuda
            feminina, exklusiva gamingprodukter där design och funktion går hand
            i hand.
          </p>
        </div>

        <FooterSection
          title="Respawn"
          links={['Om oss', 'Kontakt', 'Karriär']}
          className="md:hidden"
        />
        <FooterSection
          title="Kollektioner"
          links={['Nocturne', 'Velvet & Velour', 'Zelda Limited Edition', 'Vice City Exclusive']}
          startOpen
        />
        <FooterSection
          title="Kundtjänst"
          links={['Kontakta oss', 'Vår integritetspolicy']}
        />
      </div>

      <p className="mt-8 text-center text-[10px] tracking-widest text-respawn-light-grey md:text-left lg:border-t lg:border-white/10 lg:pt-6">
        © 2026 RESPAWN – ALLA RÄTTIGHETER FÖRBEHÅLLS.
      </p>
    </footer>
  )
}

export default Footer