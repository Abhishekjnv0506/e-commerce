import { useDispatch, useSelector } from 'react-redux'
import { changeQuantity, deleteCart } from '../redux/cartSlice'
import Swal from 'sweetalert2'
import { Link } from 'react-router-dom'

export default function Cart() {
  const cart = useSelector((myStore) => myStore.cartStore.cart)

  const totalAmount = cart.reduce(
    (total, obj) => total + obj.quantity * obj.price,
    0
  )

  return (
    <section className="py-8">
      <div className="max-w-[1320px] mx-auto px-4">
        <h1 className="text-3xl font-bold text-indigo-800 mb-6">Shopping Cart</h1>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cart.map((cartObj, index) => (
                <CartRow key={index} cartObj={cartObj} />
              ))}
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-fit">
              <h2 className="text-xl font-bold text-slate-800 border-b pb-3 mb-4">
                Order Summary
              </h2>
              <div className="flex justify-between text-gray-600 mb-2">
                <span>Total Items</span>
                <span>{cart.length}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-slate-900 border-t pt-3 mt-3">
                <span>Total Amount</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              <button className="w-full mt-6 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-lg transition cursor-pointer">
                Proceed to Checkout
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-200 text-center">
            <p className="text-xl text-gray-600 mb-4">No Data Found in Cart</p>
            <Link
              to="/"
              className="inline-block bg-indigo-900 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-slate-800 transition"
            >
              Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

function CartRow({ cartObj }) {
  const { id, title, price, image, quantity } = cartObj
  const dispatch = useDispatch()

  const handleDecrement = () => {
    if (quantity > 1) {
      dispatch(changeQuantity({ id, finalQuantity: quantity - 1 }))
    }
  }

  const handleIncrement = () => {
    dispatch(changeQuantity({ id, finalQuantity: quantity + 1 }))
  }

  const handleRemove = () => {
    Swal.fire({
      title: 'Remove item?',
      text: `Remove "${title}" from cart?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Yes, remove it!',
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(deleteCart(id))
      }
    })
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-4 w-full sm:w-auto">
        <img
          src={image}
          alt={title}
          className="w-20 h-20 object-contain bg-gray-100 rounded-lg p-2"
        />
        <div>
          <h3 className="font-semibold text-slate-800">{title}</h3>
          <p className="text-slate-600 font-medium">${price}</p>
        </div>
      </div>

      <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
        <div className="flex items-center border border-gray-300 rounded-lg">
          <button
            onClick={handleDecrement}
            className="px-3 py-1 text-lg font-bold hover:bg-gray-100 cursor-pointer"
          >
            -
          </button>
          <span className="px-4 py-1 font-semibold">{quantity}</span>
          <button
            onClick={handleIncrement}
            className="px-3 py-1 text-lg font-bold hover:bg-gray-100 cursor-pointer"
          >
            +
          </button>
        </div>

        <span className="font-bold text-slate-900 min-w-[70px] text-right">
          ${(price * quantity).toFixed(2)}
        </span>

        <button
          onClick={handleRemove}
          className="text-red-600 hover:text-red-800 font-medium text-sm cursor-pointer"
        >
          Remove
        </button>
      </div>
    </div>
  )
}
