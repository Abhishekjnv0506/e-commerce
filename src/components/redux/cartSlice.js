import { createSlice } from '@reduxjs/toolkit'

const savedCart = localStorage.getItem('cart')
  ? JSON.parse(localStorage.getItem('cart'))
  : []

export const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    cart: savedCart,
  },
  reducers: {
    addToCart: (state, action) => {
      state.cart.push(action.payload)
      localStorage.setItem('cart', JSON.stringify(state.cart))
    },
    deleteCart: (state, action) => {
      const id = action.payload
      state.cart = state.cart.filter((item) => item.id !== id)
      localStorage.setItem('cart', JSON.stringify(state.cart))
    },
    changeQuantity: (state, action) => {
      const { id, finalQuantity } = action.payload
      state.cart = state.cart.map((item) => {
        if (item.id === id) {
          return { ...item, quantity: finalQuantity }
        }
        return item
      })
      localStorage.setItem('cart', JSON.stringify(state.cart))
    },
  },
})

export const { addToCart, deleteCart, changeQuantity } = cartSlice.actions
export default cartSlice.reducer

