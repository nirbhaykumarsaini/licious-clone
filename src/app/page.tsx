import { Banner } from '@/components/Banner'
import { CategoryGrid } from '@/components/CategoryGrid'
import { ProductCard } from '@/components/ProductCard'
import { featuredCategories } from '@/lib/data/categories'
import { bestSellers } from '@/lib/data/products'

export default function HomePage() {
  return (
    <div className="container space-y-10 py-6">
      <Banner />
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Shop by Category</h2>
        <CategoryGrid categories={featuredCategories} />
      </section>
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Bestsellers</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {bestSellers.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  )
}