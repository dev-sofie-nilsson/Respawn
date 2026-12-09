import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

type FooterSectionProps = {
  title: string
  links: string[]
  startOpen?: boolean
}

function FooterSection({ title, links, startOpen = false }: FooterSectionProps) {
  const [open, setOpen] = useState(startOpen)

  return (
    <div className="py-3">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between"
      >
        <h3 className="text-xl uppercase">{title}</h3>
        {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>

      {open && (
        <ul className="mt-3 flex flex-col gap-2 text-sm text-respawn-light-grey">
          {links.map((link) => (
            <li key={link}>
              <a href="#">{link}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default FooterSection