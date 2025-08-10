import type { CategoryItem } from '@/components/CategoryGrid'

export const featuredCategories: CategoryItem[] = [
  {
    slug: 'chicken',
    name: 'Chicken',
    imageUrl: 'https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=800&auto=format&fit=crop'
  },
  {
    slug: 'mutton',
    name: 'Mutton',
    imageUrl: 'https://images.unsplash.com/photo-1604909043763-3d71d3939179?q=80&w=800&auto=format&fit=crop'
  },
  {
    slug: 'fish-seafood',
    name: 'Fish & Seafood',
    imageUrl: 'https://images.unsplash.com/photo-1604908553999-0704e8da269e?q=80&w=800&auto=format&fit=crop'
  },
  {
    slug: 'ready-to-cook',
    name: 'Ready to Cook',
    imageUrl: 'https://images.unsplash.com/photo-1478146059778-713edee0ff03?q=80&w=800&auto=format&fit=crop'
  },
  {
    slug: 'cold-cuts',
    name: 'Cold Cuts',
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop'
  },
  {
    slug: 'spreads',
    name: 'Spreads',
    imageUrl: 'https://images.unsplash.com/photo-1582661701704-728d480b9cef?q=80&w=800&auto=format&fit=crop'
  }
]

export const categoriesBySlug: Record<string, { slug: string; name: string }> = Object.fromEntries(
  featuredCategories.map((c) => [c.slug, { slug: c.slug, name: c.name }])
)