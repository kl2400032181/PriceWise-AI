
import { useEffect, useState } from 'react'
import ProductDetails from './pages/ProductDetails'
import axios from 'axios'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import ProductResults from './components/ProductResults'

import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'

// Convert the backend Product entity into the format used by ProductCard.
function formatProduct(product) {
  const offers = Array.isArray(product.offers) ? product.offers : []

  // Only consider available offers with valid prices.
  const availableOffers = offers
    .filter(
      (offer) =>
        offer.availability === true &&
        offer.price != null &&
        Number.isFinite(Number(offer.price))
    )
    .sort((a, b) => Number(a.price) - Number(b.price))

  const lowestOffer = availableOffers[0]


  return {
    id: product.id,
    name: product.productName,
    brand: product.brand,
    category: product.category,
    lowestPrice: lowestOffer ? Number(lowestOffer.price) : null,
    retailer: lowestOffer?.retailerName || null,
    offerCount: offers.length,
    productUrl: lowestOffer?.productUrl || null,

    // Keep all retailer offers for comparison.
    offers: offers
      .map((offer) => ({
        id: offer.id,
        retailerName: offer.retailerName,
        price: Number(offer.price),
        availability: offer.availability,
        productUrl: offer.productUrl,
      }))
      .sort((a, b) => {
        if (a.availability !== b.availability) {
          return a.availability ? -1 : 1
        }
        return a.price - b.price
      }),

    isDemoData:
      product.productName?.startsWith('[DEMO DATA]') || false,
  }

}

// Homepage
function HomePage() {
  const [search, setSearch] = useState('')
  const [products, setProducts] = useState([])
  const [savedProducts, setSavedProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Fetch products from Spring Boot whenever the search changes.
  useEffect(() => {
    const searchText = search.trim()

    if (!searchText) {
      setProducts([])
      setLoading(false)
      setError('')
      return
    }

    const controller = new AbortController()

    // Wait briefly before calling the API to avoid unnecessary requests.
    const timeoutId = setTimeout(async () => {
      try {
        setLoading(true)
        setError('')

        const response = await axios.get(
          'http://localhost:8080/api/products/search',
          {
            params: { q: searchText },
            signal: controller.signal,
          }
        )

        const backendProducts = Array.isArray(response.data)
          ? response.data
          : []

        setProducts(backendProducts.map(formatProduct))
      } catch (err) {
        if (err.code !== 'ERR_CANCELED') {
          console.error('Product search failed:', err)
          setProducts([])
          setError(
            'Could not load products. Please check whether the backend is running.'
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }, 300)

    return () => {
      clearTimeout(timeoutId)
      controller.abort()
    }
  }, [search])

  // Wishlist toggle
  function toggleWishlist(productId) {
    setSavedProducts((previousSaved) => {
      if (previousSaved.includes(productId)) {
        return previousSaved.filter((id) => id !== productId)
      }

      return [...previousSaved, productId]
    })
  }

  return (
    <div className="min-h-screen bg-[#090d18] text-white">
      <Navbar />

      <main>
        <Hero search={search} setSearch={setSearch} />

        <Benefits />

        <div id="products" className="scroll-mt-24">
          <ProductResults
            products={products}
            search={search}
            savedProducts={savedProducts}
            onToggleSave={toggleWishlist}
            loading={loading}
            error={error}
          />
        </div>
      </main>

      <footer className="border-t border-white/10 px-6 py-8 text-center">
        <h2 className="text-lg font-bold">PriceWise AI</h2>

        <p className="mt-2 text-sm text-gray-400">
          Compare prices. Discover better value. Shop smarter.
        </p>

        <p className="mt-4 text-xs text-gray-500">
          Â© 2026 PriceWise AI. All rights reserved.
        </p>
      </footer>
    </div>
  )
}

// Main application
function App() {
  return (
    <BrowserRouter>
      <Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />

  <Route path="/products/:id" element={<ProductDetails />} />

  <Route element={<ProtectedRoute />}>
    <Route path="/dashboard" element={<Dashboard />} />
  </Route>
</Routes>
    </BrowserRouter>
  )
}

export default App
