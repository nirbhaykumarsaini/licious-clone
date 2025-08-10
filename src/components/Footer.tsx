import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t mt-12">
      <div className="container py-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 text-sm">
        <div>
          <h3 className="font-semibold mb-3">Categories</h3>
          <ul className="space-y-2 text-gray-600">
            <li><Link href="/category/chicken">Chicken</Link></li>
            <li><Link href="/category/mutton">Mutton</Link></li>
            <li><Link href="/category/fish-seafood">Fish & Seafood</Link></li>
            <li><Link href="/category/ready-to-cook">Ready to Cook</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Company</h3>
          <ul className="space-y-2 text-gray-600">
            <li><Link href="/help">Help</Link></li>
            <li><Link href="/offers">Offers</Link></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Support</h3>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Track Order</a></li>
            <li><a href="#">Payments</a></li>
          </ul>
        </div>
        <div className="col-span-2 lg:col-span-3">
          <h3 className="font-semibold mb-3">About</h3>
          <p className="text-gray-600 leading-relaxed">Fresh, high-quality meats and seafood delivered to your doorstep. This is a non-commercial clone for educational purposes.</p>
        </div>
      </div>
      <div className="border-t">
        <div className="container py-4 text-xs text-gray-500 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Licious Clone. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  )
}