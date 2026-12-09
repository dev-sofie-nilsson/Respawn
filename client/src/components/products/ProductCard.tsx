import type { Product } from '../../types/product'

function ProductCard({ name, price, image }: Product) {
  return (
    <div className="bg-gray-900 text-white rounded-lg p-4">
      <img src={image} alt={name} className="w-full h-40 object-cover rounded" />
      <h2 className="mt-3 font-semibold">{name}</h2>
      <p className="text-pink-500">{price} kr</p>
    </div>
  )
}

export default ProductCard