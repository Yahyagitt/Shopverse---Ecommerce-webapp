import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getMyOrders } from '../api/order.api'

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    fetchOrders()
  }, [])

  function fetchOrders() {
    getMyOrders()
      .then((data) => {
        setOrders(data.orders || [])
        setErrorMessage('')
      })
      .catch((err) => {
        setErrorMessage(err.response?.data?.message || 'Failed to load your orders.')
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  function handleRetry() {
    setIsLoading(true)
    setErrorMessage('')
    fetchOrders()
  }

  // Loading skeleton
  if (isLoading) {
    return (
      <div className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full animate-pulse">
        <div className="h-8 w-48 bg-gray-200 rounded mb-8" />
        <div className="space-y-6">
          {[1, 2].map((i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-100 p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="h-4 w-40 bg-gray-200 rounded" />
                <div className="h-6 w-24 bg-gray-200 rounded-full" />
              </div>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-14 h-16 bg-gray-200 rounded-lg" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-3/4 bg-gray-200 rounded" />
                    <div className="h-3 w-1/2 bg-gray-200 rounded" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Error state
  if (errorMessage) {
    return (
      <div className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col items-center justify-center text-center">
        <div
          role="alert"
          className="p-6 rounded-xl bg-red-50 border border-red-200 max-w-md w-full flex flex-col items-center gap-3"
        >
          <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <h2 className="text-base font-bold text-red-800">Unable to Load Orders</h2>
          <p className="text-sm text-red-700">{errorMessage}</p>
          <button
            type="button"
            onClick={handleRetry}
            className="px-5 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors min-h-[44px]"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  // Empty orders state
  if (orders.length === 0) {
    return (
      <div className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mb-4">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 uppercase tracking-tight">
          No Orders Yet
        </h1>
        <p className="mt-2 text-sm text-gray-600 max-w-md">
          You haven't placed any orders yet. Start shopping and your orders will appear here.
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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 uppercase tracking-tight">
            Your Orders
          </h1>
          <span className="text-sm text-gray-500 font-medium">
            {orders.length} {orders.length === 1 ? 'order' : 'orders'}
          </span>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {orders.map((order) => {
            const orderDate = new Date(order.createdAt)
            const formattedDate = orderDate.toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })
            const isShipped = order.status === 'Shipped'

            return (
              <div
                key={order._id}
                className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
              >
                {/* Order Header */}
                <div className="px-5 py-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 font-medium">
                      Order placed {formattedDate}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5 font-mono truncate">
                      ID: {order._id}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                        isShipped
                          ? 'bg-green-50 text-green-700 border-green-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isShipped ? 'bg-green-500' : 'bg-amber-500'
                        }`}
                      />
                      {order.status}
                    </span>
                    <span className="text-sm font-black text-neutral-900">
                      ${Number(order.totalAmount || 0).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Order Items */}
                <div className="divide-y divide-gray-50">
                  {order.items.map((item, index) => {
                    const unitPrice = Number(item.price) || 0
                    const subtotal = unitPrice * item.quantity

                    return (
                      <div key={item._id || index} className="px-5 py-3 flex gap-3">
                        <div className="flex-shrink-0 w-14 h-16 sm:w-16 sm:h-20 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                          {item.imageUrl ? (
                            <img
                              src={item.imageUrl}
                              alt={item.name || 'Product'}
                              className="w-full h-full object-cover object-center"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-300">
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-neutral-900 uppercase tracking-tight truncate">
                            {item.name || 'Product'}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-0.5 text-xs text-gray-500">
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

                {/* Order Footer */}
                <div className="px-5 py-3 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                  </span>
                  <div className="text-sm">
                    <span className="text-gray-600">Total: </span>
                    <span className="font-black text-neutral-900">
                      ${Number(order.totalAmount || 0).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Back to Catalogue */}
        <div className="mt-8">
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
    </div>
  )
}
