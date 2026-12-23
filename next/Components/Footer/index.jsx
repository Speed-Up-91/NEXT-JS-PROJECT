import Link from 'next/link'
import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">

      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

        <div>
          <h2 className="text-2xl font-bold text-cyan-400 mb-3">
            DigiMall
          </h2>
          <p className="text-sm leading-7 text-gray-400">
            Your online shopping destination.
            Find everything you need in one place.
          </p>
        </div>

        <div>
          <h3 className="text-white font-bold mb-4">
            Quick Access
          </h3>
          <div className="flex flex-col gap-3 text-sm">
            <Link href="/" className="hover:text-cyan-400">Home</Link>
            <Link href="/about" className="hover:text-cyan-400">About</Link>
            <Link href="/contact" className="hover:text-cyan-400">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="text-white font-bold mb-4">
            <Link href="/contact" className="hover:text-cyan-400">Contact</Link>
          </h3>
          <p className="text-sm text-gray-400 mb-3">
            email : sadrahosini1391@gmail.com
          </p>
          <p className="text-sm text-gray-400">
            Address : Mashhad, Iran
          </p>
        </div>

      </div>

      <div className="border-t border-gray-700 py-5 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} DigiMall. All rights reserved.
      </div>

    </footer>
  )
}
