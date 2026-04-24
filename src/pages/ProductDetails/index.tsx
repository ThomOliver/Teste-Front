import { useParams, useNavigate } from 'react-router-dom'
import { useProduct } from '../../hooks/useProducts'
import { StatusMessage } from '../../components/StatusMessage'
import { BackButton } from '../../components/BackButton'
import { DetailsSkeleton } from '../../components/DetailsSkeleton'

export default function ProductDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { data: product, isLoading, error } = useProduct(id!)

  if (isLoading) return <DetailsSkeleton />
  if (error || !product) return <StatusMessage>Produto não encontrado</StatusMessage>

  return (
    <div className="max-w-4xl mx-auto p-6">
      <BackButton onClick={() => navigate(-1)} />

      <div className="grid md:grid-cols-2 gap-8 bg-white p-8 rounded-2xl shadow-sm">
        
        <div className="flex items-center justify-center bg-gray-50 rounded-xl overflow-hidden">
          <img 
            src={product.thumbnail} 
            alt={product.title}
            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300" 
          />
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-sm text-blue-600 font-semibold uppercase tracking-wider mb-2">
            {product.category}
          </span>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {product.title}
          </h1>

          <p className="text-gray-600 leading-relaxed mb-6">
            {product.description}
          </p>

          <div className="flex items-center justify-between mt-auto">
            <span className="text-3xl font-bold text-gray-900">
              ${product.price.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}