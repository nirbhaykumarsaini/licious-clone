export default function Loading() {
  return (
    <div className="container py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="rounded-lg border p-4">
        <div className="aspect-square bg-gray-200 rounded animate-pulse" />
      </div>
      <div className="space-y-4">
        <div className="h-8 w-2/3 bg-gray-200 rounded animate-pulse" />
        <div className="h-20 w-full bg-gray-200 rounded animate-pulse" />
        <div className="h-10 w-1/3 bg-gray-200 rounded animate-pulse" />
        <div className="h-10 w-40 bg-gray-200 rounded animate-pulse" />
      </div>
    </div>
  )
}