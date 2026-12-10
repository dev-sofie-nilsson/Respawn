import { Truck, Zap, ShieldCheck, Sparkles } from 'lucide-react'

const benefits = [
  {
    icon: Truck,
    title: 'Gratis frakt & returer',
    text: 'Fri frakt på alla ordrar och smidiga returer inom hela 30 dagar.',
  },
  {
    icon: Zap,
    title: 'Expressleverans',
    text: 'Snabb hantering med leverans direkt till din dörr inom 1–2 vardagar.',
  },
  {
    icon: ShieldCheck,
    title: 'Säkra betalningar',
    text: 'Krypterade och trygga betalningsalternativ via Klarna, Swish och kort.',
  },
  {
    icon: Sparkles,
    title: 'Exklusiva kollektioner',
    text: 'Begränsade upplagor och handgjord precision skapad för din unika stil.',
  },
]

function Benefits() {
  return (
    <section className="px-4 py-8 md:px-8">
      <p className="mx-auto mb-6 w-fit rounded-full bg-respawn-dark-grey px-4 py-2 text-xs tracking-widest">
        FÖRDELAR MED RESPAWN
      </p>

      <div className="flex flex-col gap-4 md:grid md:grid-cols-2 lg:grid-cols-4">
        {benefits.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="flex gap-4 rounded-xl bg-respawn-dark-grey p-4 lg:flex-col lg:items-center lg:text-center"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-respawn-black lg:rounded-full">
              <Icon size={22} className="text-respawn-pink" />
            </div>
            <div>
              <h3 className="uppercase">{title}</h3>
              <p className="mt-1 text-sm text-respawn-light-grey">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Benefits