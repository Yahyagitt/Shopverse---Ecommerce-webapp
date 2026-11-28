import { useState, useEffect, useCallback, useContext } from 'react'
import { useParams, Link, useLocation } from 'react-router-dom'
import { getProductById } from '../api/product.api'
import { AuthContext } from '../context/AuthContext'
import { CartContext } from '../context/CartContext'

export default function ProductDetails() {
  const { id } = useParams()
  const location = useLocation()
  const auth = useContext(AuthContext)
  const user = auth ? auth.user : null
  const cartCtx = useContext(CartContext)

  const [product, setProduct] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [isNotFound, setIsNotFound] = useState(false)

  // Selection states
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)

  // Feedback states
  const [isAdding, setIsAdding] = useState(false)
  const [addSuccessMessage, setAddSuccessMessage] = useState('')
  const [addErrorMessage, setAddErrorMessage] = useState('')
  const [validationError, setValidationError] = useState('')

  const fetchProduct = useCallback(() => {
    getProductById(id)
      .then((data) => {
        const item = data.product || data
        setProduct(item)
        setErrorMessage('')
        setIsNotFound(false)

        // Pre-select first size/color if available
        if (item.sizes && item.sizes.length > 0) {
          setSelectedSize(item.sizes[0])
        }
        if (item.colors && item.colors.length > 0) {
          setSelectedColor(item.colors[0])
        }
      })
      .catch((err) => {
        const status = err.response?.status
        if (status === 404 || status === 400) {
          setIsNotFound(true)
        } else {
          setErrorMessage(err.response?.data?.message || 'Failed to load product details.')
        }
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [id])

  useEffect(() => {
    fetchProduct()
  }, [fetchProduct])

  function handleRetryLoad() {
    setIsLoading(true)
    setErrorMessage('')
    setIsNotFound(false)
    fetchProduct()
  }

  function handleQuantityChange(delta) {
    if (!product) return
    setQuantity((prev) => {
      const next = prev + delta
      if (next < 1) return 1
      if (product.stock > 0 && next > product.stock) return product.stock
      return next
    })
    setValidationError('')
    setAddSuccessMessage('')
  }

  function handleSizeSelect(size) {
    setSelectedSize(size)
    setValidationError('')
    setAddSuccessMessage('')
  }

  function handleColorSelect(color) {
    setSelectedColor(color)
    setValidationError('')
    setAddSuccessMessage('')
  }

  async function handleAddToCart(e) {
    e.preventDefault()
    setValidationError('')
    setAddErrorMessage('')
    setAddSuccessMessage('')

    if (!product) return

    // Selections validation
    if (!selectedSize) {
      setValidationError('Please select a size.')
      return
    }
    if (!selectedColor) {
      setValidationError('Please select a color.')
      return
    }
    if (product.stock <= 0) {
      setValidationError('This product is currently out of stock.')
      return
    }
    if (quantity > product.stock) {
      setValidationError(`Only ${product.stock} units available in stock.`)
      return
    }

    try {
      setIsAdding(true)
      await cartCtx.addItem(product._id, selectedSize, selectedColor, quantity)
      setAddSuccessMessage(`Added ${quantity} × ${product.name} (${selectedSize} / ${selectedColor}) to your cart.`)
    } catch (err) {
      const status = err.response?.status
      if (status === 401) {
        setAddErrorMessage('AUTH_REQUIRED')
      } else {
        setAddErrorMessage(err.response?.data?.message || 'Failed to add item to cart. Please try again.')
      }
    } finally {
      setIsAdding(false)
    }
  }

  // Loading skeleton state
  if (isLoading) {
    return (
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full animate-pulse">
        <div className="h-4 w-32 bg-gray-200 rounded mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-6 aspect-[3/4] bg-gray-200 rounded-2xl" />
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="h-4 w-24 bg-gray-200 rounded" />
            <div className="h-8 w-3/4 bg-gray-200 rounded" />
            <div className="h-6 w-1/3 bg-gray-200 rounded" />
            <div className="h-20 w-full bg-gray-200 rounded mt-4" />
            <div className="h-10 w-full bg-gray-200 rounded mt-4" />
            <div className="h-12 w-full bg-gray-200 rounded mt-4" />
          </div>
        </div>
      </div>
    )
  }

  // Not Found state (404 or invalid ID)
  if (isNotFound) {
    return (
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mb-4">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 uppercase tracking-tight">
          Product Not Found
        </h1>
        <p className="mt-2 text-sm text-gray-600 max-w-md">
          The product you are looking for does not exist or may have been removed from the catalogue.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center px-6 py-3 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider transition-colors min-h-[44px]"
        >
          &larr; Return to Catalogue
        </Link>
      </div>
    )
  }

  // Error state with retry
  if (errorMessage) {
    return (
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col items-center justify-center text-center">
        <div
          role="alert"
          className="p-6 rounded-xl bg-red-50 border border-red-200 max-w-md w-full flex flex-col items-center gap-3"
        >
          <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <h2 className="text-base font-bold text-red-800">Unable to Load Product</h2>
          <p className="text-sm text-red-700">{errorMessage}</p>
          <div className="flex items-center gap-3 mt-2">
            <button
              type="button"
              onClick={handleRetryLoad}
              className="px-5 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors min-h-[44px]"
            >
              Retry
            </button>
            <Link
              to="/"
              className="px-5 py-2.5 border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors min-h-[44px] flex items-center"
            >
              Back to Shop
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (!product) return null

  const isOutOfStock = product.stock <= 0

  return (
    <div className="flex-1 bg-gray-50 py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb / Back Link */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-600 hover:text-black transition-colors min-h-[44px]"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Catalogue</span>
          </Link>

          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest">
            {product.category || 'Apparel'}
          </span>
        </div>

        {/* Product Layout Grid */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Column: Product Image Gallery / Main Image */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover object-center"
                />

                {/* Category & Status Overlay */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  {product.category && (
                    <span className="px-3 py-1 rounded-full bg-neutral-900/90 text-white text-[11px] font-bold uppercase tracking-wider backdrop-blur-sm shadow-sm">
                      {product.category}
                    </span>
                  )}
                  {isOutOfStock && (
                    <span className="px-3 py-1 rounded-full bg-red-600 text-white text-[11px] font-bold uppercase tracking-wider shadow-sm">
                      Sold Out
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Product Info & Purchase Actions */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                {/* Artist Name & Category */}
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                  <span>Artist:</span>
                  <span className="font-bold text-neutral-900">{product.artist || 'Independent Artist'}</span>
                </div>

                {/* Product Title */}
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-neutral-900 uppercase tracking-tight">
                  {product.name}
                </h1>

                {/* Price & Stock Display */}
                <div className="mt-3 flex items-center justify-between pb-4 border-b border-gray-100">
                  <div className="text-2xl sm:text-3xl font-black text-neutral-900">
                    ${Number(product.price).toFixed(2)}
                  </div>

                  <div>
                    {isOutOfStock ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-bold uppercase tracking-wider border border-red-200">
                        <span className="w-2 h-2 rounded-full bg-red-500" />
                        Out of Stock
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-bold uppercase tracking-wider border border-green-200">
                        <span className="w-2 h-2 rounded-full bg-green-500" />
                        In Stock ({product.stock} available)
                      </span>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div className="py-4 border-b border-gray-100">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                    Description
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                    {product.description || 'Quality street apparel crafted for comfort and creative expression.'}
                  </p>
                </div>

                {/* Add to Cart Form */}
                <form onSubmit={handleAddToCart} className="pt-4 space-y-5">
                  {/* Size Selection */}
                  {product.sizes && product.sizes.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-gray-700">
                          Select Size
                        </label>
                        {selectedSize && (
                          <span className="text-xs text-gray-500 font-medium">
                            Selected: <strong className="text-black">{selectedSize}</strong>
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {product.sizes.map((size) => {
                          const isSelected = selectedSize === size
                          return (
                            <button
                              key={size}
                              type="button"
                              onClick={() => handleSizeSelect(size)}
                              disabled={isOutOfStock}
                              className={`min-w-[48px] h-11 px-4 rounded-lg text-xs font-bold uppercase tracking-wider transition-all min-h-[44px] flex items-center justify-center ${
                                isSelected
                                  ? 'bg-neutral-900 text-white shadow'
                                  : 'bg-white border border-gray-300 text-gray-700 hover:border-black hover:bg-gray-50'
                              } ${isOutOfStock ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
                            >
                              {size}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Color Selection */}
                  {product.colors && product.colors.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-xs font-bold uppercase tracking-wider text-gray-700">
                          Select Color
                        </label>
                        {selectedColor && (
                          <span className="text-xs text-gray-500 font-medium">
                            Selected: <strong className="text-black">{selectedColor}</strong>
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {product.colors.map((color) => {
                          const isSelected = selectedColor === color
                          return (
                            <button
                              key={color}
                              type="button"
                              onClick={() => handleColorSelect(color)}
                              disabled={isOutOfStock}
                              className={`h-11 px-4 rounded-lg text-xs font-bold uppercase tracking-wider transition-all min-h-[44px] flex items-center justify-center ${
                                isSelected
                                  ? 'bg-neutral-900 text-white shadow'
                                  : 'bg-white border border-gray-300 text-gray-700 hover:border-black hover:bg-gray-50'
                              } ${isOutOfStock ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
                            >
                              {color}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Quantity Stepper */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                      Quantity
                    </label>
                    <div className="flex items-center gap-3">
                      <div className="inline-flex items-center border border-gray-300 rounded-lg bg-white overflow-hidden shadow-sm">
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(-1)}
                          disabled={quantity <= 1 || isOutOfStock}
                          className="w-11 h-11 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-base font-bold min-h-[44px] min-w-[44px]"
                          aria-label="Decrease quantity"
                        >
                          &minus;
                        </button>
                        <span className="w-12 text-center text-sm font-bold text-neutral-900 select-none">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(1)}
                          disabled={quantity >= product.stock || isOutOfStock}
                          className="w-11 h-11 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-base font-bold min-h-[44px] min-w-[44px]"
                          aria-label="Increase quantity"
                        >
                          &#43;
                        </button>
                      </div>

                      <span className="text-xs text-gray-500">
                        {isOutOfStock ? 'None available' : `Max: ${product.stock}`}
                      </span>
                    </div>
                  </div>

                  {/* Validation Error Alert */}
                  {validationError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold flex items-center gap-2"
                    >
                      <svg className="w-4 h-4 flex-shrink-0 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span>{validationError}</span>
                    </div>
                  )}

                  {/* API Error Alert */}
                  {addErrorMessage && (
                    <div
                      role="alert"
                      className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex flex-col gap-2"
                    >
                      {addErrorMessage === 'AUTH_REQUIRED' ? (
                        <>
                          <div className="font-bold text-sm text-red-800">
                            Authentication Required
                          </div>
                          <p>You need to sign in to your ShopVerse account to add products to your cart.</p>
                          <Link
                            to="/login"
                            state={{ from: location }}
                            className="inline-flex items-center justify-center px-4 py-2 bg-neutral-900 text-white rounded-md text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 self-start min-h-[40px]"
                          >
                            Sign In to Continue &rarr;
                          </Link>
                        </>
                      ) : (
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4 flex-shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{addErrorMessage}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Success Feedback Alert */}
                  {addSuccessMessage && (
                    <div
                      role="status"
                      className="p-4 rounded-lg bg-green-50 border border-green-200 text-green-800 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2">
                        <svg className="w-5 h-5 flex-shrink-0 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="font-medium">{addSuccessMessage}</span>
                      </div>
                      <Link
                        to="/cart"
                        className="px-3 py-1.5 bg-green-800 text-white rounded text-xs font-bold uppercase tracking-wider hover:bg-green-900 whitespace-nowrap min-h-[36px] flex items-center"
                      >
                        View Cart &rarr;
                      </Link>
                    </div>
                  )}

                  {/* Add to Cart Submit Button */}
                  <button
                    type="submit"
                    disabled={isOutOfStock || isAdding}
                    className="w-full h-14 rounded-xl bg-[#ff6f61] hover:bg-[#e85b4d] text-white font-extrabold text-sm uppercase tracking-wider transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
                  >
                    {isAdding ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Adding to Cart...</span>
                      </>
                    ) : isOutOfStock ? (
                      <span>Sold Out</span>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                        <span>Add to Cart &bull; ${(Number(product.price) * quantity).toFixed(2)}</span>
                      </>
                    )}
                  </button>

                  {!user && (
                    <p className="text-center text-xs text-gray-500">
                      You will be prompted to sign in when adding to cart.
                    </p>
                  )}
                </form>
              </div>

              {/* Trust & Guarantee Information */}
              <div className="pt-6 mt-6 border-t border-gray-100 grid grid-cols-2 gap-4 text-xs text-gray-500">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-neutral-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Authentic Artist Design</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-neutral-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <span>Secure Server Checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
