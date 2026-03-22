import { useState } from 'react'

export function useCart() {
  const [cart, setCart] = useState({})

  const addToCart = (name, emoji, price) => {
    setCart(prev => ({
      ...prev,
      [name]: prev[name]
        ? { ...prev[name], qty: prev[name].qty + 1 }
        : { emoji, price, qty: 1 },
    }))
  }

  const changeQty = (name, delta) => {
    setCart(prev => {
      const newQty = (prev[name]?.qty || 0) + delta
      if (newQty <= 0) {
        const { [name]: _, ...rest } = prev
        return rest
      }
      return { ...prev, [name]: { ...prev[name], qty: newQty } }
    })
  }

  const clearCart = () => setCart({})

  const getTotal = () =>
    Object.values(cart).reduce((sum, item) => sum + item.price * item.qty, 0)

  const itemCount = Object.keys(cart).length

  return { cart, addToCart, changeQty, clearCart, getTotal, itemCount }
}
