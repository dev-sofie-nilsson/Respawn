import FooterSection from './FooterSection'

function Footer() {
  return (
    <footer className="px-4 pt-4 pb-8">
      <FooterSection title="Respawn" links={['Om oss', 'Kontakt', 'Karriär']} />
      <FooterSection
        title="Kollektioner"
        links={['Nocturne', 'Velvet & Velour', 'Zelda Limited Edition', 'Vice City Exclusive']}
        startOpen
      />
      <FooterSection title="Kundtjänst" links={['Frakt & leverans', 'Returer', 'Vanliga frågor']} />

      <p className="mt-8 text-center text-[10px] tracking-widest text-respawn-light-grey">
        © 2026 RESPAWN – ALLA RÄTTIGHETER FÖRBEHÅLLS.
      </p>
    </footer>
  )
}

export default Footer