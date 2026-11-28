import { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { placeOrder } from '../api/order.api'

export default function Checkout() {
  const navigate = useNavigate()
  const { cart, isLoading: isCartLoading, clearCartState, totalCount } = useContext(CartContext)

  const [isPlacing, setIsPlacing] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  async function handlePlaceOrder() {
    setErrorMessage('')
    setIsPlacing(true)

    try {
      await placeOrder()
      clearCartState()
      navigate('/orders', { replace: true })
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || 'Failed to place order. Please try again.'
      )
    } finally {
      setIsPlacing(false)
    }
  }

  // Loading while cart data loads
  if (isCartLoading) {
    return (
      <div className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full animate-pulse">
        <div className="h-8 w-48 bg-gray-200 rounded mb-8" />
        <div className="space-y-4">
          <div className="h-20 bg-gray-200 rounded-xl" />
          <div className="h-20 bg-gray-200 rounded-xl" />
          <div className="h-48 bg-gray-200 rounded-xl" />
        </div>
      </div>
    )
  }

  // Empty cart — cannot checkout
  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mb-4">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 uppercase tracking-tight">
          Your Cart is Empty
        </h1>
        <p className="mt-2 text-sm text-gray-600 max-w-md">
          Add some products to your cart before proceeding to checkout.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center px-6 py-3 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider transition-colors min-h-[44px]"
        >
          &larr; Browse Products
        </Link>
      </div>
    )
  }

  return (
    <div className="flex-1 bg-gray-50 py-6 sm:py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-6">
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-600 hover:text-black transition-colors min-h-[44px]"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Cart</span>
          </Link>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-neutral-900 uppercase tracking-tight">
            Checkout
          </h1>
        </div>

        {/* Demo Notice */}
        <div className="mb-6 p-4 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 text-sm flex items-start gap-3">
          <svg className="w-5 h-5 flex-shrink-0 text-blue-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <p className="font-bold">Demo Checkout</p>
            <p className="mt-0.5">
              This is a simulated checkout. No real payment is collected. Click "Place Order" to complete your demo order.
            </p>
          </div>
        </div>

        {/* Error Banner */}
        {errorMessage && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2"
          >
            <svg className="w-5 h-5 flex-shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Order Items Review */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-neutral-900">
                  Order Items ({totalCount})
                </h2>
              </div>
              <div className="divide-y divide-gray-100">
                {cart.items.map((item) => {
                  const product = item.product || {}
                  const unitPrice = Number(product.price) || 0
                  const subtotal = unitPrice * item.quantity

                  return (
                    <div key={item._id} className="px-5 py-4 flex gap-4">
                      <div className="flex-shrink-0 w-16 h-20 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                        <img
                          src={product.imageUrl}
                          alt={product.name || 'Product'}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-neutral-900 uppercase tracking-tight truncate">
                          {product.name || 'Product'}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-1 text-xs text-gray-500">
                          {item.size && (
                            <span>Size: <strong className="text-gray-800">{item.size}</strong></span>
                          )}
                          {item.color && (
                            <span>Color: <strong className="text-gray-800">{item.color}</strong></span>
                          )}
                          <span>Qty: <strong className="text-gray-800">{item.quantity}</strong></span>
                        </div>
                        <div className="mt-1 flex items-center justify-between">
                          <span className="text-xs text-gray-400">${unitPrice.toFixed(2)} each</span>
                          <span className="text-sm font-bold text-neutral-900">${subtotal.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Order Summary & Place Order */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 sm:p-6 sticky top-24">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-neutral-900 mb-4">
                Order Summary
              </h2>

              <div className="space-y-3 pb-4 border-b border-gray-100">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Subtotal ({totalCount} {totalCount === 1 ? 'item' : 'items'})</span>
                  <span className="font-bold text-neutral-900">
                    ${Number(cart.totalAmount || 0).toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold text-green-600">Free</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 pb-5">
                <span className="text-base font-extrabold uppercase tracking-wider text-neutral-900">
                  Total
                </span>
                <span className="text-xl font-black text-neutral-900">
                  ${Number(cart.totalAmount || 0).toFixed(2)}
                </span>
              </div>

              <button
                type="button"
                onClick={handlePlaceOrder}
                disabled={isPlacing}
                className="w-full h-14 rounded-xl bg-[#ff6f61] hover:bg-[#e85b4d] text-white font-extrabold text-sm uppercase tracking-wider transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
              >
                {isPlacing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Placing Order...</span>
                  </>
                ) : (
                  <span>Place Order</span>
                )}
              </button>

              <p className="mt-3 text-center text-xs text-gray-400">
                No payment will be charged. This is a demo order.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
