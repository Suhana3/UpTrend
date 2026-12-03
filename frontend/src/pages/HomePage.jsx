
import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <div>
      <section className="bg-gray-50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-24 md:grid-cols-2 md:py-32">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
              Welcome to UpTrend
            </p>

            <h1 className="max-w-xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
              Find your style. Define your trend.
            </h1>

            <p className="mt-6 max-w-lg leading-7 text-gray-600">
              Discover products you'll love, enjoy a seamless shopping
              experience, and find something that feels uniquely yours.
            </p>

            <Link
              to="/products"
              className="mt-8 inline-block rounded-lg bg-indigo-600 px-7 py-3 font-semibold text-white transition hover:bg-indigo-700"
            >
              Explore Products
            </Link>
          </div>

          <div className="flex min-h-72 items-center justify-center rounded-2xl bg-indigo-100 p-10">
            <span className="text-7xl font-black tracking-tight text-indigo-600">
              U.
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 text-center">
        <h2 className="text-3xl font-bold">Shopping made simple</h2>
        <p className="mt-4 text-gray-600">
          Explore our catalogue and discover what's next.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-block font-semibold text-indigo-600 hover:text-indigo-800"
        >
          Browse the catalogue →
        </Link>
      </section>
    </div>
  )
}

export default HomePage
