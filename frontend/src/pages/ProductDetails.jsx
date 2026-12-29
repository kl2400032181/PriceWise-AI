
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import {
  ArrowLeft,
  ArrowUpRight,
  Store,
  Star,
  Package,
  MessageSquare,
  ThumbsUp,
  MinusCircle,
  ThumbsDown,
} from 'lucide-react'

function ProductDetails() {
  const { id } = useParams()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Review states
  const [reviews, setReviews] = useState([])
  const [reviewSummary, setReviewSummary] = useState(null)
  const [reviewsLoading, setReviewsLoading] = useState(true)
  const [reviewsError, setReviewsError] = useState('')

  // Review submission states
  const [newRating, setNewRating] = useState(5)
  const [newReviewText, setNewReviewText] = useState('')
  const [submittingReview, setSubmittingReview] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [submitSuccess, setSubmitSuccess] = useState('')

  // Check login status
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => Boolean(localStorage.getItem('token'))
  )

  useEffect(() => {
    const controller = new AbortController()

    async function fetchProductAndReviews() {
      try {
        setLoading(true)
        setError('')
        setReviewsLoading(true)
        setReviewsError('')

        // Fetch product details
        const productResponse = await axios.get(
          `http://localhost:8080/api/products/${id}`,
          { signal: controller.signal }
        )

        setProduct(productResponse.data)
        setLoading(false)

        // Fetch reviews and review summary
        const [reviewsResult, summaryResult] = await Promise.allSettled([
          axios.get(
            `http://localhost:8080/api/products/${id}/reviews`,
            { signal: controller.signal }
          ),
          axios.get(
            `http://localhost:8080/api/products/${id}/reviews/summary`,
            { signal: controller.signal }
          ),
        ])

        if (controller.signal.aborted) return

        if (reviewsResult.status === 'fulfilled') {
          setReviews(reviewsResult.value.data)
        } else {
          setReviewsError('Unable to load customer reviews.')
        }

        if (summaryResult.status === 'fulfilled') {
          setReviewSummary(summaryResult.value.data)
        } else {
          setReviewsError('Unable to load review statistics.')
        }

      } catch (err) {
        if (err.code !== 'ERR_CANCELED') {
          console.error('Product details error:', err)
          setError('Unable to load product details.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
          setReviewsLoading(false)
        }
      }
    }

    fetchProductAndReviews()

    return () => controller.abort()
  }, [id])

  // Submit a review
  const handleSubmitReview = async (e) => {
    e.preventDefault()

    setSubmitError('')
    setSubmitSuccess('')

    const token = localStorage.getItem('token')

    if (!token) {
      setIsLoggedIn(false)
      setSubmitError('Please log in to submit a review.')
      return
    }

    if (!newReviewText.trim()) {
      setSubmitError('Please write your review.')
      return
    }

    try {
      setSubmittingReview(true)

      const response = await axios.post(
        `http://localhost:8080/api/products/${id}/reviews`,
        {
          rating: newRating,
          reviewText: newReviewText.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      )

      // Display the newly submitted review immediately
      setReviews((previousReviews) => [
        response.data,
        ...previousReviews,
      ])

      // Clear the form
      setNewRating(5)
      setNewReviewText('')

      setSubmitSuccess('Your review was submitted successfully!')

      // Refresh review statistics
      try {
        const summaryResponse = await axios.get(
          `http://localhost:8080/api/products/${id}/reviews/summary`
        )

        setReviewSummary(summaryResponse.data)
      } catch (summaryError) {
        console.error('Unable to refresh review summary:', summaryError)
      }

    } catch (err) {
      console.error('Review submission error:', err)

      if (
        err.response?.status === 401 ||
        err.response?.status === 403
      ) {
        setSubmitError(
          'Your login session may have expired. Please log in again.'
        )
      } else {
        setSubmitError(
          err.response?.data?.message ||
          'Unable to submit your review. Please try again.'
        )
      }
    } finally {
      setSubmittingReview(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#090d18] p-10 text-center text-purple-300">
        Loading product details...
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#090d18] p-10 text-center text-white">
        <p>{error || 'Product not found.'}</p>

        <Link to="/" className="mt-4 inline-block text-purple-400">
          Return to homepage
        </Link>
      </div>
    )
  }

  const offers = (product.offers || [])
    .filter(
      (offer) =>
        offer.price != null &&
        Number.isFinite(Number(offer.price))
    )
    .sort((a, b) => {
      if (a.availability !== b.availability) {
        return a.availability ? -1 : 1
      }

      return Number(a.price) - Number(b.price)
    })

  const availableOffers = offers.filter(
    (offer) => offer.availability === true
  )

  const lowestPrice = availableOffers.length
    ? Number(availableOffers[0].price)
    : null

  const isDemo = product.productName?.startsWith('[DEMO DATA]')

  const ratingDistribution = reviewSummary?.ratingDistribution || {}

  const totalReviews = reviewSummary?.totalReviews || 0

  const formatDate = (date) => {
    if (!date) return 'Date unavailable'

    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <div className="min-h-screen bg-[#090d18] px-5 py-8 text-white md:px-12">

      <div className="mx-auto max-w-6xl">

        {/* Back button */}
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300"
        >
          <ArrowLeft size={17} />
          Back to products
        </Link>

        {/* Demo warning */}
        {isDemo && (
          <div className="mb-6 rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-3 text-sm text-yellow-300">
            DEMO DATA — Product and retailer information is for demonstration only.
          </div>
        )}

        {/* Product information */}
        <div className="grid gap-8 md:grid-cols-2">

          {/* Product image */}
          <div className="flex min-h-80 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#111827] p-5">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.productName}
                className="max-h-80 w-full rounded-xl object-contain"
              />
            ) : (
              <Package size={90} className="text-gray-500" />
            )}
          </div>

          {/* Product details */}
          <div>
            <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
              {product.category}
            </span>

            <h1 className="mt-4 text-2xl font-bold md:text-3xl">
              {product.productName}
            </h1>

            <p className="mt-2 text-gray-400">
              Brand: {product.brand}
            </p>

            <p className="mt-1 text-sm text-gray-400">
              Model: {product.model || 'Not specified'}
            </p>

            <div className="mt-5 rounded-xl bg-white/5 p-5">
              <p className="text-sm text-gray-400">
                Lowest available listed price
              </p>

              <p className="mt-2 text-3xl font-bold text-green-400">
                {lowestPrice !== null
                  ? `₹${lowestPrice.toLocaleString('en-IN')}`
                  : 'Price unavailable'}
              </p>

              <p className="mt-2 text-sm text-gray-400">
                {availableOffers.length} available retailer offers
              </p>
            </div>

            {product.rating != null && (
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <Star
                  size={19}
                  className="fill-yellow-400 text-yellow-400"
                />

                <span className="font-semibold">
                  {product.rating} / 5
                </span>

                <span className="text-xs text-yellow-400">
                  Demo rating — not independently verified
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Specifications */}
        <section className="mt-12">
          <h2 className="text-xl font-bold">
            Product specifications
          </h2>

          <div className="mt-4 rounded-xl border border-white/10 bg-[#111827] p-5">
            <p className="text-sm leading-7 text-gray-300">
              {product.specifications || 'Specifications not available.'}
            </p>

            {product.variantAttributes && (
              <p className="mt-4 text-sm text-gray-400">
                Variant details: {product.variantAttributes}
              </p>
            )}
          </div>
        </section>

        {/* Retailer comparison */}
        <section className="mt-12">
          <h2 className="text-xl font-bold">
            Compare retailer prices
          </h2>

          <p className="mt-2 text-sm text-gray-400">
            Offers are ordered by availability and listed price.
          </p>

          <div className="mt-5 space-y-3">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#111827] p-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <Store size={17} className="text-purple-400" />

                    <h3 className="font-semibold">
                      {offer.retailerName}
                    </h3>
                  </div>

                  <p className="mt-1 text-xs text-gray-400">
                    {offer.availability ? 'Available' : 'Unavailable'}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-lg font-bold">
                    ₹{Number(offer.price).toLocaleString('en-IN')}
                  </p>

                  {offer.availability && offer.productUrl && (
                    <a
                      href={offer.productUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-sm text-purple-400 hover:text-purple-300"
                    >
                      Visit retailer
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </div>
            ))}

            {offers.length === 0 && (
              <p className="text-gray-400">
                No retailer offers available.
              </p>
            )}
          </div>
        </section>

        {/* Customer Reviews */}
        <section className="mt-14">

          <div className="flex items-center gap-3">
            <MessageSquare className="text-purple-400" size={24} />

            <h2 className="text-2xl font-bold">
              Customer Reviews
            </h2>
          </div>

          <p className="mt-2 text-sm text-gray-400">
            Review statistics and feedback stored for this product.
          </p>

          {reviewsLoading ? (
            <div className="mt-6 rounded-xl border border-white/10 bg-[#111827] p-8 text-center text-purple-300">
              Loading reviews...
            </div>
          ) : reviewsError ? (
            <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/5 p-5 text-red-300">
              {reviewsError}
            </div>
          ) : (
            <>
              {/* Review summary */}
              <div className="mt-6 grid gap-6 rounded-2xl border border-white/10 bg-[#111827] p-6 md:grid-cols-2">

                {/* Average rating */}
                <div>
                  <p className="text-sm text-gray-400">
                    Average customer rating
                  </p>

                  <div className="mt-3 flex items-center gap-3">
                    <span className="text-5xl font-bold text-yellow-400">
                      {reviewSummary?.averageRating?.toFixed(2) || '0.00'}
                    </span>

                    <div>
                      <div className="flex text-yellow-400">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={17}
                            className={
                              star <= Math.round(reviewSummary?.averageRating || 0)
                                ? 'fill-yellow-400'
                                : 'text-gray-600'
                            }
                          />
                        ))}
                      </div>

                      <p className="mt-1 text-xs text-gray-400">
                        {totalReviews} reviews
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-gray-500">
                    Calculated from submitted review records.
                  </p>
                </div>

                {/* Rating distribution */}
                <div>
                  <h3 className="mb-4 font-semibold">
                    Rating distribution
                  </h3>

                  {[5, 4, 3, 2, 1].map((rating) => {
                    const count = ratingDistribution[rating] || 0

                    const percentage = totalReviews > 0
                      ? (count / totalReviews) * 100
                      : 0

                    return (
                      <div
                        key={rating}
                        className="mb-3 flex items-center gap-3"
                      >
                        <span className="w-8 text-sm text-gray-300">
                          {rating} ★
                        </span>

                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-700">
                          <div
                            className="h-full rounded-full bg-yellow-400"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>

                        <span className="w-6 text-right text-xs text-gray-400">
                          {count}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Rating-based sentiment summary */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">

                <div className="rounded-xl border border-green-500/20 bg-green-500/5 p-4">
                  <ThumbsUp className="mb-2 text-green-400" size={21} />

                  <p className="text-2xl font-bold text-green-400">
                    {reviewSummary?.positiveReviews || 0}
                  </p>

                  <p className="text-sm text-gray-400">
                    Positive reviews
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Ratings of 4–5 stars
                  </p>
                </div>

                <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4">
                  <MinusCircle className="mb-2 text-yellow-400" size={21} />

                  <p className="text-2xl font-bold text-yellow-400">
                    {reviewSummary?.neutralReviews || 0}
                  </p>

                  <p className="text-sm text-gray-400">
                    Neutral reviews
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Ratings of 3 stars
                  </p>
                </div>

                <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4">
                  <ThumbsDown className="mb-2 text-red-400" size={21} />

                  <p className="text-2xl font-bold text-red-400">
                    {reviewSummary?.negativeReviews || 0}
                  </p>

                  <p className="text-sm text-gray-400">
                    Negative reviews
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Ratings of 1–2 stars
                  </p>
                </div>
              </div>

            </>
          )}

          {/* Write a Review */}
          <div className="mt-8 rounded-2xl border border-purple-500/20 bg-[#111827] p-6">

            <h3 className="text-xl font-bold">
              Write a Review
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Share your experience with this product.
            </p>

            {!isLoggedIn ? (
              <div className="mt-5 rounded-xl bg-white/5 p-5">
                <p className="text-gray-300">
                  Please log in to write a review.
                </p>

                <Link
                  to="/login"
                  className="mt-3 inline-block rounded-lg bg-purple-600 px-5 py-2 text-sm font-semibold hover:bg-purple-500"
                >
                  Login to Review
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmitReview} className="mt-5">

                <label className="text-sm font-medium text-gray-300">
                  Your Rating
                </label>

                <div className="mt-3 flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewRating(star)}
                      className="transition hover:scale-110"
                      aria-label={`Rate ${star} out of 5`}
                    >
                      <Star
                        size={30}
                        className={
                          star <= newRating
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-600'
                        }
                      />
                    </button>
                  ))}
                </div>

                <p className="mt-2 text-sm text-yellow-400">
                  {newRating} out of 5 stars
                </p>

                <label
                  htmlFor="reviewText"
                  className="mt-5 block text-sm font-medium text-gray-300"
                >
                  Your Review
                </label>

                <textarea
                  id="reviewText"
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  placeholder="What did you like or dislike about this product?"
                  rows={4}
                  maxLength={1000}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#090d18] p-4 text-sm text-white outline-none placeholder:text-gray-500 focus:border-purple-500"
                />

                <p className="mt-1 text-right text-xs text-gray-500">
                  {newReviewText.length}/1000 characters
                </p>

                {submitError && (
                  <p className="mt-3 text-sm text-red-400">
                    {submitError}
                  </p>
                )}

                {submitSuccess && (
                  <p className="mt-3 text-sm text-green-400">
                    {submitSuccess}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={
                    submittingReview ||
                    !newReviewText.trim()
                  }
                  className="mt-5 rounded-lg bg-purple-600 px-6 py-3 text-sm font-semibold transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {submittingReview
                    ? 'Submitting...'
                    : 'Submit Review'}
                </button>

              </form>
            )}
          </div>

          {/* Individual reviews */}
          <div className="mt-8">
            <h3 className="text-xl font-bold">
              All reviews ({reviews.length})
            </h3>

            {reviews.length === 0 ? (
              <div className="mt-4 rounded-xl border border-white/10 bg-[#111827] p-8 text-center">
                <MessageSquare
                  size={35}
                  className="mx-auto mb-3 text-gray-500"
                />

                <p className="text-gray-300">
                  No reviews available for this product yet.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                {reviews.map((review) => (
                  <div
                    key={review.id}
                    className="rounded-xl border border-white/10 bg-[#111827] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">

                      <div>
                        <h4 className="font-semibold">
                          {review.reviewerName}
                        </h4>

                        <p className="mt-1 text-xs text-gray-500">
                          {formatDate(review.createdAt)}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 rounded-lg bg-yellow-500/10 px-3 py-1">
                        <Star
                          size={15}
                          className="fill-yellow-400 text-yellow-400"
                        />

                        <span className="text-sm font-semibold text-yellow-400">
                          {review.rating} / 5
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-7 text-gray-300">
                      {review.reviewText}
                    </p>

                    {review.demoData && (
                      <span className="mt-4 inline-block rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1 text-xs text-yellow-300">
                        Demo Review — Sample feedback, not genuine customer feedback
                      </span>
                    )}

                  </div>
                ))}
              </div>
            )}
          </div>

        </section>

      </div>
    </div>
  )
}

export default ProductDetails
