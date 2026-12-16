import { Link } from 'react-router-dom'
import { Heart, ShoppingBag } from 'lucide-react'
import type { Product } from '../../types/product'

function ProductCard({ name, slug, price, image }: Product) {
  return (
    <div className="rounded-xl bg-respawn-dark-grey p-3">
      <div className="relative">
        <Link to={`/products/${slug}`}>
          <img src={image} alt={name} className="h-56 w-full rounded-lg object-cover md:h-80" />
        </Link>
        <Heart size={20} className="absolute right-3 top-3" />
      </div>

      <p className="mt-4 text-[10px] tracking-widest text-respawn-pink">
        RESPAWN ORIGINAL COLLECTION
      </p>

      <Link to={`/products/${slug}`}>
        <h2 className="mt-1 text-2xl uppercase">{name}</h2>
      </Link>

      <p className="mt-3">{price} SEK</p>

      <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-white/10 py-3 text-xs font-semibold tracking-widest">
        <ShoppingBag size={16} />
        LÄGG I VARUKORG
      </button>
    </div>
  )
}

export default ProductCard