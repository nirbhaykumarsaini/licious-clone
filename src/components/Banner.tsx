import Image from 'next/image'

export function Banner() {
  return (
    <div className="relative w-full overflow-hidden rounded-xl border">
      <div className="relative aspect-[16/6] sm:aspect-[16/5] lg:aspect-[16/4]">
        <Image
          src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1600&auto=format&fit=crop"
          alt="Fresh meat and seafood"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  )
}