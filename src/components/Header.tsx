"use client"

import Link from 'next/link'
import { useState } from 'react'
import { SearchBar } from './SearchBar'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="container h-[var(--header-height)] flex items-center gap-4">
        <button className="lg:hidden" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        </button>
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-brand-700">
          <span>licious</span>
        </Link>
        <div className="hidden lg:flex items-center gap-2 text-sm text-gray-700">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-brand-600"><path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/></svg>
          <span>Deliver to</span>
          <button className="underline">Select location</button>
        </div>
        <div className="flex-1">
          <SearchBar />
        </div>
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          <Link href="/offers" className="hover:text-brand-600">Offers</Link>
          <Link href="/help" className="hover:text-brand-600">Help</Link>
          <Link href="/cart" className="hover:text-brand-600 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 100 6 3 3 0 000-6zm9-9a3 3 0 100 6 3 3 0 000-6zM7.5 17.25h9m3-9l-1.5 6h-13.5"/></svg>
            Cart
          </Link>
        </nav>
      </div>
      {menuOpen && (
        <div className="lg:hidden border-t bg-white">
          <div className="container py-3 flex flex-col gap-3">
            <Link href="/offers" onClick={() => setMenuOpen(false)}>Offers</Link>
            <Link href="/help" onClick={() => setMenuOpen(false)}>Help</Link>
            <Link href="/cart" onClick={() => setMenuOpen(false)}>Cart</Link>
          </div>
        </div>
      )}
    </header>
  )
}