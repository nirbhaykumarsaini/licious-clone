import Link from 'next/link'
import Image from 'next/image'

export interface ProductItem {
  slug: string
  name: string
  price: number
  netWeight: string
  imageUrl: string
}

export function ProductCard({ product }: { product: ProductItem }) {
  return (
    <Link href={`/product/${product.slug}`} className="group rounded-lg border bg-white overflow-hidden flex flex-col">
      <div className="relative aspect-square">
        <Image src={product.imageUrl} alt={product.name} fill className="object-cover transition-transform group-hover:scale-[1.03]" />
      </div>
      <div className="p-3 space-y-1">
        <div className="text-sm text-gray-500">{product.netWeight}</div>
        <div className="font-medium line-clamp-2 min-h-[2.5rem]">{product.name}</div>
        <div className="flex items-center justify-between">
          <div className="font-semibold">₹{product.price}</div>
          <button className="px-3 py-1.5 text-sm bg-brand-600 text-white rounded-md">Add</button>
        </div>
      </div>
    </Link>
  )
}