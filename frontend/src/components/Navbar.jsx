
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, Menu, X, LogOut, User } from 'lucide-react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem('user')
      return storedUser ? JSON.parse(storedUser) : null
    } catch {
      return null
    }
  })

  const navigate = useNavigate()

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'Compare Prices', href: '#products' },
  ]

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    setCurrentUser(null)
    setMenuOpen(false)

    navigate('/')
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#090d18]/95 backdrop-blur-xl">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500">
            <Search size={21} className="text-white" />
          </div>

          <span className="text-xl font-bold tracking-tight text-white">
            PriceWise
            <span className="text-violet-400"> AI</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-gray-300 transition hover:text-white"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop authentication */}
        <div className="hidden items-center gap-4 md:flex">
          {currentUser ? (
            <>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <User size={17} className="text-violet-400" />
                <span>
                  Hi, {currentUser.name}
                </span>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-300 transition hover:border-red-400 hover:text-red-400"
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm text-gray-300 transition hover:text-white"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((previous) => !previous)}
          className="rounded-lg border border-white/10 p-2 text-white md:hidden"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="space-y-4 border-t border-white/10 px-5 py-5 md:hidden">

          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-gray-300 hover:text-white"
            >
              {link.name}
            </a>
          ))}

          <div className="border-t border-white/10 pt-4">
            {currentUser ? (
              <div className="space-y-4">
                <p className="text-sm text-gray-300">
                  Hi, {currentUser.name}
                </p>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-sm text-red-400"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-5">
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="text-gray-300 hover:text-white"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

        </div>
      )}

    </nav>
  )
}

export default Navbar
