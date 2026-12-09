import ProductCard from '../components/products/ProductCard'
import type { Product } from '../types/product'

const products: Product[] = [
  { id: 1, name: 'Nocturne tangentbord', slug: 'nocturne-tangentbord', price: 1799, image: 'https://placehold.co/400x300' },
  { id: 2, name: 'Nocturne mus', slug: 'nocturne-mus', price: 899, image: 'https://placehold.co/400x300' },
  { id: 3, name: 'Nocturne headset', slug: 'nocturne-headset', price: 1999, image: 'https://placehold.co/400x300' },
  { id: 4, name: 'Nocturne musmatta', slug: 'nocturne-musmatta', price: 299, image: 'https://placehold.co/400x300' },
]

function HomePage() {
  return (
    <section className="px-4">
      <h2 className="mb-4 uppercase">Våra bästsäljare</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </section>
  )
}

export default HomePage