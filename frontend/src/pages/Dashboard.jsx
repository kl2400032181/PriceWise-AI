
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import {
  User,
  Heart,
  Bell,
  Search,
  TrendingDown,
  ArrowRight,
} from 'lucide-react'

function Dashboard() {
  let user = null

  try {
    user = JSON.parse(localStorage.getItem('user'))
  } catch {
    user = null
  }

  const userName = user?.name || 'User'

  const dashboardCards = [
    {
      title: 'Wishlist',
      description: 'View your saved products',
      icon: Heart,
      color: 'text-pink-400',
    },
    {
      title: 'Price Alerts',
      description: 'Track products you want',
      icon: Bell,
      color: 'text-yellow-400',
    },
    {
      title: 'Price Comparison',
      description: 'Find better product prices',
      icon: TrendingDown,
      color: 'text-green-400',
    },
  ]

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#090d18] text-white px-5 py-10 lg:px-10">

        <div className="mx-auto max-w-7xl">

          {/* Welcome section */}
          <div className="mb-10">
            <p className="text-violet-400 font-medium">
              YOUR PERSONAL DASHBOARD
            </p>

            <h1 className="mt-3 text-3xl font-bold md:text-4xl">
              Welcome back, {userName}! 👋
            </h1>

            <p className="mt-3 text-gray-400">
              Manage your shopping activity and discover smarter deals.
            </p>
          </div>

          {/* Dashboard cards */}
          <div className="grid gap-5 md:grid-cols-3">

            {dashboardCards.map((card) => {
              const Icon = card.icon

              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-white/10 bg-[#111827] p-6 transition hover:border-violet-500/50"
                >
                  <Icon size={30} className={card.color} />

                  <h2 className="mt-5 text-xl font-semibold">
                    {card.title}
                  </h2>

                  <p className="mt-2 text-sm text-gray-400">
                    {card.description}
                  </p>
                </div>
              )
            })}

          </div>

          {/* Quick actions */}
          <div className="mt-10 rounded-2xl border border-white/10 bg-gradient-to-r from-violet-900/30 to-blue-900/30 p-7 md:p-10">

            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

              <div>
                <h2 className="text-2xl font-bold">
                  Ready to find better prices?
                </h2>

                <p className="mt-2 text-gray-400">
                  Compare products and discover better value with PriceWise AI.
                </p>
              </div>

              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
              >
                <Search size={18} />
                Explore Products
                <ArrowRight size={18} />
              </Link>

            </div>

          </div>

          {/* Account information */}
          <div className="mt-10 rounded-2xl border border-white/10 bg-[#111827] p-6">

            <div className="flex items-center gap-3">
              <User className="text-violet-400" size={24} />

              <h2 className="text-xl font-semibold">
                Account Information
              </h2>
            </div>

            <div className="mt-6 space-y-3 text-sm">
              <p className="text-gray-400">
                Name: <span className="text-white">{userName}</span>
              </p>

              <p className="text-gray-400">
                Email: <span className="text-white">{user?.email || 'Not available'}</span>
              </p>
            </div>

          </div>

        </div>
      </div>
    </>
  )
}

export default Dashboard
