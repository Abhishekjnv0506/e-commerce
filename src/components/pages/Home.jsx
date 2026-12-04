import { useEffect, useState } from 'react'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, deleteCart } from '../redux/cartSlice'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Swal from 'sweetalert2'

export default function Home() {
  const [products, setProducts] = useState([])

  const getProducts = () => {
    axios
      .get('https://dummyjson.com/products')
      .then((res) => res.data)
      .then((finalRes) => {
        setProducts(finalRes.products)
      })
  }

  useEffect(() => {
    getProducts()
  }, [])

  return (
    <section className="py-8">
      <ToastContainer position="bottom-right" autoClose={2000} />
      <div className="max-w-[1320px] mx-auto px-4">
        <h1 className="text-3xl font-bold text-center text-indigo-800 mb-8">
          Our Products
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((item, index) => (
            <ProductCard key={index} data={item} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductCard({ data }) {
  const { id, title, price, thumbnail, description } = data
  const dispatch = useDispatch()
  const cart = useSelector((myStore) => myStore.cartStore.cart)

  const isInCart = cart.some((item) => item.id === id)

  const addToCartItem = () => {
    const cartObj = {
      id,
      title,
      price,
      image: thumbnail,
      quantity: 1,
    }
    dispatch(addToCart(cartObj))
    toast.success('Item added in cart!')
  }

  const removeCartItem = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to remove this item from your cart?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, remove it!',
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(deleteCart(id))
        toast.info('Item removed from cart')
      }
    })
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col justify-between hover:shadow-md transition">
      <div>
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-48 object-contain bg-gray-100 p-4"
        />
        <div className="p-4">
          <h2 className="text-lg font-semibold text-slate-800 line-clamp-1">
            {title}
          </h2>
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">
            {description}
          </p>
        </div>
      </div>

      <div className="p-4 pt-0 flex items-center justify-between">
        <span className="text-lg font-bold text-slate-900">${price}</span>

        {isInCart ? (
          <button
            onClick={removeCartItem}
            className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition cursor-pointer"
          >
            Remove Cart
          </button>
        ) : (
          <button
            onClick={addToCartItem}
            className="bg-indigo-900 hover:bg-indigo-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition cursor-pointer"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  )
}

