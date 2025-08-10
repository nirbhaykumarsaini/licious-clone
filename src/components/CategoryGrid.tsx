import Link from 'next/link'
import Image from 'next/image'

export interface CategoryItem {
  slug: string
  name: string
  imageUrl: string
}

export function CategoryGrid({ categories }: { categories: CategoryItem[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {categories.map((c) => (
        <Link key={c.slug} href={`/category/${c.slug}`} className="group rounded-lg border overflow-hidden bg-white">
          <div className="relative aspect-square">
            <Image src={c.imageUrl} alt={c.name} fill className="object-cover transition-transform group-hover:scale-[1.03]" />
          </div>
          <div className="p-3 text-center font-medium">{c.name}</div>
        </Link>
      ))}
    </div>
  )
}