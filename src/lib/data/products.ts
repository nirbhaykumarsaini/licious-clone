import type { ProductItem } from '@/components/ProductCard'

export const bestSellers: ProductItem[] = [
  {
    slug: 'chicken-breast-boneless',
    name: 'Chicken Breast - Boneless',
    netWeight: '500g',
    price: 229,
    imageUrl: 'https://images.unsplash.com/photo-1604908554023-06780f36f6ec?q=80&w=800&auto=format&fit=crop'
  },
  {
    slug: 'mutton-curry-cut',
    name: 'Mutton Curry Cut',
    netWeight: '500g',
    price: 549,
    imageUrl: 'https://images.unsplash.com/photo-1603048297172-c92544798f59?q=80&w=800&auto=format&fit=crop'
  },
  {
    slug: 'salmon-fillet',
    name: 'Salmon Fillet',
    netWeight: '300g',
    price: 699,
    imageUrl: 'https://images.unsplash.com/photo-1606756790138-26105ce88794?q=80&w=800&auto=format&fit=crop'
  },
  {
    slug: 'prawn-large-cleaned',
    name: 'Prawns - Large, Cleaned',
    netWeight: '250g',
    price: 399,
    imageUrl: 'https://images.unsplash.com/photo-1615141982883-c7ad42a7d92b?q=80&w=800&auto=format&fit=crop'
  },
  {
    slug: 'peri-peri-chicken-wings',
    name: 'Peri Peri Chicken Wings - Ready to Cook',
    netWeight: '300g',
    price: 299,
    imageUrl: 'https://images.unsplash.com/photo-1567608583440-e3c6c79efe23?q=80&w=800&auto=format&fit=crop'
  }
]

export const productsBySlug: Record<string, ProductItem & { description: string }> = Object.fromEntries(
  bestSellers.map((p) => [
    p.slug,
    {
      ...p,
      description:
        'Tender, fresh and succulent. Perfect for grills, curries or pan-seared dishes. Vacuum packed for freshness.'
    }
  ])
)

export const productsByCategorySlug: Record<string, ProductItem[]> = {
  chicken: bestSellers.filter((p) => p.slug.includes('chicken') || p.slug.includes('peri-peri')),
  mutton: bestSellers.filter((p) => p.slug.includes('mutton')),
  'fish-seafood': bestSellers.filter((p) => p.slug.includes('salmon') || p.slug.includes('prawn')),
  'ready-to-cook': bestSellers.filter((p) => p.slug.includes('peri-peri')),
}