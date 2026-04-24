import { Link } from 'react-router-dom'
import type { Product } from '../types/product'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="
        bg-white
        rounded-2xl
        shadow-sm
        overflow-hidden
        hover:scale-105
        transition
        block
      "
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        className="
          w-full
          h-52
          object-cover
        "
      />

      <div className="p-4">
        <h2
          className="
            font-semibold
            text-lg
            mb-2
            text-gray-900
          "
        >
          {product.title}
        </h2>

        <p
          className="
            text-gray-500
            text-sm
            mb-3
          "
        >
          {product.category}
        </p>

        <strong
          className="
            text-blue-600
            text-xl
          "
        >
          ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </strong>
      </div>
    </Link>
  )
}