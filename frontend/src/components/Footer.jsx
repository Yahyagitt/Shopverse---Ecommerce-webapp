import { Link } from 'react-router-dom'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-gray-400 border-t border-neutral-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Info */}
          <div>
            <div className="mb-3">
              <img
                src="/shopverse-logo.svg"
                alt="ShopVerse"
                className="h-7 w-auto"
              />
            </div>
            <p className="text-sm text-gray-400 max-w-sm">
              Your destination for artist apparel and fashion. Quality streetwear, tees, and hoodies designed for style and comfort.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Catalogue
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white transition-colors">
                  Cart
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-white transition-colors">
                  My Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Store Info */}
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-3">
              About
            </h3>
            <p className="text-sm text-gray-400">
              Zero-cost MERN e-commerce prototype built with React, Vite, Tailwind CSS, Express, and MongoDB.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-neutral-800 text-center text-xs text-gray-500">
          &copy; {CURRENT_YEAR} ShopVerse. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

