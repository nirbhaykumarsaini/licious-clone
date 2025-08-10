export default function Loading() {
  return (
    <div className="container py-8">
      <div className="h-8 w-40 bg-gray-200 rounded animate-pulse mb-6" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="rounded-lg border p-3">
            <div className="aspect-square bg-gray-200 rounded animate-pulse" />
            <div className="h-4 bg-gray-200 rounded mt-3 animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  )
}