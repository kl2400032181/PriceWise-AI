
import ProductCard from './ProductCard'

function ProductResults({
  products = [],
  search = '',
  savedProducts = [],
  onToggleSave,
  loading = false,
  error = '',
}) {
  const searchText = search.trim()

  if (!searchText) {
    return null
  }

  return (
    <section className="px-6 py-12 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-purple-400">
            PRICE COMPARISON
          </p>

          <h2 className="text-2xl font-bold text-white md:text-3xl">
            Results for "{searchText}"
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Products retrieved from the PriceWise AI database.
          </p>
        </div>

        {loading && (
          <p className="py-10 text-center text-purple-300">
            Searching products...
          </p>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-6 py-8 text-center">
            <h3 className="font-semibold text-red-400">
              Unable to search products
            </h3>

            <p className="mt-2 text-sm text-gray-300">
              {error}
            </p>
          </div>
        )}

        {!loading && !error && products.length > 0 && (
          <>
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-gray-400">
                {products.length} matching products found
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isSaved={savedProducts.includes(product.id)}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          </>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-12 text-center">
            <h3 className="text-lg font-semibold text-white">
              No matching products found
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Try another product name, brand, or category.
            </p>
          </div>
        )}

        <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-gray-300">
            Saved products:
            <span className="ml-2 font-bold text-red-400">
              {savedProducts.length}
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}

export default ProductResults
