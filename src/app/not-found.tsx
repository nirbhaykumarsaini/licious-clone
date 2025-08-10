import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container py-16 text-center space-y-4">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="text-gray-600">The page you are looking for does not exist.</p>
      <Link href="/" className="text-brand-600 underline">Go back home</Link>
    </div>
  )
}