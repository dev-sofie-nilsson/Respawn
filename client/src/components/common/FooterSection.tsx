import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

type FooterSectionProps = {
  title: string
  links: string[]
  startOpen?: boolean
  className?: string
}

function FooterSection({ title, links, startOpen = false, className = '' }: FooterSectionProps) {
  const [open, setOpen] = useState(startOpen)

  return (
    <div className={`py-3 ${className}`}>
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between md:cursor-default"
      >
        <h3 className="text-xl uppercase">{title}</h3>
        <span className="md:hidden">
          {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </span>
      </button>

      <ul
        className={`mt-3 flex-col gap-2 text-sm text-respawn-light-grey md:flex md:whitespace-nowrap ${
          open ? 'flex' : 'hidden'
        }`}
      >
        {links.map((link) => (
          <li key={link}>
            <a href="#">{link}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FooterSection