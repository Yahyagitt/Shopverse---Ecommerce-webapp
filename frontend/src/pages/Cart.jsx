import { useState, useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

export default function Cart() {
  const {
    cart,
    isLoading,
    updateItemQuantity,
    removeItem,
    totalCount,
  } = useContext(CartContext)

  const [updatingItemId, setUpdatingItemId] = useState(null)
  const [removingItemId, setRemovingItemId] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')

  async function handleUpdateQuantity(itemId, newQuantity) {
    setErrorMessage('')
    setUpdatingItemId(itemId)
    try {
      await updateItemQuantity(itemId, newQuantity)
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || 'Failed to update quantity. Please try again.'
      )
    } finally {
      setUpdatingItemId(null)
    }
  }

  async function handleRemoveItem(itemId) {
    setErrorMessage('')
    setRemovingItemId(itemId)
    try {
      await removeItem(itemId)
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || 'Failed to remove item. Please try again.'
      )
    } finally {
      setRemovingItemId(null)
    }
  }

  // Loading skeleton
  if (isLoading) {
    return (
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full animate-pulse">
        <div className="h-8 w-48 bg-gray-200 rounded mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-4 p-4 bg-white rounded-xl border border-gray-100">
                <div className="w-24 h-28 bg-gray-200 rounded-lg flex-shrink-0" />
                <div className="flex-1 space-y-3">
                  <div className="h-4 w-3/4 bg-gray-200 rounded" />
                  <div className="h-3 w-1/2 bg-gray-200 rounded" />
                  <div className="h-8 w-32 bg-gray-200 rounded" />
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-4">
            <div className="h-56 bg-gray-200 rounded-xl" />
          </div>
        </div>
      </div>
    )
  }

  // Empty cart state
  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mb-4">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 uppercase tracking-tight">
          Your Cart is Empty
        </h1>
        <p className="mt-2 text-sm text-gray-600 max-w-md">
          Looks like you haven't added anything to your cart yet. Explore our collection and find something you love.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center px-6 py-3 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider transition-colors min-h-[44px]"
        >
          &larr; Explore Collection
        </Link>
      </div>
    )
  }

  return (
    <div className="flex-1 bg-gray-50 py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 uppercase tracking-tight">
            Your Cart
          </h1>
          <span className="text-sm text-gray-500 font-medium">
            {totalCount} {totalCount === 1 ? 'item' : 'items'}
          </span>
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
            <button
              type="button"
              onClick={() => setErrorMessage('')}
              className="ml-auto text-red-400 hover:text-red-600 min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Dismiss error"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cart.items.map((item) => {
              const product = item.product || {}
              const unitPrice = Number(product.price) || 0
              const subtotal = unitPrice * item.quantity
              const isUpdating = updatingItemId === item._id
              const isRemoving = removingItemId === item._id

              return (
                <div
                  key={item._id}
                  className={`bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 transition-opacity ${
                    isRemoving ? 'opacity-50' : ''
                  }`}
                >
                  <div className="flex gap-4">
                    {/* Product Image */}
                    <Link
                      to={'/products/' + product._id}
                      className="flex-shrink-0 w-20 h-24 sm:w-24 sm:h-28 rounded-lg overflow-hidden bg-gray-100 border border-gray-200"
                    >
                      <img
                        src={product.imageUrl}
                        alt={product.name || 'Product'}
                        className="w-full h-full object-cover object-center"
                      />
                    </Link>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                        <div className="min-w-0">
                          <Link
                            to={'/products/' + product._id}
                            className="text-sm sm:text-base font-bold text-neutral-900 uppercase tracking-tight hover:text-[#ff6f61] transition-colors line-clamp-2"
                          >
                            {product.name || 'Product'}
                          </Link>
                          {product.artist && (
                            <p className="text-xs text-gray-500 mt-0.5">
                              by {product.artist}
                            </p>
                          )}
                        </div>
                        <div className="text-sm sm:text-base font-black text-neutral-900 whitespace-nowrap">
                          ${subtotal.toFixed(2)}
                        </div>
                      </div>

                      {/* Variant Info */}
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs text-gray-500">
                        {item.size && (
                          <span>
                            Size: <strong className="text-gray-800">{item.size}</strong>
                          </span>
                        )}
                        {item.color && (
                          <span>
                            Color: <strong className="text-gray-800">{item.color}</strong>
                          </span>
                        )}
                        <span className="text-gray-400">
                          ${unitPrice.toFixed(2)} each
                        </span>
                      </div>

                      {/* Quantity Controls & Remove */}
                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-gray-300 rounded-lg bg-white overflow-hidden shadow-sm">
                          <button
                            type="button"
                            onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}
                            disabled={item.quantity <= 1 || isUpdating || isRemoving}
                            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-sm font-bold min-h-[44px] min-w-[44px]"
                            aria-label="Decrease quantity"
                          >
                            &minus;
                          </button>
                          <span className="w-10 text-center text-sm font-bold text-neutral-900 select-none">
                            {isUpdating ? (
                              <span className="inline-block w-3 h-3 border-2 border-gray-300 border-t-neutral-900 rounded-full animate-spin" />
                            ) : (
                              item.quantity
                            )}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
                            disabled={
                              (product.stock && item.quantity >= product.stock) ||
                              isUpdating ||
                              isRemoving
                            }
                            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-sm font-bold min-h-[44px] min-w-[44px]"
                            aria-label="Increase quantity"
                          >
                            &#43;
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemoveItem(item._id)}
                          disabled={isRemoving || isUpdating}
                          className="text-xs font-semibold text-red-500 hover:text-red-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed min-h-[44px] px-2 flex items-center gap-1"
                          aria-label={'Remove ' + (product.name || 'item') + ' from cart'}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          <span className="hidden sm:inline">Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}

            {/* Back to Catalogue Link */}
            <div className="pt-2">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-600 hover:text-black transition-colors min-h-[44px]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span>Continue Shopping</span>
              </Link>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-4">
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

              <Link
                to="/checkout"
                className="w-full inline-flex items-center justify-center h-14 rounded-xl bg-[#ff6f61] hover:bg-[#e85b4d] text-white font-extrabold text-sm uppercase tracking-wider transition-all duration-200 shadow-md hover:shadow-lg min-h-[44px]"
              >
                Proceed to Checkout
              </Link>

              <p className="mt-3 text-center text-xs text-gray-400">
                Shipping and taxes calculated at checkout.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
