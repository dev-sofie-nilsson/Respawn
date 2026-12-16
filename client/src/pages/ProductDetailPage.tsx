import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Heart, Plus } from 'lucide-react'
import type { ProductDetail } from '../types/product'

function ProductDetailPage() {
  const { slug } = useParams()
  const [product, setProduct] = useState<ProductDetail | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch(`http://localhost:3000/api/products/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error('Not found')
        return res.json()
      })
      .then(setProduct)
      .catch(() => setError(true))
  }, [slug])

  return (
    <main className="px-4 py-6 md:px-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs tracking-widest text-respawn-pink"
      >
        <ArrowLeft size={14} />
        TILLBAKA TILL STARTSIDAN
      </Link>

      {error && <p className="mt-8">Produkten hittades inte.</p>}
      {!error && !product && <p className="mt-8">Laddar...</p>}

      {product && (
        <div className="mt-4 md:grid md:grid-cols-2 md:gap-8">
          <img
            src={product.imageURL}
            alt={product.name}
            className="w-full rounded-xl object-cover"
          />

          <div>
            <p className="mt-6 text-[10px] uppercase tracking-widest text-respawn-light-grey md:mt-0">
              {product.collection_name}
            </p>
            <h1 className="mt-1 text-4xl uppercase">{product.name}</h1>
            <p className="mt-2 text-xl">{product.price.toLocaleString('sv-SE')} SEK</p>
            <p className="mt-4 text-sm text-respawn-light-grey">{product.description}</p>

            <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-respawn-pink py-3 text-sm font-semibold tracking-widest text-respawn-black">
              LÄGG I VARUKORG
              <Plus size={16} />
            </button>
            <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-respawn-dark-grey py-3 text-sm font-semibold tracking-widest">
              <Heart size={16} />
              SPARA I ÖNSKELISTA
            </button>
          </div>
        </div>
      )}
    </main>
  )
}

export default ProductDetailPage