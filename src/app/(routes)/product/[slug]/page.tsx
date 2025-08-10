import Image from 'next/image'
import Link from 'next/link'
import { productsBySlug } from '@/lib/data/products'

interface Params { params: { slug: string } }

export default function ProductPage({ params }: Params) {
  const product = productsBySlug[params.slug]
  if (!product) {
    return (
      <div className="container py-8">
        <h1 className="text-2xl font-semibold">Product not found</h1>
        <Link href="/" className="text-brand-600 underline">Go back home</Link>
      </div>
    )
  }
  return (
    <div className="container py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-white rounded-lg border p-4">
        <div className="relative w-full aspect-square">
          <Image src={product.imageUrl} alt={product.name} fill className="object-cover rounded" />
        </div>
      </div>
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold">{product.name}</h1>
        <p className="text-gray-600">{product.description}</p>
        <div className="flex items-center gap-4">
          <span className="text-2xl font-bold">₹{product.price}</span>
          <span className="text-gray-500">{product.netWeight}</span>
        </div>
        <button className="px-6 py-3 bg-brand-600 text-white rounded-md font-medium">Add to Cart</button>
      </div>
    </div>
  )
}