import Link from 'next/link'
import { categoriesBySlug } from '@/lib/data/categories'
import { productsByCategorySlug } from '@/lib/data/products'
import { ProductCard } from '@/components/ProductCard'

interface Params {
  params: { slug: string }
}

export default function CategoryPage({ params }: Params) {
  const category = categoriesBySlug[params.slug]
  const products = productsByCategorySlug[params.slug] || []
  if (!category) {
    return (
      <div className="container py-8">
        <h1 className="text-2xl font-semibold">Category not found</h1>
        <Link href="/" className="text-brand-600 underline">Go back home</Link>
      </div>
    )
  }
  return (
    <div className="container py-8 space-y-6">
      <h1 className="text-3xl font-semibold">{category.name}</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {products.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </div>
  )
}