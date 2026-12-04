import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Header() {
  const cart = useSelector((myStore) => myStore.cartStore.cart)

  return (
    <header className="bg-indigo-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-[1320px] mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold tracking-tight text-amber-400">
       Shiv Store
        </Link>

        <nav className="flex items-center gap-6">
          <Link to="/" className="hover:text-amber-400 transition font-medium">
            Home
          </Link>
          <Link
            to="/cart"
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold px-4 py-2 rounded-lg transition flex items-center gap-2"
          >
            <span>View Cart</span>
            <span className="bg-slate-900 text-white text-xs px-2 py-0.5 rounded-full">
              {cart.length}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  )
}

