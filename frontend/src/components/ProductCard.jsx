import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  if (!product) {
    return null
  }

  const { _id, name, artist, category, price, imageUrl } = product

  return (
    <article className="group flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100">
      {/* Product Image Frame */}
      <Link
        to={`/products/${_id}`}
        className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100 block"
      >
        <img
          src={imageUrl}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Category Pill Tag */}
        {category && (
          <div className="absolute top-2.5 left-2.5">
            <span className="px-2.5 py-0.5 rounded-full bg-neutral-900/90 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm">
              {category}
            </span>
          </div>
        )}

        {/* Hover Quick Action Hint (Desktop) */}
        <div className="hidden sm:flex absolute inset-x-3 bottom-3 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <span className="w-full py-2.5 bg-white/95 text-neutral-900 rounded-lg text-xs font-bold uppercase tracking-wider shadow text-center group-hover:bg-[#ff6f61] group-hover:text-white transition-colors">
            View Details
          </span>
        </div>
      </Link>

      {/* Product Details Block */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between gap-1 sm:gap-2">
        <div>
          {artist && (
            <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 block">
              {artist}
            </span>
          )}
          <h3 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight mt-0.5 line-clamp-1">
            <Link
              to={`/products/${_id}`}
              className="hover:text-[#ff6f61] transition-colors"
            >
              {name}
            </Link>
          </h3>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-gray-50">
          <span className="text-sm sm:text-base font-extrabold text-gray-900">
            ${Number(price).toFixed(2)}
          </span>
          <Link
            to={`/products/${_id}`}
            className="sm:hidden text-xs font-bold text-[#ff6f61] uppercase tracking-wider min-h-[32px] flex items-center"
          >
            Details &rarr;
          </Link>
        </div>
      </div>
    </article>
  )
}
