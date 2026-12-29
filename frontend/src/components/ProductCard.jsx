
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Store,
  Heart,
  ChevronDown,
  Eye,
} from 'lucide-react'

function ProductCard({
  product,
  isSaved = false,
  onToggleSave,
}) {
  const [showOffers, setShowOffers] = useState(false)

  if (!product) return null

  const availableOffers = (product.offers || [])
    .filter(
      (offer) =>
        offer.availability === true &&
        Number.isFinite(Number(offer.price)) &&
        Number(offer.price) >= 0
    )
    .sort((a, b) => Number(a.price) - Number(b.price))

  return (
    <div className="rounded-2xl border border-white/10 bg-[#111827] p-5 transition hover:border-purple-400/50">

      {/* Product information */}
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <span className="mb-2 inline-block rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
            {product.category || 'Product'}
          </span>

          <h3 className="text-lg font-semibold text-white">
            {product.name}
          </h3>

          <p className="mt-1 text-sm text-gray-400">
            {product.brand || 'Brand not specified'}
          </p>
        </div>

        {/* Wishlist */}
        <button
          type="button"
          onClick={() => onToggleSave?.(product.id)}
          aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={isSaved}
          title={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
          className="shrink-0 cursor-pointer rounded-full bg-white/5 p-2 transition hover:bg-white/10"
        >
          <Heart
            size={22}
            className={
              isSaved
                ? 'fill-red-500 text-red-500'
                : 'text-gray-400 transition hover:text-red-400'
            }
          />
        </button>
      </div>

      {/* Lowest price */}
      <div className="rounded-xl bg-white/5 p-4">
        <p className="text-sm text-gray-400">
          Lowest available listed price
        </p>

        <p className="mt-1 text-2xl font-bold text-green-400">
          {product.lowestPrice != null
            ? `₹${Number(product.lowestPrice).toLocaleString('en-IN')}`
            : 'Price unavailable'}
        </p>

        <div className="mt-2 flex items-center gap-2 text-sm text-gray-400">
          <Store size={15} />
          <span>
            {product.retailer || 'No available retailer offer'}
          </span>
        </div>
      </div>

      {/* Retailer comparison toggle */}
      <button
        type="button"
        onClick={() => setShowOffers((previous) => !previous)}
        aria-expanded={showOffers}
        className="mt-4 flex w-full cursor-pointer items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-purple-300 hover:bg-white/10"
      >
        <span>
          Compare {product.offerCount ?? 0} retailer offers
        </span>

        <ChevronDown
          size={18}
          className={`transition-transform ${
            showOffers ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Retailer offers */}
      {showOffers && (
        <div className="mt-3 space-y-3">
          {availableOffers.length > 0 ? (
            availableOffers.map((offer) => (
              <div
                key={offer.id}
                className="flex items-center justify-between gap-2 rounded-lg bg-white/5 p-3"
              >
                <div>
                  <p className="text-sm font-medium text-white">
                    {offer.retailerName}
                  </p>

                  <p className="text-xs text-gray-400">
                    Available
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-semibold text-white">
                    ₹{Number(offer.price).toLocaleString('en-IN')}
                  </p>

                  {offer.productUrl && (
                    <a
                      href={offer.productUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300"
                    >
                      Visit store
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-400">
              No available retailer offers.
            </p>
          )}
        </div>
      )}

      {/* Product details navigation */}
      <Link
        to={`/products/${product.id}`}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-purple-500"
      >
        <Eye size={17} />
        View Product Details
        <ArrowUpRight size={16} />
      </Link>

      {/* Demo data warning */}
      {product.isDemoData && (
        <p className="mt-3 text-xs text-yellow-400">
          DEMO DATA — Sample retailer prices, not verified live prices.
        </p>
      )}

    </div>
  )
}

export default ProductCard
