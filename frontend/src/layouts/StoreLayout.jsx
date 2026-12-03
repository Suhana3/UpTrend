
import { Link, NavLink, Outlet } from 'react-router-dom'

const navClass = ({ isActive }) =>
  `text-sm font-medium transition-colors hover:text-indigo-600 ${
    isActive ? 'text-indigo-600' : 'text-gray-700'
  }`

function StoreLayout() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="bg-gray-950 px-4 py-2 text-center text-xs text-white">
        Welcome to UpTrend — Discover your style.
      </div>

      <header className="border-b border-gray-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-5">
          <Link to="/" className="text-2xl font-extrabold tracking-tight">
            UpTrend<span className="text-indigo-600">.</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <NavLink to="/" end className={navClass}>
              Home
            </NavLink>
            <NavLink to="/products" className={navClass}>
              Shop
            </NavLink>
            <NavLink to="/cart" className={navClass}>
              Cart
            </NavLink>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              to="/cart"
              className="rounded-full border border-gray-300 px-4 py-2 text-sm font-medium hover:border-indigo-600 hover:text-indigo-600"
            >
              My Cart
            </Link>
          </div>
        </div>
      </header>

      <main className="min-h-[70vh]">
        <Outlet />
      </main>

      <footer className="border-t border-gray-200 bg-gray-50">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 py-8 text-sm text-gray-500 sm:flex-row">
          <p>© {new Date().getFullYear()} UpTrend. All rights reserved.</p>
          <p>Thoughtful shopping. Better experiences.</p>
        </div>
      </footer>
    </div>
  )
}

export default StoreLayout
