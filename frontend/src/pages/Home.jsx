import { useState, useEffect, useCallback } from 'react'
import { getProducts } from '../api/product.api'
import ProductCard from '../components/ProductCard'

// Standard apparel categories used in ShopVerse
const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'T-Shirts', label: 'T-Shirts' },
  { id: 'Hoodies', label: 'Hoodies' },
  { id: 'Hats', label: 'Hats' },
]

export default function Home() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  // Filter & Query States
  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedArtist, setSelectedArtist] = useState('all')
  const [selectedSort, setSelectedSort] = useState('newest')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalProducts, setTotalProducts] = useState(0)

  // Dynamically collected artists from backend responses
  const [dynamicArtists, setDynamicArtists] = useState([])

  const fetchCatalogue = useCallback(() => {
    const params = {
      page: currentPage,
      limit: 12,
      sort: selectedSort,
    }

    if (searchQuery.trim()) {
      params.search = searchQuery.trim()
    }
    if (selectedCategory !== 'all') {
      params.category = selectedCategory
    }
    if (selectedArtist !== 'all') {
      params.artist = selectedArtist
    }

    getProducts(params)
      .then((data) => {
        const items = data.products || []
        const newTotalPages = data.totalPages || 1
        setProducts(items)
        setTotalPages(newTotalPages)
        setTotalProducts(data.totalProducts || items.length)
        setErrorMessage('')

        if (currentPage > newTotalPages) {
          setCurrentPage(1)
        }

        // Dynamically accumulate artist names from returned products
        if (items.length > 0) {
          setDynamicArtists((prev) => {
            const artistSet = new Set(prev)
            items.forEach((item) => {
              if (item.artist && item.artist.trim()) {
                artistSet.add(item.artist.trim())
              }
            })
            return Array.from(artistSet).sort()
          })
        }
      })
      .catch((err) => {
        const message = err.response?.data?.message || 'Unable to connect to catalogue. Please check your connection and retry.'
        setErrorMessage(message)
        setProducts([])
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [currentPage, searchQuery, selectedCategory, selectedArtist, selectedSort])

  useEffect(() => {
    fetchCatalogue()
  }, [fetchCatalogue])

  function handleSearchSubmit(e) {
    e.preventDefault()
    setIsLoading(true)
    setErrorMessage('')
    setCurrentPage(1)
    setSearchQuery(searchInput)
  }

  function handleClearSearch() {
    setIsLoading(true)
    setErrorMessage('')
    setSearchInput('')
    setSearchQuery('')
    setCurrentPage(1)
  }

  function handleCategorySelect(catId) {
    setIsLoading(true)
    setErrorMessage('')
    setSelectedCategory(catId)
    setCurrentPage(1)
  }

  function handleArtistChange(e) {
    setIsLoading(true)
    setErrorMessage('')
    setSelectedArtist(e.target.value)
    setCurrentPage(1)
  }

  function handleSortChange(e) {
    setIsLoading(true)
    setErrorMessage('')
    setSelectedSort(e.target.value)
    setCurrentPage(1)
  }

  function handleResetAllFilters() {
    setIsLoading(true)
    setErrorMessage('')
    setSearchInput('')
    setSearchQuery('')
    setSelectedCategory('all')
    setSelectedArtist('all')
    setSelectedSort('newest')
    setCurrentPage(1)
  }

  function handlePreviousPage() {
    if (currentPage > 1) {
      setIsLoading(true)
      setErrorMessage('')
      setCurrentPage((prev) => prev - 1)
      scrollToCatalogue()
    }
  }

  function handleNextPage() {
    if (currentPage < totalPages) {
      setIsLoading(true)
      setErrorMessage('')
      setCurrentPage((prev) => prev + 1)
      scrollToCatalogue()
    }
  }

  function handleRetry() {
    setIsLoading(true)
    setErrorMessage('')
    fetchCatalogue()
  }

  function scrollToCatalogue() {
    const el = document.getElementById('catalogue')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-50">
      {/* Top Banner Ticker */}
      <div className="w-full bg-[#0F0F11] text-gray-300 py-2.5 px-4 sm:px-6 lg:px-8 border-b border-neutral-800 select-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs uppercase tracking-wider font-semibold">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#ff6f61] inline-block animate-pulse" />
            <span className="text-white">ShopVerse Apparel</span>
            <span className="hidden sm:inline text-gray-600">&bull;</span>
            <span className="hidden sm:inline text-gray-400">Original Artist Collections</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-gray-400">
            <span>Contemporary Streetwear</span>
            <span className="text-gray-600">&bull;</span>
            <span className="text-[#ff6f61]">Curated Graphic Apparel</span>
          </div>
        </div>
      </div>

      {/* Editorial Streetwear Hero Section */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Narrative Headline */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-neutral-900 text-white text-xs font-bold uppercase tracking-wider">
                Streetwear Collection
              </span>
              <span className="px-3 py-1 rounded-full bg-rose-100 text-[#ff6f61] text-xs font-bold uppercase tracking-wider">
                Artist Collaborations
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 uppercase tracking-tight leading-tight">
              Culture, <br />
              <span className="text-[#ff6f61]">Driven By</span> <br />
              Independent Creators.
            </h1>

            <p className="mt-4 text-base sm:text-lg text-gray-600 max-w-lg leading-relaxed">
              ShopVerse brings together graphic tees, hoodies, and streetwear silhouettes created in collaboration with independent visual artists.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={scrollToCatalogue}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#ff6f61] hover:bg-[#e85b4d] text-white font-bold text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all active:scale-[0.99] min-h-[44px]"
              >
                <span>Explore Collection</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </button>

              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500 px-2">
                <svg className="w-4 h-4 text-[#ff6f61]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Artist-Designed Apparel</span>
              </div>
            </div>

            {/* Honest Editorial Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-8 mt-8 border-t border-gray-200">
              <div>
                <span className="block text-xl sm:text-2xl font-black text-neutral-900">Original</span>
                <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold">Graphic Apparel</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-black text-neutral-900">Diverse</span>
                <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold">Independent Artists</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-black text-neutral-900">Modern</span>
                <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold">Streetwear Fits</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Visual Card */}
          <div className="lg:col-span-6 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-900 shadow-xl border border-gray-200">
            <img
              src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80"
              alt="Editorial streetwear apparel lookbook"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

            <div className="absolute bottom-6 left-6 right-6 text-white pointer-events-none">
              <span className="text-[11px] uppercase tracking-widest text-[#ff6f61] font-bold block">
                Featured Style
              </span>
              <h2 className="text-lg sm:text-xl font-bold uppercase tracking-tight mt-1">
                Graphic Tees &amp; Casual Silhouettes
              </h2>
              <p className="text-xs text-gray-300 mt-0.5">
                Streetwear designed for everyday comfort and creative expression.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Catalogue Anchor Section */}
      <section id="catalogue" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 border-t border-gray-200">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-gray-200">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#ff6f61]">
              The Complete Collection
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 uppercase tracking-tight mt-1">
              Explore Products
            </h2>
            <p className="text-sm text-gray-600 mt-1 max-w-2xl">
              Browse our catalogue of tees, hoodies, and accessories created with independent artists.
            </p>
          </div>

          <div className="text-xs uppercase tracking-wider font-bold text-gray-500">
            <span>Showing </span>
            <span className="text-neutral-900">{totalProducts} Products</span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="my-6 p-4 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-4">
          {/* Search Input Form */}
          <form onSubmit={handleSearchSubmit} className="relative flex-1 min-w-0 sm:min-w-[260px]">
            <svg
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search apparel, artist, category..."
              className="w-full h-11 pl-10 pr-20 rounded-lg bg-gray-50 border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ff6f61] focus:bg-white transition-all"
            />
            {searchInput && (
              <button
                type="button"
                onClick={handleClearSearch}
                className="absolute right-12 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs uppercase font-bold px-1"
                aria-label="Clear search"
              >
                Clear
              </button>
            )}
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-neutral-900 text-white rounded text-xs font-bold uppercase tracking-wider hover:bg-neutral-800"
            >
              Go
            </button>
          </form>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategorySelect(cat.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors min-h-[40px] whitespace-nowrap ${
                    isActive
                      ? 'bg-neutral-900 text-white shadow-sm'
                      : 'bg-gray-100 text-gray-600 hover:text-neutral-900 hover:bg-gray-200'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>

          {/* Artist & Sort Selectors */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
            {/* Artist Selector */}
            <div className="relative flex-1 sm:w-44">
              <label htmlFor="artist-select" className="sr-only">Filter by Artist</label>
              <select
                id="artist-select"
                value={selectedArtist}
                onChange={handleArtistChange}
                className="w-full h-11 px-3 pr-8 rounded-lg bg-gray-50 border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-800 appearance-none focus:outline-none focus:ring-2 focus:ring-[#ff6f61] cursor-pointer"
              >
                <option value="all">All Artists</option>
                {selectedArtist !== 'all' && !dynamicArtists.includes(selectedArtist) && (
                  <option value={selectedArtist}>{selectedArtist}</option>
                )}
                {dynamicArtists.map((artist) => (
                  <option key={artist} value={artist}>
                    {artist}
                  </option>
                ))}
              </select>
              <svg
                className="w-4 h-4 absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            {/* Sort Selector */}
            <div className="relative flex-1 sm:w-48">
              <label htmlFor="sort-select" className="sr-only">Sort Products</label>
              <select
                id="sort-select"
                value={selectedSort}
                onChange={handleSortChange}
                className="w-full h-11 px-3 pr-8 rounded-lg bg-gray-50 border border-gray-200 text-xs font-bold uppercase tracking-wider text-gray-800 appearance-none focus:outline-none focus:ring-2 focus:ring-[#ff6f61] cursor-pointer"
              >
                <option value="newest">Sort: Newest</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
              <svg
                className="w-4 h-4 absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Error State with Retry Button */}
        {!isLoading && errorMessage && (
          <div
            role="alert"
            className="my-8 p-6 rounded-xl bg-red-50 border border-red-200 text-center flex flex-col items-center gap-3"
          >
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <h3 className="text-base font-bold text-red-800">Catalogue Error</h3>
              <p className="text-sm text-red-700 mt-0.5">{errorMessage}</p>
            </div>
            <button
              type="button"
              onClick={handleRetry}
              className="mt-2 px-5 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors min-h-[44px]"
            >
              Retry Loading
            </button>
          </div>
        )}

        {/* Loading Skeleton Grid */}
        {isLoading && (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 my-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div
                key={n}
                className="bg-white rounded-xl overflow-hidden border border-gray-100 p-3 sm:p-4 animate-pulse flex flex-col gap-3"
              >
                <div className="aspect-[3/4] w-full bg-gray-200 rounded-lg" />
                <div className="h-3 w-1/3 bg-gray-200 rounded" />
                <div className="h-4 w-3/4 bg-gray-200 rounded" />
                <div className="h-4 w-1/4 bg-gray-200 rounded mt-1" />
              </div>
            ))}
          </div>
        )}

        {/* Product Catalogue Grid */}
        {!isLoading && !errorMessage && products.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 my-8">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !errorMessage && products.length === 0 && (
          <div className="my-12 py-16 px-4 bg-white rounded-2xl border border-gray-200 text-center flex flex-col items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-900 uppercase tracking-tight">
              No Apparel Found
            </h3>
            <p className="text-sm text-gray-500 max-w-sm">
              We couldn&apos;t find any products matching your current filters or search terms.
            </p>
            <button
              type="button"
              onClick={handleResetAllFilters}
              className="mt-2 px-5 py-2.5 bg-[#ff6f61] hover:bg-[#e85b4d] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors min-h-[44px]"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Pagination Bar */}
        {!isLoading && !errorMessage && totalPages > 1 && (
          <div className="mt-10 pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
              Page {currentPage} of {totalPages}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePreviousPage}
                disabled={currentPage <= 1}
                className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors min-h-[44px] flex items-center justify-center"
              >
                &larr; Previous
              </button>

              <button
                type="button"
                onClick={handleNextPage}
                disabled={currentPage >= totalPages}
                className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-xs font-bold uppercase tracking-wider text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors min-h-[44px] flex items-center justify-center"
              >
                Next &rarr;
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
