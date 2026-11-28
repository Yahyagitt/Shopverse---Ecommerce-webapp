import { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { CartContext } from '../context/CartContext'

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const auth = useContext(AuthContext)
  const user = auth ? auth.user : null
  const isLoading = auth ? auth.isLoading : false
  const cartCtx = useContext(CartContext)
  const cartCount = cartCtx ? cartCtx.totalCount : 0

  function closeMobileMenu() {
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="bg-black text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <div className="flex-shrink-0">
            <Link
              to="/"
              onClick={closeMobileMenu}
              className="hover:opacity-90 transition-opacity flex items-center min-h-[44px]"
            >
              <img
                src="/shopverse-logo.svg"
                alt="ShopVerse"
                className="h-8 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors"
            >
              Products
            </Link>
            <Link
              to="/cart"
              className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors flex items-center"
            >
              Cart
              {cartCount > 0 && (
                <span className="ml-1.5 px-2 py-0.5 rounded-full bg-[#ff6f61] text-white text-[11px] font-bold leading-none">
                  {cartCount}
                </span>
              )}
            </Link>

            {!isLoading && (
              user ? (
                <div className="flex items-center space-x-4">
                  {user.role === 'admin' && (
                    <Link
                      to="/admin"
                      className="text-yellow-400 hover:text-yellow-300 px-3 py-2 text-sm font-medium transition-colors"
                    >
                      Admin
                    </Link>
                  )}
                  <Link
                    to="/orders"
                    className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors"
                  >
                    Orders
                  </Link>
                  <Link
                    to="/profile"
                    className="bg-neutral-800 hover:bg-neutral-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    {user.username || 'Profile'}
                  </Link>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Link
                    to="/login"
                    className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-[#ff6f61] hover:bg-[#e85b4d] text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Register
                  </Link>
                </div>
              )
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white min-h-[44px] min-w-[44px]"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-800 bg-neutral-950 px-4 pt-3 pb-5 space-y-2">
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="block text-gray-300 hover:text-white hover:bg-neutral-800 px-3 py-2.5 rounded-md text-base font-medium min-h-[44px] flex items-center"
          >
            Products
          </Link>
          <Link
            to="/cart"
            onClick={closeMobileMenu}
            className="block text-gray-300 hover:text-white hover:bg-neutral-800 px-3 py-2.5 rounded-md text-base font-medium min-h-[44px] flex items-center"
          >
            Cart
            {cartCount > 0 && (
              <span className="ml-2 px-2 py-0.5 rounded-full bg-[#ff6f61] text-white text-[11px] font-bold leading-none">
                {cartCount}
              </span>
            )}
          </Link>

          {!isLoading && (
            user ? (
              <>
                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    onClick={closeMobileMenu}
                    className="block text-yellow-400 hover:text-yellow-300 hover:bg-neutral-800 px-3 py-2.5 rounded-md text-base font-medium min-h-[44px] flex items-center"
                  >
                    Admin Dashboard
                  </Link>
                )}
                <Link
                  to="/orders"
                  onClick={closeMobileMenu}
                  className="block text-gray-300 hover:text-white hover:bg-neutral-800 px-3 py-2.5 rounded-md text-base font-medium min-h-[44px] flex items-center"
                >
                  Orders
                </Link>
                <Link
                  to="/profile"
                  onClick={closeMobileMenu}
                  className="block text-white bg-neutral-800 hover:bg-neutral-700 px-3 py-2.5 rounded-md text-base font-medium min-h-[44px] flex items-center"
                >
                  Profile ({user.username})
                </Link>
              </>
            ) : (
              <div className="pt-2 border-t border-neutral-800 space-y-2">
                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className="block text-gray-300 hover:text-white hover:bg-neutral-800 px-3 py-2.5 rounded-md text-base font-medium min-h-[44px] flex items-center"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={closeMobileMenu}
                  className="block text-center text-white bg-[#ff6f61] hover:bg-[#e85b4d] px-3 py-2.5 rounded-md text-base font-medium min-h-[44px] flex items-center justify-center"
                >
                  Register
                </Link>
              </div>
            )
          )}
        </div>
      )}
    </header>
  )
}
