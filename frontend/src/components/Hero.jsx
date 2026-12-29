
import { Search, Sparkles, ShieldCheck } from 'lucide-react'

function Hero({ search, setSearch }) {
  function handleSearch(event) {
    event.preventDefault()

    document.getElementById('products')?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  return (
    <section className="relative overflow-hidden px-6 py-20 md:py-28">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-600/20 blur-[120px]" />

      <div className="mx-auto max-w-5xl text-center">

        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
          <Sparkles size={16} />
          Smart shopping starts here
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
          Find the best prices.
          <span className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Shop smarter with PriceWise AI.
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-400 md:text-lg">
          Compare product prices across retailers, discover genuine deals,
          track price changes, and make smarter shopping decisions.
        </p>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 sm:flex-row"
        >
          <div className="flex flex-1 items-center gap-3 px-3">
            <Search className="shrink-0 text-gray-400" size={21} />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search for mobiles, laptops, headphones..."
              className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-500"
            />
          </div>

          <button
            type="submit"
            className="rounded-xl bg-purple-600 px-7 py-3 font-semibold text-white transition hover:bg-purple-500"
          >
            Search Products
          </button>
        </form>

        {/* Features */}
        <div className="mt-7 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
          <span className="flex items-center gap-2">
            <ShieldCheck size={17} className="text-green-400" />
            Smart price comparison
          </span>

          <span className="flex items-center gap-2">
            <Sparkles size={17} className="text-purple-400" />
            AI-powered insights
          </span>
        </div>

      </div>
    </section>
  )
}

export default Hero
