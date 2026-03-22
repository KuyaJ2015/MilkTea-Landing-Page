import { useState, useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Bestsellers from './components/Bestsellers'
import Menu from './components/Menu'
import WhyUs from './components/WhyUs'
import Promos from './components/Promos'
import Order from './components/Order'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Toast from './components/Toast'
import { useCart } from './hooks/useCart'

export default function App() {
  const { cart, addToCart, changeQty, clearCart, getTotal, itemCount } = useCart()
  const [toast, setToast] = useState({ visible: false, message: '' })

  const showToast = useCallback((msg) => {
    setToast({ visible: true, message: msg })
    setTimeout(() => setToast({ visible: false, message: '' }), 2000)
  }, [])

  const handleAddToCart = useCallback((name, emoji, price) => {
    addToCart(name, emoji, price)
    showToast(`${emoji} ${name} added!`)
  }, [addToCart, showToast])

  const handleConfirmOrder = useCallback((note) => {
    if (Object.keys(cart).length === 0) {
      showToast('🛒 Add some drinks first!')
      return
    }
    const items = Object.entries(cart)
      .map(([n, i]) => `${i.emoji} ${n} ×${i.qty} = ₱${i.price * i.qty}`)
      .join('\n')
    alert(
      `✅ Order Confirmed!\n\n${items}\n\nTotal: ₱${getTotal()}` +
      (note ? `\n\nNote: ${note}` : '') +
      `\n\nSalamat! Your order will be ready in ~5 minutes 🧋`
    )
    clearCart()
  }, [cart, getTotal, clearCart])

  return (
    <div className="min-h-screen bg-[#FFF8EE]">
      <Navbar cartCount={itemCount} />

      <main>
        <Hero onAddToCart={handleAddToCart} />
        <Bestsellers onAddToCart={handleAddToCart} />
        <Menu onAddToCart={handleAddToCart} />
        <WhyUs />
        <Promos />
        <Order
          cart={cart}
          onChangeQty={changeQty}
          onConfirm={handleConfirmOrder}
          getTotal={getTotal}
        />
        <About />
        <Contact />
      </main>

      <Footer />
      <Toast message={toast.message} visible={toast.visible} />
    </div>
  )
}
